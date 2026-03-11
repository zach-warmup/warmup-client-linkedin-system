---
name: content-calendar
description: "Create a monthly content calendar following the 40/30/30 TOF/MOF/BOF framework. Use when planning a content month, distributing posts across team members, or scheduling LinkedIn content. Triggers on: content calendar, plan the month, schedule posts, distribute content. Outputs a markdown calendar and CSV for tracking."
---

# Content Calendar Skill

Create a monthly content calendar that distributes LinkedIn posts across team members while maintaining optimal funnel balance. Outputs both a readable markdown calendar and a CSV for tracking.

## Usage

```
/content-calendar month=[month] year=[year] posts_per_person=[n] topic_bank=[path]
```

**Parameters:**
- `month`: Target month (jan, feb, mar, apr, may, jun, jul, aug, sep, oct, nov, dec)
- `year`: Target year (default: current year)
- `posts_per_person`: Posts per team member (default: 2)
- `topic_bank`: Optional path to content ideation output file to pull topics from

**Examples:**
```
/content-calendar month=apr year=2026 posts_per_person=2
/content-calendar month=may posts_per_person=3 topic_bank="active/ideation/ideation-output.md"
```

---

## Instructions

You are creating a monthly content calendar that distributes LinkedIn posts across the team while maintaining optimal funnel balance.

### STEP 1: Load Team from Config

Read `active/intel/client-config.json`. Extract:
- `team_members` -- the full list of people posting content, each with `name`, `slug`, `role`, `positioning`, and optional `post_day`, `post_time`

**Total Posts = team_members.length × posts_per_person**

Example: 3 people × 2 posts = 6 posts/month

**Funnel Distribution (40/30/30):**
- TOF (Top of Funnel): 40% of posts
- MOF (Middle of Funnel): 30% of posts
- BOF (Bottom of Funnel): 30% of posts

Example for 12 posts:
- TOF: 5 posts (40%)
- MOF: 4 posts (30%)
- BOF: 3 posts (30%)

---

### STEP 2: Assign Post Types by Person

To determine which post types each person is best suited for, read their voice profile at `people/team-profiles/[slug]-voice-profile.md`.

Use these signals from the voice profile:
- "breaks down complex systems" → workflow, playbook
- "challenges assumptions / contrarian" → hot-take, pain-point
- "shares personal journey" → story, experiment
- "cites data and results" → metrics, benchmark, case-study
- "teaches step by step" → workflow, cheat-sheet

If the person has a `post_day` in config, respect it when scheduling.

**Post Type Reference:**

TOF Types:
- `hot-take` - Contrarian POV
- `trend-signal` - Emerging patterns
- `pain-point` - Problem + hidden cause
- `benchmark` - Data comparisons

MOF Types:
- `workflow` - Step-by-step tactical
- `playbook` - Strategic frameworks
- `story` - Personal narrative
- `experiment` - What you tested
- `metrics` - Dashboard breakdowns
- `cheat-sheet` - Quick reference

BOF Types:
- `case-study` - Client transformations
- `lead-magnet` - Free resource offers
- `offer` - Service promotion

---

### STEP 3: Schedule Optimal Posting Days

**Best LinkedIn posting days:** Tuesday, Wednesday, Thursday
**Avoid:** Saturday, Sunday (lowest engagement)
**Monday/Friday:** Use sparingly, or if config specifies a person's post_day

