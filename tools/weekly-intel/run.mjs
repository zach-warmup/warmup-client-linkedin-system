#!/usr/bin/env node

/**
 * Weekly LinkedIn Intelligence Script (Client-Agnostic)
 *
 * Runs every Monday (via GitHub Actions) or manually.
 * Fetches recent posts from monitored LinkedIn creators, analyzes
 * trending topics, and surfaces content ideas for each team member.
 *
 * Config is loaded from active/intel/client-config.json -- no hardcoded
 * names or company context. All client-specific data lives in config.
 *
 * Required env vars:
 *   APIFY_API_TOKEN    - Apify API token
 *   ANTHROPIC_API_KEY  - Anthropic API key
 *   SLACK_WEBHOOK_URL  - Slack incoming webhook URL (optional)
 *
 * Output:
 *   active/intel/YYYY-MM-DD-weekly-brief.md
 *   Appends top ideas to active/ideation/[slug]-content-ideation.md per team member
 */

import Anthropic from "@anthropic-ai/sdk";
import { readFileSync, writeFileSync, appendFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

// ─── Config ───────────────────────────────────────────────────────────────────

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "../..");

const CONFIG_FILE = join(ROOT, "active/intel/client-config.json");
const TARGETS_FILE = join(ROOT, "active/intel/targets.json");
const BRIEF_DIR = join(ROOT, "active/intel");

const APIFY_ACTOR_ID = "apimaestro/linkedin-profile-posts";
const DAYS_LOOKBACK = 7;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function today() {
  return new Date().toISOString().split("T")[0]; // YYYY-MM-DD
}

function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}

function extractLinkedInUsername(url) {
  const match = url.match(/linkedin\.com\/in\/([^/?\s]+)/);
  return match ? match[1] : null;
}

function ideationFile(slug) {
  return join(ROOT, `active/ideation/${slug}-content-ideation.md`);
}

async function fetchLinkedInPosts(target, apifyToken) {
  const username = extractLinkedInUsername(target.url);
  if (!username) {
    console.warn(`  Skipping ${target.name}: could not parse username from ${target.url}`);
    return [];
  }

  const runUrl = `https://api.apify.com/v2/acts/${APIFY_ACTOR_ID}/runs`;
  const cutoff = daysAgo(DAYS_LOOKBACK);

  try {
    const startResp = await fetch(runUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apifyToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        profileUrls: [target.url],
        maxPosts: 10,
      }),
    });

    if (!startResp.ok) {
      console.warn(`  Apify run failed for ${target.name}: ${startResp.status}`);
      return [];
    }

    const run = await startResp.json();
    const runId = run.data?.id;
    if (!runId) {
      console.warn(`  No run ID for ${target.name}`);
      return [];
    }

    // Poll until finished (max 90 seconds)
    let status = "RUNNING";
    let attempts = 0;
    while (status === "RUNNING" && attempts < 18) {
      await new Promise((r) => setTimeout(r, 5000));
      const pollResp = await fetch(
        `https://api.apify.com/v2/actor-runs/${runId}`,
        { headers: { Authorization: `Bearer ${apifyToken}` } }
      );
      const pollData = await pollResp.json();
      status = pollData.data?.status ?? "FAILED";
      attempts++;
    }

    if (status !== "SUCCEEDED") {
      console.warn(`  Run did not succeed for ${target.name}: ${status}`);
      return [];
    }

    const datasetId = run.data?.defaultDatasetId;
    const itemsResp = await fetch(
      `https://api.apify.com/v2/datasets/${datasetId}/items`,
      { headers: { Authorization: `Bearer ${apifyToken}` } }
    );
    const items = await itemsResp.json();

    const recent = (items || []).filter((post) => {
      const postDate = new Date(post.postedAt || post.date || 0);
      return postDate >= cutoff;
    });

    return recent.map((post) => ({
      author: target.name,
      company: target.company,
      tier: target.tier,
      text: post.text || post.content || "",
      hook: (post.text || "").split("\n")[0].slice(0, 200),
      url: post.url || post.postUrl || "",
      reactions: post.reactions || post.likes || 0,
      comments: post.comments || 0,
      date: post.postedAt || post.date || "",
    }));
  } catch (err) {
    console.warn(`  Error fetching ${target.name}: ${err.message}`);
    return [];
  }
}

