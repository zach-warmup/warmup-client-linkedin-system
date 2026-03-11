#!/usr/bin/env node

/**
 * Content Intelligence Setup Wizard
 *
 * Run this once when setting up a new client.
 * Generates all required files from scratch based on your answers.
 *
 * Usage: node tools/setup.mjs
 */

import { createInterface } from "readline/promises";
import { writeFileSync, existsSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return rl.question(question);
}

function askDefault(question, defaultVal) {
  return rl.question(`${question} [${defaultVal}]: `).then((ans) => ans.trim() || defaultVal);
}

function slug(name) {
  return name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

function ensureDir(dirPath) {
  if (!existsSync(dirPath)) mkdirSync(dirPath, { recursive: true });
}

function writeFile(filePath, content) {
  ensureDir(dirname(filePath));
  writeFileSync(filePath, content, "utf8");
  console.log(`  Created: ${filePath.replace(ROOT + "/", "")}`);
}

// ─── File generators ──────────────────────────────────────────────────────────

function generateClientConfig(config) {
  return JSON.stringify(config, null, 2) + "\n";
}

function generateTargetsJson(targets) {
  return JSON.stringify(targets, null, 2) + "\n";
}

function generateIdeationStub(member) {
  return `# ${member.name} Content Ideation

> Role: ${member.role}
> Positioning: ${member.positioning}
>
> This file is auto-populated weekly by the LinkedIn intelligence system.
> You can also add ideas manually at any time.
>
> Ideas with "Status | Available" are ready to draft.
> Ideas with "Status | Drafted" or "Status | Published" are no longer in the pool.

---
`;
}

function generateVoiceProfileStub(member) {
  return `# ${member.name} Voice Profile

**Role:** ${member.role}
**Positioning:** ${member.positioning}

---

## Tone & Style
<!-- Fill in after conducting the 30-minute voice interview (see tools/INTERVIEW_GUIDE.md) -->
<!-- Example: Direct, no-nonsense. Short sentences. Gets to the point fast. -->

## Key Phrases They Use
<!-- Real phrases from interview transcript -- the words they actually use -->
<!-- Example: "the simple version that actually works", "KISS principle", "here's the thing" -->

## Topics They're Passionate About
<!-- What lights them up in the interview? -->
<!-- Example: system design, data hygiene, AI-powered workflows -->

## What They're Tired of Hearing in the Industry
<!-- Their contrarian angles and pet peeves -->
<!-- Example: "AI will replace salespeople" / "You just need better copy" -->

## Topics to Avoid
<!-- Brand or personal boundaries -->
<!-- Example: don't mention specific clients by name, avoid comparing directly to [competitor] -->

## Formatting Preferences
<!-- How do they naturally structure communication? -->
<!-- Example: numbered steps, bullet points, flowing paragraphs, emojis yes/no -->

## Hook Patterns That Work for Them
<!-- After reviewing their posts or interview -- what hooks feel natural? -->
<!-- Example: starts with a specific number, opens with a client story, leads with the contrarian take -->

---

## Post Generation Guidelines
<!-- Specific notes for Claude when generating posts for this person -->
<!-- Add these after the first post is drafted and reviewed -->

---

## Voice Extraction Notes
<!-- Date of voice interview: -->
<!-- Transcript file: people/interviews/[Name-Lastname]/[name]-deep-dive-transcript-1.md -->
<!-- Key themes from interview: -->
`;
}

function generateClaudeMd(config) {
  const teamTable = config.team_members
    .map(
      (m) =>
        `| **${m.name}** | ${m.role} | ${m.positioning} | ${m.post_day || "TBD"} ${m.post_time || ""} |`
    )
    .join("\n");

  const ideationPaths = config.team_members
    .map((m) => `- \`active/ideation/${m.slug}-content-ideation.md\``)
    .join("\n");

  const voicePaths = config.team_members
    .map((m) => `- \`people/team-profiles/${m.slug}-voice-profile.md\``)
    .join("\n");

  const firstMember = config.team_members[0];
  const exampleSlug = firstMember ? firstMember.slug : "person-slug";
  const exampleTopic = config.niche_context
    ? `"${config.niche_context.split(".")[0].trim().slice(0, 50)}..."`
    : '"your topic here"';

  return `# ${config.client_name} LinkedIn Content Engine

**Industry:** ${config.industry}
**System:** Automated competitive intelligence + LinkedIn content production

---

## What This Does

Weekly intelligence system monitors ${config.team_members.length > 0 ? "competitors and industry leaders" : "monitored LinkedIn creators"} and surfaces content ideas for the team. The /linkedin-orchestrate skill manages the full content cycle from ideation through ghostwriting to Notion sync.

**Niche context:** ${config.niche_context}

**Key differentiators:**
${config.differentiators.map((d) => `- ${d}`).join("\n")}

---

## Team

| Name | Role | Positioning | Posting Schedule |
|------|------|-------------|-----------------|
${teamTable}

---

## Quick Start

**To generate a post:**
\`\`\`
/linkedin-ghostwriting person=${exampleSlug} type=workflow topic=${exampleTopic} funnel=mof
\`\`\`

**To run a full content cycle:**
\`\`\`
/linkedin-orchestrate month=apr posts_per_person=2
\`\`\`

**To run intelligence manually:**
\`\`\`
/weekly-intel
\`\`\`

---

## Critical File Locations

### Config (source of truth)
- \`active/intel/client-config.json\` -- client config, team members, Notion IDs
- \`active/intel/targets.json\` -- monitored LinkedIn profiles

### Content Production
- \`active/ideation/\` -- content idea banks per person
${ideationPaths}
- \`active/drafts/\` -- drafted posts
- \`active/calendars/\` -- monthly content calendars
- \`active/orchestration/\` -- session state files

### Voice & Profiles
- \`people/team-profiles/\` -- voice profiles
${voicePaths}
- \`people/interviews/\` -- interview transcripts

### Intelligence
- \`active/intel/\` -- weekly briefs (auto-generated Monday morning)

---

## Skills Available

| Skill | Command | When to Use |
|-------|---------|-------------|
| Full cycle | \`/linkedin-orchestrate month=X\` | Start a new content month |
| One post | \`/linkedin-ghostwriting person=X type=Y topic="Z"\` | One-off drafts |
| Ideation | \`/content-ideation mode=person person=X\` | Expand idea bank |
| Calendar | \`/content-calendar month=X\` | Schedule without full cycle |
| Intel | \`/weekly-intel\` | Manual competitive research |

---

## Posting Cadence

${config.team_members
  .map((m) => `- **${m.name}** (${m.role}): ${m.post_day || "TBD"} ${m.post_time || ""}`)
  .join("\n")}

---

## Content Standards

### Never Use
- Generic language ("revolutionize," "game-changer," "unlock")
- Vague frameworks without concrete examples
- M-dashes (—) -- they're an AI tell
- Generic CTAs ("What do you think?")

### Always Include
- Specific numbers (not "increased conversions" but "increased conversions 47% in 6 weeks")
- Real tools by name
- Team member's actual voice and phrases (from interview transcripts)
- Tactical details people can implement

---

## Setup Status

- [${config.team_members.length > 0 ? "x" : " "}] Client config created (\`active/intel/client-config.json\`)
- [${config.team_members.length > 0 ? "x" : " "}] Team member profiles scaffolded (\`people/team-profiles/\`)
- [ ] Voice interviews completed (see \`tools/INTERVIEW_GUIDE.md\`)
- [ ] Monitoring targets configured (\`active/intel/targets.json\`)
- [ ] GitHub secrets added (APIFY_API_TOKEN, ANTHROPIC_API_KEY)
- [ ] Notion database IDs added to config (if using Notion sync)
- [ ] First content cycle run (\`/linkedin-orchestrate\`)
`;
}

// ─── Main wizard ──────────────────────────────────────────────────────────────

async function main() {
  console.log(`
╔══════════════════════════════════════════════════════════════╗
║       Content Intelligence Setup Wizard                      ║
╚══════════════════════════════════════════════════════════════╝

This wizard generates all files needed to run the content engine.
It takes about 5 minutes to complete.
`);

  // ── Step 1: Client Info ────────────────────────────────────────────────────

  console.log("Step 1/4: Client Info\n─────────────────────");

  const clientName = await ask("Company name: ");
  const industry = await ask("Industry (e.g. 'B2B SaaS', 'GTM Engineering', 'HR Tech'): ");
  const nicheContext = await ask(
    "What does " + clientName + " do? (1-2 sentences): "
  );

  const diffsRaw = await ask(
    "What makes you different? (comma-separated, e.g. 'faster onboarding, uses AI, no long-term contracts'): "
  );
  const differentiators = diffsRaw
    .split(",")
    .map((d) => d.trim())
    .filter(Boolean);

  const keywordsRaw = await ask(
    "Keywords to monitor in competitor posts (comma-separated, or Enter to skip): "
  );
  const keywords = keywordsRaw
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);

  console.log("");

  // ── Step 2: Team Members ───────────────────────────────────────────────────

  console.log("Step 2/4: Team Members\n──────────────────────");
  console.log(
    "Add each person who will post content on LinkedIn.\n"
  );

  const teamMembers = [];
  let addMore = true;

  while (addMore) {
    const name = await ask("Name: ");
    const role = await ask("Role/title: ");
    const positioning = await ask(
      "Positioning angle (1-2 sentences -- what makes their perspective unique): "
    );
    const postDay = await askDefault("Posting day (e.g. Monday, Wednesday)", "Monday");
    const postTime = await askDefault("Posting time (e.g. 8:30 AM)", "9:00 AM");
    const ideasPerWeek = await askDefault("Ideas per week from intel system", "3");

    teamMembers.push({
      name: name.trim(),
      slug: slug(name.trim()),
      role: role.trim(),
      positioning: positioning.trim(),
      post_day: postDay.trim(),
      post_time: postTime.trim(),
      ideas_per_week: parseInt(ideasPerWeek) || 3,
    });

    console.log(`  Added: ${name.trim()} (${role.trim()})\n`);

    const more = await ask("Add another team member? (y/n): ");
    addMore = more.toLowerCase().startsWith("y");
    if (addMore) console.log("");
  }

  console.log("");

  // ── Step 3: Monitoring Targets ─────────────────────────────────────────────

  console.log("Step 3/4: Monitoring Targets\n────────────────────────────");
  console.log(
    "Add LinkedIn creators to monitor -- competitors, inspiration, industry voices.\n"
  );

  const targets = [];
  const hasExistingTargets = existsSync(join(ROOT, "active/intel/targets.json"));

  if (hasExistingTargets) {
    const skip = await ask("targets.json already exists. Keep it? (y/n): ");
    if (skip.toLowerCase().startsWith("y")) {
      console.log("  Keeping existing targets.json.\n");
    } else {
      await collectTargets(targets);
    }
  } else {
    await collectTargets(targets);
  }

  async function collectTargets(list) {
    let addMoreTargets = true;
    while (addMoreTargets) {
      const targetName = await ask("Creator name: ");
      const targetUrl = await ask("LinkedIn URL (e.g. https://linkedin.com/in/username): ");
      const targetCompany = await ask("Company: ");
      const targetTier = await askDefault("Tier (1 = top priority, 2 = secondary)", "1");
      const targetWhy = await ask("Why monitor them? (1 sentence): ");

      list.push({
        name: targetName.trim(),
        url: targetUrl.trim(),
        company: targetCompany.trim(),
        tier: parseInt(targetTier) || 1,
        why: targetWhy.trim(),
      });

      console.log(`  Added: ${targetName.trim()}\n`);

      const more = await ask("Add another? (y/n): ");
      addMoreTargets = more.toLowerCase().startsWith("y");
      if (addMoreTargets) console.log("");
    }
  }

  // ── Step 4: Notion (optional) ──────────────────────────────────────────────

  console.log("\nNotion Integration (optional)\n──────────────────────────────");
  const useNotion = await ask(
    "Do you want to sync posts to a Notion content calendar? (y/n): "
  );

  let notionConfig = { calendar_database_id: "", data_source_id: "" };

  if (useNotion.toLowerCase().startsWith("y")) {
    const dbId = await ask("Notion calendar database ID: ");
    const dsId = await ask("Notion data source ID: ");
    notionConfig = {
      calendar_database_id: dbId.trim(),
      data_source_id: dsId.trim(),
    };
  }

  // ── Step 4: Generate files ─────────────────────────────────────────────────

  console.log("\nStep 4/4: Generating files...\n──────────────────────────────");

  const config = {
    client_name: clientName.trim(),
    industry: industry.trim(),
    niche_context: nicheContext.trim(),
    differentiators,
    keywords_to_monitor: keywords,
    notion: notionConfig,
    team_members: teamMembers,
  };

  // client-config.json
  writeFile(
    join(ROOT, "active/intel/client-config.json"),
    generateClientConfig(config)
  );

  // targets.json (only if not kept)
  if (!hasExistingTargets || targets.length > 0) {
    const targetsToWrite = targets.length > 0 ? targets : [];
    writeFile(
      join(ROOT, "active/intel/targets.json"),
      generateTargetsJson(targetsToWrite)
    );
  }

  // Per-team-member stubs
  for (const member of teamMembers) {
    writeFile(
      join(ROOT, `active/ideation/${member.slug}-content-ideation.md`),
      generateIdeationStub(member)
    );
    writeFile(
      join(ROOT, `people/team-profiles/${member.slug}-voice-profile.md`),
      generateVoiceProfileStub(member)
    );
  }

  // CLAUDE.md
  writeFile(join(ROOT, "CLAUDE.md"), generateClaudeMd(config));

  // ── Completion message ─────────────────────────────────────────────────────

  console.log(`
────────────────────────────────────────────────────────────────
Setup complete! Here's what to do next:
────────────────────────────────────────────────────────────────

1. INTERVIEW each team member (30 min) -- see tools/INTERVIEW_GUIDE.md

   This is how Claude learns their voice.
   Skip this and content will sound generic.

   After each interview, run:
   /content-ideation mode=person person=[slug] count=12

2. ADD LinkedIn creators to monitor (if not added above):
   Edit active/intel/targets.json
   See active/intel/targets.example.json for the format

3. ADD API KEYS as GitHub Actions secrets:
   - APIFY_API_TOKEN   (apify.com → Settings → Integrations)
   - ANTHROPIC_API_KEY (console.anthropic.com)
   - SLACK_WEBHOOK_URL (optional, for Monday morning briefings)

4. PUSH TO GITHUB
   The weekly intel workflow runs automatically every Monday at 5am UTC

5. START YOUR FIRST CONTENT CYCLE:
   /linkedin-orchestrate month=${new Date().toLocaleString("default", { month: "short" }).toLowerCase()} posts_per_person=2

────────────────────────────────────────────────────────────────
`);

  rl.close();
}

main().catch((err) => {
  console.error("Error:", err.message);
  rl.close();
  process.exit(1);
});