**Spacing rules:**
- No two posts from the same person in the same week
- Spread posts across the month evenly
- Alternate funnel stages throughout the week (don't cluster all BOF at month end)
- If a team member has `post_day` specified in config, use that day for their posts

**Posting cadence for 12 posts/month:**
- Week 1: 3 posts
- Week 2: 3 posts
- Week 3: 3 posts
- Week 4: 3 posts

---

### STEP 4: Load Topic Bank from Content Ideation

#### If `topic_bank` parameter IS provided:

1. **Read the ideation output file** at the specified path

2. **Parse the structure** - The ideation output is organized by person, then by post type:
   ```
   ## TOF IDEAS (Top of Funnel)
   ### Hot-Take Ideas
   **Idea 1: [Working Title]**
   | Post Type | hot-take |
   | Funnel Stage | TOF |
   ...
   ```

3. **Match ideas to calendar slots** using this logic:
   - For each calendar slot, find an idea from the topic bank that matches:
     - **Person** (the person assigned to that calendar slot)
     - **Post Type** (the type assigned to that slot based on funnel distribution)
     - **Funnel Stage** (TOF/MOF/BOF)
   - Use the idea's **"Working Title"** as the **Post Title** in the calendar
   - Mark each idea as "used" so it's not assigned to multiple slots

4. **Handle mismatches:**
   - If a person has no ideas for a required post type, flag it: `"[NEEDS IDEATION: workflow for [name]]"`
   - If the topic bank doesn't have enough ideas, note which slots need follow-up

#### If `topic_bank` parameter is NOT provided:

Prompt the user:
```
No topic bank provided.

For best results, run content ideation first:
/content-ideation mode=all count=12

Then run the calendar with the output:
/content-calendar month=apr topic_bank="path/to/ideation-output.md"

Alternatively, I can generate placeholder topics based on each person's
positioning and expertise. These will need to be refined before ghostwriting.

Generate placeholders? (y/n)
```

If user confirms placeholders, generate generic topics based on:
1. Person's positioning from voice profile
2. The client's core topics from `config.niche_context`
3. The assigned post type

Mark all placeholder topics with `[PLACEHOLDER]` prefix so they're easy to identify and replace.

---

### STEP 5: Generate Calendar

Create the calendar following this structure:

```
===============================================
CONTENT CALENDAR: [Month] [Year]
Generated: [Date]
Team: [names from config]
Total Posts: [n]
Distribution: [n] TOF / [n] MOF / [n] BOF
===============================================

## Week 1: [Date Range]

| Day | Date | Person | Post Type | Funnel | Topic |
|-----|------|--------|-----------|--------|-------|
| Tue | [Date] | [Name] | [type] | TOF | [Topic title] |
| Wed | [Date] | [Name] | [type] | MOF | [Topic title] |
| Thu | [Date] | [Name] | [type] | BOF | [Topic title] |

## Week 2: [Date Range]
...

## Week 3: [Date Range]
...

## Week 4: [Date Range]
...

---

## Summary by Person

| Person | Posts | Types | Funnel Mix |
|--------|-------|-------|------------|
| [Name] | 2 | hot-take, case-study | 1 TOF, 1 BOF |
...

## Summary by Funnel Stage

| Stage | Count | Post Types Used |
|-------|-------|-----------------|
| TOF | 5 | hot-take (2), trend-signal (2), pain-point (1) |
| MOF | 4 | workflow (2), story (1), playbook (1) |
| BOF | 3 | case-study (2), lead-magnet (1) |
```

---

### STEP 6: Generate CSV Output

After the markdown calendar, create a CSV file at:
`active/calendars/[month]-[year]-content-calendar.csv`

**CSV Columns:**

| Column | Filled By Skill | Notes |
|--------|-----------------|-------|
| Post Title | Yes | From topic bank or generated placeholder |
| Author | Yes | Team member name |
| Publish Date | Yes | YYYY-MM-DD format |
| Status | No | Leave blank (user fills: Draft, In Review, Approved, Published) |
| Content Type | Yes | Post type (workflow, story, hot-take, etc.) |
| Funnel Stage | Yes | TOF, MOF, or BOF |
| Post Copy | No | Leave blank (filled after ghostwriting) |
| Design Brief | No | Leave blank (filled after ghostwriting) |
| Lead Magnet | No | Leave blank (user marks Yes/No) |
| Notes | No | Leave blank (user adds notes) |

**CSV Format:**
```csv
Post Title,Author,Publish Date,Status,Content Type,Funnel Stage,Post Copy,Design Brief,Lead Magnet,Notes
"[Topic title]",[Name],2026-04-07,,hot-take,TOF,,,,
...
```

---

### STEP 7: Output Format

Present the complete output:

```
===============================================
CONTENT CALENDAR: [Month] [Year]
===============================================

[Markdown calendar]

---

## CSV Export

Saved to: active/calendars/[month]-[year]-content-calendar.csv

### Preview (first 5 rows):
| Post Title | Author | Publish Date | Content Type | Funnel Stage |
...

---

## Next Steps

1. Review calendar for any conflicts or preferences
2. Run /content-ideation if you need more topic ideas
3. Use /linkedin-ghostwriting to write each post
4. Fill in Status, Post Copy, Design Brief columns as you go
```

---

## Quality Checklist

Before generating the calendar, verify:

- [ ] Total posts match (team count × posts_per_person)
- [ ] Funnel distribution is ~40/30/30
- [ ] No person posts twice in same week
- [ ] Posts spread evenly across weeks
- [ ] Optimal days used (Tue/Wed/Thu primarily, or config-specified days)
- [ ] Post types match person strengths from voice profile
- [ ] Topics are specific (not generic placeholders)
- [ ] CSV saved to active/calendars/

---

## Notion Sync (Phase 4 of linkedin-orchestrate)

When this skill runs as part of `/linkedin-orchestrate`, the calendar slots feed directly into Phase 4 (Notion sync). Load Notion IDs from `active/intel/client-config.json` under the `notion` key:
- `notion.calendar_database_id` -- the database to sync to
- `notion.data_source_id` -- use as parent when creating pages

---

## Integration with Other Skills

```
/content-ideation mode=all count=8
    (generates topic bank per person)

/content-calendar month=apr topic_bank="path/to/ideation-output.md"
    (creates calendar with real topics)

/linkedin-ghostwriting person=[slug] type=[type] topic="[topic]"
    (writes each post from calendar)
```
