---
name: weekly-intel
description: Manual LinkedIn competitive intelligence run. Fetches recent posts from monitored creators, identifies trending topics, surfaces ready-to-draft ideas and needs-info opportunities per team member, and generates a pre-call agenda for each person's bi-weekly strategy call.
trigger: /weekly-intel
---

# Weekly LinkedIn Intel Skill

**Use when:** You want to run the intelligence pipeline manually (mid-week, before a specific call, or when you want to check on a specific topic).

**Automated version:** The same pipeline runs automatically every Monday via GitHub Actions (`.github/workflows/weekly-intel.yml`).

---

## What This Skill Does

1. Reads `active/intel/client-config.json` to load client context and team members
2. Reads `active/intel/targets.json` to find monitored LinkedIn profiles
3. Fetches their posts from the last 7 days via the LinkedIn scraper MCP
4. Analyzes trending topics in the client's industry and niche
5. Surfaces two tiers of content ideas per team member:
   - **Ready to draft** -- topics clearly in their wheelhouse, can write immediately
   - **Needs info** -- strong market opportunities where the client's angle is unknown, flagged with specific questions to collect in the bi-weekly call
6. Generates a **pre-call agenda** per person for the bi-weekly strategy call
7. Flags keyword gaps and opportunities
8. Writes a brief to `active/intel/YYYY-MM-DD-weekly-brief.md`
9. Appends top 2 ready-to-draft ideas (`Status | Available`) and all needs-info ideas (`Status | Needs Info`) to each team member's ideation file at `active/ideation/[slug]-content-ideation.md`

---

## Instructions

When `/weekly-intel` is invoked, follow these steps:

### Step 1: Load config and targets

Read `active/intel/client-config.json`. Extract:
- `client_name` -- for labeling the output
- `niche_context` -- the analytical lens for identifying relevant trends
- `differentiators` -- what makes this client unique (use to find gaps competitors miss)
- `keywords_to_monitor` -- specific terms to flag
- `team_members` -- array of `{ name, slug, role, positioning }` objects

Read `active/intel/targets.json`. Each entry has `name`, `url`, `company`, `tier`, and `why`.

### Step 2: Fetch recent posts via LinkedIn scraper MCP

For each target, use the LinkedIn scraper MCP (configured in `.claude/mcp.json`).

If the MCP is unavailable, use Perplexity to search for recent posts from each creator and note which posts you couldn't retrieve.

Filter to posts from the last 7 days. If a creator has no recent posts, note them as "inactive this week."

### Step 3: Analyze the posts

For each post collected, note:
- Author + company
- Hook (first line)
- Topic/subject
- Engagement (reactions + comments if visible)
- Format (text, image, diagram, video)

Then identify:
- **Trending topics:** What subjects are multiple creators covering this week?
- **Keyword alerts:** Appearances of terms in `config.keywords_to_monitor`
- **Gaps:** What's NOT being covered that this client could own?

### Step 4: Generate two-tier ideas per team member

For each person in `config.team_members`, generate:

**Ready-to-draft ideas (2-3 per person):**
- Topics clearly in their wheelhouse based on their positioning and role
- Full context available to draft immediately
- Include: title, angle, why_now, gap_vs_competitors, inspired_by

**Needs-info ideas (2-3 per person):**
- Strong opportunities spotted in competitor content where the client's specific angle/methodology/story is unknown
- Don't skip these -- surface the opportunity even when the client angle is unclear
- Include: title, opportunity (why it's valuable), why_now, 3 specific questions to ask in the bi-weekly call, inspired_by

**Pre-call agenda (3 talking points per person):**
- Frame as: "Here's what's happening in your space this week, here's why this matters for your audience"
- Use these to open the bi-weekly strategy call with this person
- Make them conversational, not scripted

### Step 5: Write the brief

Write to `active/intel/[today's date]-weekly-brief.md` using this format:

```markdown
# Weekly Intel Brief -- [Date]

> Auto-generated from [N] posts across [X] creators
> Client: [client_name]

## Trending This Week

**[Topic]** -- covered by [Creator1], [Creator2] ([N] posts)

## Keyword Alerts

- "[keyword]" -- [N] posts this week. [context]

---

## [Person Name]

### Pre-Call Agenda
> Use these talking points to open your next bi-weekly call with [First Name]

1. [talking point]
2. [talking point]
3. [talking point]

### Ready to Draft (can write now)

### Ready 1: [Title]
**Angle:** [What this client's take would be]
**Why now:** [Why this week is the right time]
**Gap vs. competitors:** [What's missing from what others covered]
**Inspired by:** [Creator name, post hook]

### Needs More Info (collect in call)

### Needs Info 1: [Title]
**Opportunity:** [Why this is a strong content opportunity right now]
**Why now:** [Timeliness]
**Questions to ask in next call:**
1. [question]
2. [question]
3. [question]
**Inspired by:** [Creator name, post hook]

[Repeat per team member]

---

## Weekly Recommendation

"[Sentence that captures the best opportunity this week]"
```

### Step 6: Append ideas to ideation files

For each team member, append to `active/ideation/[slug]-content-ideation.md`:

**Top 2 ready-to-draft ideas -- Status | Available:**
```markdown
---

## [NEW - Week of YYYY-MM-DD] Ready-to-Draft Ideas from Weekly Intel

### Intel Idea 1: [Title]

| Field | Value |
|-------|-------|
| Status | Available |
| Source | Weekly Intel [Date] |

**Angle:** [angle]
**Why now:** [why now]
```

**All needs-info ideas -- Status | Needs Info:**
```markdown
---

## [NEW - Week of YYYY-MM-DD] Needs-Info Ideas from Weekly Intel

### Needs Info Idea 1: [Title]

| Field | Value |
|-------|-------|
| Status | Needs Info |
| Source | Weekly Intel [Date] |

**Opportunity:** [opportunity text]
**Why now:** [why_now]

**Questions to ask in next call:**
1. [question 1]
2. [question 2]
3. [question 3]
```

**Important:** Needs-info ideas accumulate in the ideation file. They persist until the information is collected and their status is changed to `Available`. This builds an opportunity bank that grows over time -- Mike can see what's worth chasing even when the client angle isn't ready yet.

---

## The Bi-Weekly Call Rhythm

The intel system is designed to feed a bi-weekly 30-minute call with each person who posts.

**Cadence:** Every 2 weeks per poster. Separate calls per person -- not a team call.

**The flow:**
1. Monday: Intel brief lands automatically (or run `/weekly-intel` manually)
2. Day before call: Review the "Pre-Call Agenda for [Name]" section in the brief
3. Bi-weekly call: Open with the pre-call talking points, discuss which "needs info" ideas to pursue, person explains their methodology/angle/story
4. After call: Transcribe, save to `people/interviews/[Name-Lastname]/[name]-transcript-[N].md`
5. Run: `/content-ideation mode=person person=[slug] count=6`
6. Update "Needs Info" ideas that now have enough info: change their status to `Available`

**The ready command after updating a Needs Info idea:**
```
/linkedin-ghostwriting person=[slug] type=[post-type] topic="[topic]" funnel=[tof|mof|bof]
```

---

## Output Summary

When done, summarize for the user:
- How many posts you analyzed
- Top 3 trending topics
- Your #1 recommended ready-to-draft idea per team member
- How many needs-info ideas were surfaced total
- Link to the full brief (file path)