async function analyzeWithClaude(allPosts, config, anthropic) {
  const postsText = allPosts
    .map(
      (p) =>
        `---\nAuthor: ${p.author} (${p.company}, Tier ${p.tier})\nHook: ${p.hook}\nReactions: ${p.reactions} | Comments: ${p.comments}\nURL: ${p.url}\n---`
    )
    .join("\n");

  const teamList = config.team_members
    .map((m) => `- ${m.name} (${m.role}): ${m.positioning}`)
    .join("\n");

  const keywordsStr = config.keywords_to_monitor.join(", ");
  const diffsStr = config.differentiators.join("; ");

  const prompt = `You are analyzing LinkedIn posts from monitored creators to surface content intelligence for ${config.client_name}'s weekly strategy call.

Client context:
- Company: ${config.client_name}
- Industry: ${config.industry}
- What they do: ${config.niche_context}
- Key differentiators: ${diffsStr}

Team members who post content:
${teamList}

Here are the posts from the past 7 days:

${postsText || "No posts found this week."}

Respond with a JSON object (no markdown wrapper) in this exact format:
{
  "trending_topics": [
    { "topic": "string", "covered_by": ["name1", "name2"], "post_count": number }
  ],
  "keyword_alerts": [
    { "keyword": "string", "post_count": number, "note": "string" }
  ],
  "team_ideas": [
    {
      "person": "Full Name",
      "slug": "first-last",
      "ready_to_draft": [
        {
          "title": "string",
          "angle": "string",
          "why_now": "string",
          "gap_vs_competitors": "string",
          "inspired_by": "string"
        }
      ],
      "needs_info": [
        {
          "title": "string",
          "opportunity": "string -- why this is a strong content opportunity right now",
          "why_now": "string",
          "what_to_ask": ["question 1", "question 2", "question 3"],
          "inspired_by": "string"
        }
      ],
      "pre_call_agenda": ["talking point 1", "talking point 2", "talking point 3"]
    }
  ],
  "weekly_recommendation": "string",
  "top_3_for_slack": ["string", "string", "string"]
}

Keywords to flag if found: ${keywordsStr || "none specified"}.

For each team member generate:
- 2-3 "ready_to_draft" ideas: topics clearly in their wheelhouse based on their positioning/role that can be drafted immediately
- 2-3 "needs_info" ideas: strong market opportunities spotted in competitor posts where the client's specific angle/methodology/story is unknown -- include 3 specific questions to ask in the bi-weekly call to collect what's needed
- "pre_call_agenda": 3 talking points framed as "here's what's happening in your space this week, here's why this matters for your audience" -- use these to open the bi-weekly strategy call with this person

Be specific and actionable. Connect ideas to each person's positioning and role. A strong needs_info idea beats no idea -- surface opportunities even when the client angle is unclear.`;

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    messages: [{ role: "user", content: prompt }],
  });

  const text = response.content[0].text;
  try {
    return JSON.parse(text);
  } catch {
    const match = text.match(/\{[\s\S]+\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error("Could not parse Claude response as JSON");
  }
}

function buildBrief(analysis, allPosts, config, dateStr) {
  const postCount = allPosts.length;
  const creatorCount = new Set(allPosts.map((p) => p.author)).size;

  const trendingSection = analysis.trending_topics
    .map((t) => `**${t.topic}** -- covered by ${t.covered_by.join(", ")} (${t.post_count} posts)`)
    .join("\n");

  const keywordSection = analysis.keyword_alerts
    .map((k) => `- "${k.keyword}" -- ${k.post_count} post(s) this week. ${k.note}`)
    .join("\n");

  const teamSection = analysis.team_ideas
    .map((member) => {
      const preCallAgenda = (member.pre_call_agenda || [])
        .map((pt, i) => `${i + 1}. ${pt}`)
        .join("\n");

      const readyText = (member.ready_to_draft || [])
        .map(
          (idea, i) =>
            `### Ready ${i + 1}: ${idea.title}\n**Angle:** ${idea.angle}\n**Why now:** ${idea.why_now}\n**Gap vs. competitors:** ${idea.gap_vs_competitors || "N/A"}\n**Inspired by:** ${idea.inspired_by}`
        )
        .join("\n\n");

      const needsInfoText = (member.needs_info || [])
        .map(
          (idea, i) =>
            `### Needs Info ${i + 1}: ${idea.title}\n**Opportunity:** ${idea.opportunity}\n**Why now:** ${idea.why_now}\n**Questions to ask in next call:**\n${(idea.what_to_ask || []).map((q, j) => `${j + 1}. ${q}`).join("\n")}\n**Inspired by:** ${idea.inspired_by}`
        )
        .join("\n\n");

      return [
        `## ${member.person}`,
        ``,
        `### Pre-Call Agenda`,
        `> Use these talking points to open your next bi-weekly call with ${member.person.split(" ")[0]}`,
        ``,
        preCallAgenda || "No agenda items this week.",
        ``,
        `### Ready to Draft (can write now)`,
        ``,
        readyText || "No ready-to-draft ideas this week.",
        ``,
        `### Needs More Info (collect in call)`,
        ``,
        needsInfoText || "No needs-info ideas this week.",
      ].join("\n");
    })
    .join("\n\n---\n\n");

  return `# Weekly Intel Brief -- ${dateStr}

> Auto-generated from ${postCount} posts across ${creatorCount} creators
> Client: ${config.client_name}

## Trending This Week

${trendingSection || "No strong trends detected this week."}

## Keyword Alerts

${keywordSection || "No keyword alerts this week."}

---

${teamSection}

---

## Weekly Recommendation

${analysis.weekly_recommendation}
`;
}

function appendReadyIdeas(file, ideas, dateStr) {
  const header = `\n---\n\n## [NEW - Week of ${dateStr}] Ready-to-Draft Ideas from Weekly Intel\n\n`;
  const content = ideas
    .map(
      (idea, i) =>
        `### Intel Idea ${i + 1}: ${idea.title}\n\n| Field | Value |\n|-------|-------|\n| Status | Available |\n| Source | Weekly Intel ${dateStr} |\n\n**Angle:** ${idea.angle}\n**Why now:** ${idea.why_now}\n`
    )
    .join("\n");

  if (existsSync(file)) {
    appendFileSync(file, header + content, "utf8");
    console.log(`  Appended ${ideas.length} ready idea(s) to ${file}`);
  } else {
    console.warn(`  Could not find ${file} -- skipping ready idea append`);
  }
}

function appendNeedsInfoIdeas(file, ideas, dateStr) {
  if (!ideas || ideas.length === 0) return;

  const header = `\n---\n\n## [NEW - Week of ${dateStr}] Needs-Info Ideas from Weekly Intel\n\n`;
  const content = ideas
    .map(
      (idea, i) =>
        `### Needs Info Idea ${i + 1}: ${idea.title}\n\n| Field | Value |\n|-------|-------|\n| Status | Needs Info |\n| Source | Weekly Intel ${dateStr} |\n\n**Opportunity:** ${idea.opportunity}\n**Why now:** ${idea.why_now}\n\n**Questions to ask in next call:**\n${(idea.what_to_ask || []).map((q, j) => `${j + 1}. ${q}`).join("\n")}\n`
    )
    .join("\n");

  if (existsSync(file)) {
    appendFileSync(file, header + content, "utf8");
    console.log(`  Appended ${ideas.length} needs-info idea(s) to ${file}`);
  } else {
    console.warn(`  Could not find ${file} -- skipping needs-info idea append`);
  }
}

async function sendSlackNotification(webhookUrl, top3, dateStr, clientName, briefPath) {
  if (!webhookUrl) return;

  const text = [
    `*Weekly Intel ready for ${clientName} -- ${dateStr}*`,
    "",
    "Top 3 content opportunities this week:",
    top3.map((idea, i) => `${i + 1}. ${idea}`).join("\n"),
    "",
    `Full brief committed to repo: \`${briefPath}\``,
  ].join("\n");

  try {
    const resp = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    if (resp.ok) console.log("  Slack notification sent.");
    else console.warn(`  Slack notification failed: ${resp.status}`);
  } catch (err) {
    console.warn(`  Slack error: ${err.message}`);
  }
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  const apifyToken = process.env.APIFY_API_TOKEN;
  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  const slackWebhook = process.env.SLACK_WEBHOOK_URL;

  if (!apifyToken || !anthropicKey) {
    console.error("Missing required env vars: APIFY_API_TOKEN, ANTHROPIC_API_KEY");
    process.exit(1);
  }

  // Load client config
  if (!existsSync(CONFIG_FILE)) {
    console.error(`Config file not found: ${CONFIG_FILE}`);
    console.error("Run: node tools/setup.mjs");
    process.exit(1);
  }

  const config = JSON.parse(readFileSync(CONFIG_FILE, "utf8"));

  if (!config.client_name) {
    console.error("client-config.json is empty. Run: node tools/setup.mjs");
    process.exit(1);
  }

  const dateStr = today();
  console.log(`\n${config.client_name} Weekly Intel -- ${dateStr}\n`);

  // Load targets
  if (!existsSync(TARGETS_FILE)) {
    console.error(`Targets file not found: ${TARGETS_FILE}`);
    console.error("Run: node tools/setup.mjs (or copy targets.example.json to targets.json)");
    process.exit(1);
  }

  const targets = JSON.parse(readFileSync(TARGETS_FILE, "utf8"));
  console.log(`Loaded ${targets.length} monitoring targets.\n`);

  // Fetch posts from all targets
  const anthropic = new Anthropic({ apiKey: anthropicKey });
  const allPosts = [];

  for (const target of targets) {
    console.log(`Fetching: ${target.name} (${target.company})...`);
    const posts = await fetchLinkedInPosts(target, apifyToken);
    console.log(`  Found ${posts.length} post(s) in last ${DAYS_LOOKBACK} days.`);
    allPosts.push(...posts);
  }

  console.log(`\nTotal: ${allPosts.length} posts across ${targets.length} creators.\n`);

  // Analyze with Claude
  console.log("Analyzing with Claude...");
  const analysis = await analyzeWithClaude(allPosts, config, anthropic);

  // Write brief
  const briefContent = buildBrief(analysis, allPosts, config, dateStr);
  const briefPath = join(BRIEF_DIR, `${dateStr}-weekly-brief.md`);
  writeFileSync(briefPath, briefContent, "utf8");
  console.log(`\nBrief written: ${briefPath}`);

  // Append ideas to each team member's ideation file
  console.log("\nAppending ideas to ideation files...");
  for (const member of analysis.team_ideas) {
    const file = ideationFile(member.slug);
    // Append top 2 ready-to-draft ideas with Status | Available
    if (member.ready_to_draft?.length) {
      appendReadyIdeas(file, member.ready_to_draft.slice(0, 2), dateStr);
    }
    // Append ALL needs-info ideas with Status | Needs Info (accumulate the opportunity bank)
    if (member.needs_info?.length) {
      appendNeedsInfoIdeas(file, member.needs_info, dateStr);
    }
  }

  // Send Slack notification
  if (slackWebhook) {
    console.log("\nSending Slack notification...");
    const briefRelPath = `active/intel/${dateStr}-weekly-brief.md`;
    await sendSlackNotification(
      slackWebhook,
      analysis.top_3_for_slack || [],
      dateStr,
      config.client_name,
      briefRelPath
    );
  }

  console.log("\nDone.\n");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
