---
name: linkedin-orchestrate
description: "Full LinkedIn content cycle orchestrator. Runs ideation → calendar → ghostwriting → Notion sync as a single pipeline with one human selection gate in the middle. Use when starting a monthly content cycle. Triggers on: /linkedin-orchestrate month=apr, start content cycle, run the content pipeline."
---

# LinkedIn Orchestrator

One command to run the full monthly content cycle: ideation → selection gate → calendar → all post drafts → Notion sync.

This skill wraps `/content-ideation`, `/content-calendar`, and `/linkedin-ghostwriting` into a coordinated pipeline. Session state is saved to disk after each phase so `mode=resume` can pick up mid-cycle without re-running completed work.

---

## Usage

```
/linkedin-orchestrate month=[month] year=[year] posts_per_person=[n] mode=[fresh|resume]
```

**Parameters:**
- `month`: Target month (apr, may, jun, etc.)
- `year`: Optional. Defaults to current year.
- `posts_per_person`: Posts per team member (default: 2)
- `mode`: `fresh` = start new cycle (default), `resume` = pick up from saved state

**Examples:**
```
/linkedin-orchestrate month=apr posts_per_person=2
/linkedin-orchestrate month=apr mode=resume
/linkedin-orchestrate month=may year=2026 posts_per_person=3
```

---

## Instructions

You are running the complete LinkedIn content production cycle. Execute the phases below in sequence, saving state after each phase completes.

---

### PHASE 0: Pre-Flight Check

Before doing anything else:

**1. Load client config**

Read `active/intel/client-config.json`. Extract:
- `client_name` -- for display
- `team_members` -- the full team (name, slug, role, positioning)
- `notion.calendar_database_id` and `notion.data_source_id` -- for Phase 4

**2. Check for existing session state**

Look for `active/orchestration/[month]-[year]-session.md`

If this file exists AND `mode=resume`:
- Read the session file
- Identify which phases are complete and which posts are already drafted
- Report what was found: "Found session from [date]. Calendar complete. 7/12 posts drafted. Resuming from post 8."
- Skip to the appropriate phase (don't re-run completed phases)

If this file exists AND `mode=fresh`:
- Warn: "A session file already exists for [month] [year]. Running fresh will overwrite it. Proceed? (y/n)"
- Wait for confirmation before continuing

If `mode=resume` but no session file exists:
- Inform: "No session file found for [month] [year]. Starting fresh instead."
- Continue with fresh start

**3. Check existing ideation files**

For each team member in config, scan `active/ideation/[slug]-content-ideation.md` to count ideas with `Status | Available`.

Note: if an ideation file doesn't exist for a person, they need ideation run.

**Idea health check -- run this for each person:**

After counting available ideas, calculate how many will remain after this cycle:
`remaining = available_ideas - posts_per_person`

| Remaining after cycle | Status | Label |
|----------------------|--------|-------|
| 0 or negative | Empty -- will be depleted this cycle | SCHEDULE INTERVIEW |
| 1-2 | Running low -- 1 cycle of runway left | BOOK SOON |
| 3-5 | Healthy | OK |
| 6+ | Well stocked | GOOD |

Flag anyone at SCHEDULE INTERVIEW or BOOK SOON prominently.

**4. Pull current state from Notion**

Load Notion IDs from config: `notion.calendar_database_id` and `notion.data_source_id`.

Use `mcp__claude_ai_Notion__notion-fetch` on the calendar database to identify:
- Posts that already exist for the target month (to avoid duplicates)
- Posts that are `Published` or `Approved & Scheduled` (never overwrite these)
- What funnel stage coverage already exists this month

**5. Print pre-flight summary and confirm:**

```
=== PRE-FLIGHT: [Month] [Year] Content Cycle ===

Client: [client_name]
Target: [posts_per_person] posts × [n] people = [total] posts

Idea inventory (available now → remaining after this cycle):
  [Name]:   [n] ideas → [n] remaining  [GOOD / OK / BOOK SOON / SCHEDULE INTERVIEW]
  [Name]:   [n] ideas → [n] remaining  [status]
  ...

Ideation will run for: [names with fewer than posts_per_person × 2 available ideas]

[If anyone is BOOK SOON or SCHEDULE INTERVIEW:]
  [Name] -- [remaining] ideas left after this cycle. Book a follow-up interview before next cycle.

Ready to run? (y/n)
```

Wait for confirmation before proceeding.

---

### PHASE 1: Ideation

**Threshold rule:** Only run ideation for a person if they have fewer than `posts_per_person × 2` available ideas. If they already have enough banked ideas, skip ideation for that person.

**For each person who needs ideation:**

Follow the `/content-ideation` skill logic:

1. Read the ColdIQ framework (or equivalent post type reference in `knowledge/`)
2. Read their interview transcript(s) from `people/interviews/[Name-Lastname]/`
3. Read their voice profile from `people/team-profiles/[slug]-voice-profile.md`
4. Mine for ideas across all 12 post types
5. Append new ideas to `active/ideation/[slug]-content-ideation.md` (don't overwrite existing ideas)

When appending, add a section header:

```
---

## New Ideas - [Month] [Year] Cycle
Generated: [Date]
```

**After all ideation is done, save initial session state** at `active/orchestration/[month]-[year]-session.md`:

```markdown
# Content Cycle: [Month] [Year]
Client: [client_name]
Started: [Date]
Posts per person: [n]
Total posts: [n]

## Phase Status
- [x] Phase 0: Pre-flight (complete)
- [x] Phase 1: Ideation (complete)
- [ ] Phase 2: Selection gate (pending input)
- [ ] Phase 3: Calendar
- [ ] Phase 4: Drafting
- [ ] Phase 5: Notion sync

## Selected Ideas
(pending selection)

## Post Status
(pending calendar)
```

---

### PAUSE: Human Selection Gate

This is the only mandatory human checkpoint. Present a numbered selection table, then wait.

**Build the selection menu from available ideas in each person's ideation file.**

For each person, surface their top candidates. Rank by:
1. **Funnel gap** - what the team needs more of to hit 40/30/30
2. **Freshness** - ideas not used in the previous calendar
3. **Source strength** - ideas with strong transcript quotes get priority

Format:

```
=== IDEA SELECTION: [Month] [Year] ===

Review the ideas below. For each person, pick which ideas to schedule this cycle.
Reply in this format: "[Name]: 1,3 / [Name]: 2 / [Name]: 1,2"
Or say "use recommended" to auto-approve the top picks (marked with ★).

Target distribution across all [total] posts: [n] TOF / [n] MOF / [n] BOF

---

[NAME] (pick [posts_per_person])
  ★ [1] [post-type] | [funnel]: "[Idea title]"
  [2] [post-type] | [funnel]: "[Idea title]"
  [3] [post-type] | [funnel]: "[Idea title]"

[NAME] (pick [posts_per_person])
  ...

---

Recommended distribution: [n] TOF / [n] MOF / [n] BOF
★ marks the recommended pick where relevant.
```

**Wait for response.** Do not proceed until you receive idea selections.

When they respond, parse selections. If format is ambiguous, confirm before continuing:
```
Confirmed selections:
  [Name]: [Idea 1 title] (hot-take/TOF) + [Idea 3 title] (story/MOF)
  [Name]: [Idea 2 title] (workflow/MOF)
  ...

Proceeding to calendar? (y/n)
```

**Update session file** with confirmed selections and mark selection gate complete.

---

### PHASE 2: Calendar

Follow the `/content-calendar` skill logic:

1. Calculate total posts and 40/30/30 funnel distribution
2. Assign confirmed ideas to publishing dates (use `post_day` from config if set, otherwise Tue/Wed/Thu preferred; no same person twice in a week)
3. Generate the full markdown calendar
4. Save to `active/calendars/[month]-[year]-content-calendar.md`
5. Save CSV to `active/calendars/[month]-[year]-content-calendar.csv`

Display the full calendar for quick review, then continue without waiting.

**Update session file** with calendar link and per-post status:

```markdown
## Calendar
Saved: active/calendars/[month]-[year]-content-calendar.md

## Post Status

| # | Date | Person | Type | Funnel | Topic | Status |
|---|------|--------|------|--------|-------|--------|
| 1 | Apr 7 | [Name] | hot-take | TOF | [title] | pending |
| 2 | Apr 9 | [Name] | workflow | MOF | [title] | pending |
...
```

Mark Phase 2 complete in session file.

---

### PHASE 3: Post Drafting

**Lead magnet asset gate (run before drafting begins):**

Scan the post list for any posts with type `lead-magnet` or funnel stage `BOF`. For each one, pause and ask:

```
Before I draft [Person]'s lead-magnet post ("[topic]"), I need two things:

1. What is the specific lead magnet being offered? (name and format)
2. What is the form URL where people sign up?

The post copy must reference a real, named asset and a real URL -- not a placeholder.
If the asset or form doesn't exist yet, either create it first or swap this post type
to a different BOF type (case-study or offer).
```

Wait for response before drafting that post. Other non-BOF posts can be drafted in the meantime.

---

For each post in the calendar, in date order, follow the `/linkedin-ghostwriting` skill logic:

1. Load the person's voice profile and interview transcript
2. Load the client context from `active/intel/client-config.json`
3. Generate the full post with all humanizing techniques
4. Save the draft to `active/drafts/[month]-launch/[slug]-[month]-[day].md`
5. Use the Standard Draft File Structure from the ghostwriting skill
6. Update that post's status to `drafted` in the session file
7. Print a brief confirmation: `[Name] | Apr 7 | hot-take -- saved to drafts/[month]-launch/[slug]-apr-7.md`

**After all drafts are complete**, print a summary:

```
Phase 3 complete. All [n] posts drafted.
Drafts saved to: active/drafts/[month]-launch/
```

Mark Phase 3 complete in session file.

**Resume behavior:** If `mode=resume` and some posts already have status `drafted` in the session file, skip those and continue from the first `pending` post.

---

### PHASE 4: Notion Sync

After all posts are drafted locally, push each one to the Notion LinkedIn Content Calendar.

Load IDs from `active/intel/client-config.json`:
- `notion.calendar_database_id`
- `notion.data_source_id`

**Notion MCP tool names** (deferred tools -- load via ToolSearch before calling):
- `mcp__claude_ai_Notion__notion-search` -- find existing entries by title
- `mcp__claude_ai_Notion__notion-fetch` -- get page/database details
- `mcp__claude_ai_Notion__notion-create-pages` -- create new entries
- `mcp__claude_ai_Notion__notion-update-page` -- update existing entries

**For each drafted post:**

1. Use `notion-search` to check if a matching entry already exists
2. If it **doesn't exist**, create a new entry using `notion-create-pages` with `data_source_id` from config
3. If it **already exists**, use `notion-update-page` instead -- never create duplicates
4. Mark the post as `notion-synced` in the session file
5. Print confirmation: `Synced to Notion: [Name] | Apr 7 | hot-take`

**Properties to set when creating/updating:**

| Notion Property | Value | Source |
|----------------|-------|--------|
| `Content Title` | Post topic/headline | From draft file metadata |
| `Author` | User ID | Look up via `notion-search query_type=user query="[Name]"` |
| `date:Publish Date:start` | Publishing date (ISO format: 2026-04-07) | From calendar |
| `date:Publish Date:is_datetime` | 0 | Always 0 |
| `Status` | Drafting | Set by orchestrator |
| `Funnel Stage` | TOF / MOF / BOF | From draft file metadata |
| `Content Type` | Mapped value | From post type (see mapping below) |
| `Post Copy` | Full plain-text post | From draft file "Post Copy" section |
| `Design/Image Brief` | Full design brief | From draft file "Design Brief" section |
| `Lead Magnet?` | `__YES__` or `__NO__` | lead-magnet type = YES, else NO |

**Look up author user IDs once** at the start of Phase 4 (not once per post) and cache them for the full sync run.

**Content type mapping:**

| Local Post Type | Notion Content Type |
|----------------|---------------------|
| hot-take | Hot take |
| trend-signal | Hot take |
| pain-point | Hot take |
| benchmark | Hot take |
| workflow | Workflow |
| cheat-sheet | Workflow |
| playbook | Workflow |
| story | Story |
| experiment | Story |
| metrics | Story |
| case-study | Case Study |
| lead-magnet | Lead-magnet |
| offer | Offer |

**Important:** Post copy must be plain text only -- no markdown formatting. LinkedIn doesn't render markdown.

Mark Phase 4 complete in session file.

---

### PHASE 5: Final Summary

```
=== [MONTH] [YEAR] CYCLE COMPLETE ===
Client: [client_name]

[n] posts drafted across [n] people
Funnel distribution: [n] TOF ([x]%) / [n] MOF ([x]%) / [n] BOF ([x]%)
[n]/[n] posts synced to Notion LinkedIn Content Calendar

Drafts: active/drafts/[month]-launch/
Calendar: active/calendars/[month]-[year]-content-calendar.md
Session state: active/orchestration/[month]-[year]-session.md

Next steps:
1. Review posts in Notion (Status: Drafting) -- approve copy
2. Share each post in Slack for 24-hour team review
3. Send design briefs to designer
4. Mark approved posts as "Approved" in Notion
5. Run /linkedin-orchestrate month=[next month] when ready for next cycle
```

Update session file to mark all phases complete.

---

## Session State File Format

Full format for `active/orchestration/[month]-[year]-session.md`:

```markdown
# Content Cycle: [Month] [Year]
Client: [client_name]
Started: [Date]
Posts per person: [n]
Total posts: [n]

## Phase Status
- [x] Phase 0: Pre-flight (complete [date])
- [x] Phase 1: Ideation (complete [date])
- [x] Phase 2: Selection gate (complete [date])
- [x] Phase 3: Calendar (complete [date])
- [ ] Phase 4: Drafting (in progress)
- [ ] Phase 5: Notion sync (pending)

## Selected Ideas

### [Name]
1. hot-take | TOF | "[Idea title]"
2. story | MOF | "[Idea title]"

[... etc for all team members]

## Calendar
Saved: active/calendars/[month]-[year]-content-calendar.md

## Post Status

| # | Date | Person | Type | Funnel | Topic | Status |
|---|------|--------|------|--------|-------|--------|
| 1 | Apr 7 | [Name] | hot-take | TOF | [title] | drafted |
| 2 | Apr 9 | [Name] | workflow | MOF | [title] | notion-synced |
| 3 | Apr 14 | [Name] | story | MOF | [title] | pending |
...
```

**Status values:**
- `pending` -- not yet drafted
- `drafted` -- draft saved to `active/drafts/[month]-launch/`
- `notion-synced` -- pushed to Notion
- `approved` -- team member approved (set manually)
- `published` -- live on LinkedIn (set manually)

---

## Resume Logic

When `mode=resume`:

1. Read session file
2. Check Phase Status section:
   - If selection gate is pending → jump to the selection gate prompt
   - If calendar is pending → jump to Phase 2
   - If drafting is in progress → skip all `drafted` and `notion-synced` rows, continue from first `pending` row
   - If Notion sync is pending → only push posts that don't have `notion-synced` status
   - If all phases complete → print: "Cycle already complete. Start a new cycle with mode=fresh."

---

## Funnel Distribution Reference

| Total Posts | TOF (40%) | MOF (30%) | BOF (30%) |
|-------------|-----------|-----------|-----------|
| 4 | 2 | 1 | 1 |
| 6 | 2 | 2 | 2 |
| 8 | 3 | 3 | 2 |
| 10 | 4 | 3 | 3 |
| 12 | 5 | 4 | 3 |
| 16 | 6 | 5 | 5 |

---

## Critical Rules

**Never re-run completed work** when in `mode=resume`. The session file is ground truth.

**Never overwrite existing ideation ideas.** Phase 1 is additive -- append new ideas, don't replace.

**Never push to Notion with markdown formatting.** Post copy must be plain text before pushing.

**Always save session state after each phase.** If the session ends unexpectedly, the next `mode=resume` run must pick up where things left off.

**One human gate, one time.** The selection gate is the only moment that requires human input. Everything before it (ideation) and after it (calendar, drafting, Notion sync) runs automatically.

**Check ideation file status carefully.** Only ideas with `Status | Available` are eligible. Ideas already marked `Status | Drafted` or `Status | Published` are not available.
