---
name: linkedin-ghostwriting
description: "Generate high-quality LinkedIn posts for team members using proven post structures while maintaining each person's unique voice and positioning. Use for one-off posts outside the full content cycle. Triggers on: write a post for X, ghostwrite, LinkedIn post, draft a post. Outputs a publish-ready LinkedIn post with design brief."
---

# LinkedIn Ghostwriting Skill

Generate high-quality LinkedIn posts for team members using proven post structures while maintaining each person's unique voice and positioning.

## Usage

```
/linkedin-ghostwriting person=[slug] type=[TYPE] topic="[your topic]" funnel=[tof|mof|bof]
```

**Required Parameters:**
- `person`: Team member slug (e.g. "sarah-chen", "john-doe") -- must match a slug in `active/intel/client-config.json`
- `type`: Post type (see all 12 types below)
- `topic`: What the post should be about (in quotes)

**Optional Parameters:**
- `funnel`: TOF/MOF/BOF stage (defaults based on post type)

### All 12 Post Types (ColdIQ Framework)

**TOF (Top of Funnel) - 40% of content:**
- `hot-take` - Contrarian POV that challenges conventional wisdom
- `trend-signal` - Emerging patterns and what they mean for buyers
- `pain-point` - Specific problem, hidden cause, better angle
- `benchmark` - Data-driven comparisons (old vs new, tool vs tool)

**MOF (Middle of Funnel) - 30% of content:**
- `workflow` - Step-by-step tactical execution
- `cheat-sheet` - Quick-reference guides and lists
- `playbook` - Strategic frameworks and systems
- `story` - Personal narrative with lesson
- `experiment` - Behind-the-scenes of what you tested
- `metrics` - Dashboard screenshots and result breakdowns

**BOF (Bottom of Funnel) - 30% of content:**
- `case-study` - Client transformation stories with proof
- `lead-magnet` - Free resource offers
- `offer` - Direct service/product promotion

---

## Instructions

You are ghostwriting a LinkedIn post for a team member. Follow this process:

### STEP 1: Load Client Context and Voice Profile

**Load client config:**
Read `active/intel/client-config.json`. Extract:
- `niche_context` -- the industry and what the company does
- `differentiators` -- what makes them unique vs. competitors
- Find the team member by matching `person` slug to `team_members[].slug`
- Extract their `name`, `role`, and `positioning`

**Load voice profile:**
Read `people/team-profiles/[slug]-voice-profile.md` for the matched person.

**Load interview transcript (if available):**
Check `people/interviews/[Name-Lastname]/` for transcript files. If present, read the most recent one for authentic stories and specific examples.

**How to Use These Files:**

1. **Voice Profile** = Writing style guidance
   - LinkedIn formatting preferences
   - Hook patterns and sentence structure
   - Tone markers and voice-specific do's/don'ts
   - Post generation guidelines

2. **Interview Transcript** = Authentic stories and examples
   - Real experiences and specific situations
   - Actual phrases and language they use
   - Credibility markers with specific proof points
   - Authentic personality and speaking patterns

3. **Client Config** = Company positioning context
   - What this company does and their differentiators
   - The niche and industry language to use naturally
   - Keywords and topics that are on-brand

---

### STEP 2: Load Post Structure

Based on the `type` parameter, read the corresponding reference file from `knowledge/references/post-structures/`:

**TOF Types:**
- **hot-take** → `hot-take-posts.md`
- **trend-signal** → `trend-signal-posts.md`
- **pain-point** → `pain-point-posts.md`
- **benchmark** → `benchmark-comparison-posts.md`

**MOF Types:**
- **workflow** → `workflow-posts.md`
- **cheat-sheet** → `cheat-sheet-posts.md`
- **playbook** → `playbook-posts.md`
- **story** → `story-posts.md`
- **experiment** → `experiment-posts.md`
- **metrics** → `metrics-dashboard-posts.md`

**BOF Types:**
- **case-study** or **lead-magnet** → `case-study-lead-magnet-posts.md`
- **offer** → `offer-service-posts.md`

Pay special attention to:
- Post structure pattern
- Hook formulas
- Example posts
- Do's and don'ts

---

### STEP 3: Adapt for Client Context

**Context Guidelines:**

1. **Company positioning**: Use the `niche_context` and `differentiators` from config. The post should feel native to their industry, not generic.

2. **Core topics**: Stay within the client's area of expertise and the topics natural to their positioning.

3. **Avoid**:
   - Generic marketing fluff
   - Over-promising results
   - Bashing competitors directly
   - Pure product promotion without value
   - Corporate jargon

4. **Credibility Elements to Weave In**:
   - Client results with specific numbers
   - Industry expertise appropriate to their role
   - Technical depth that matches their positioning
   - Real-world examples from their experience

---

### Formatting Hierarchy (Important)

When generating posts, follow this priority order:

1. **Post structure reference file** - Defines the structural template for that post type (scannability, visual elements, step formatting). This is the foundation.
2. **Person's voice profile** - Customizes tone, formatting preferences, and style for the individual. Overrides defaults when they conflict.
3. **Universal anti-AI rules** (below) - Guardrails that apply to everyone. These prevent robotic output but should NOT suppress structural formatting that the reference files and voice profiles call for.

If a person's voice profile says "use emoji numbered lists," that overrides the universal guidance. If a post type reference file recommends arrow callouts for standalone takeaways, use them. The universal rules exist to prevent generic AI templates, not to flatten every post into the same flowing prose style.

---

### STEP 4: Generate the Post

Using the voice profile + post structure + client context:

1. **Write the hook** following the patterns from the reference file. The hook (first line, before the first line break) must be ≤140 characters. Count it. If over, cut -- this is the only text visible before "See more" in the LinkedIn feed.
2. **Structure the content** using the exact format from the reference file
3. **Apply the person's voice** throughout (not just generic)
4. **Add credibility markers** appropriate for that person
5. **Include a strong CTA** matching the post type

**Critical Requirements:**

DO:
- Sound like the specific person (not cookie-cutter)
- Follow the post structure (but adapt formatting to avoid AI tells)
- Include specific details (tools, numbers, examples)
- Make it immediately valuable
- Keep it scannable (line breaks every 2-3 lines)
- Apply F-pattern: structure each new line so the first word/phrase carries the key message (not filler openers like "And", "So", "But", "Also")
- End with honest CTA (or no CTA if not warranted)
- Include 2-3 hedge words ("actually", "pretty", "sort of")
- Add 1-2 personal asides or personality breaks
- Name specific people (not just "my team" or "a mentor")
- Use varied paragraph structures (not rigid templates)

DON'T:
- Use ANY markdown formatting (bold, italic, headers, etc.) - LinkedIn is plain text only. No **bold**, no *italic*, no ## headers. Write section labels as plain text with a colon: "What's working:" not "**What's working:**"
- Make it all about the company (provide value first)
- Use the same voice for everyone
- Be vague or generic
- Skip credibility markers
- Default to numbered emoji lists (1️⃣, 2️⃣, →) for every post - check voice profile first
- Use m-dashes (—) anywhere - they're an AI tell
- End with engagement-bait CTAs ("What do you think?")
- Remove all hedges and fillers (makes it sound robotic)
- Write quotable platitudes instead of honest observations

---

### STEP 5: Output Format

Present the post in this format:

```
=== LINKEDIN POST ===

[Person Name] | [Post Type] | [Funnel Stage]
Character count: [X] / 3,000 (target: 1,200-1,800)

---

[THE ACTUAL POST CONTENT - plain text only, ready to paste into LinkedIn]

---

=== META NOTES ===

Hook type: [Which hook pattern from reference file]
Credibility elements: [What makes this credible]
Voice adaptation: [How this sounds like the specific person]
Anti-AI techniques used: [Which humanizing techniques applied]
CTA type: [Which CTA pattern used]

=== HUMANIZING CHECKLIST ===

- [ ] Hook is ≤140 characters (count it)
- [ ] F-pattern applied (no filler openers like "And", "So", "But" starting lines)
- [ ] No numbered emoji lists UNLESS person's voice profile explicitly uses them
- [ ] At least 2-3 hedge words ("actually", "pretty", "sort of", etc.)
- [ ] At least 1 personal aside or personality break
- [ ] Named people (not just "my team" or "a client")
- [ ] CTA is honest invitation or absent (not engagement bait)
- [ ] No m-dashes (—) anywhere
- [ ] Honest observations over quotable platitudes
- [ ] Structure varies (not rigidly templated)
- [ ] No markdown formatting (plain text only)
- [ ] Character count within target range
```

---

## Making Posts Sound Human (Not AI-Generated)

### 1. Ditch Formulaic Structure
- Don't default to emoji bullet lists (1️⃣, 2️⃣, 3️⃣) as a template for every post. Use them when the person's voice profile calls for it or when the post type benefits from numbered steps.
- Don't use arrow callouts (→) robotically on every point. Use them sparingly for emphasis.
- Avoid "Lesson #1:" / "Takeaway #2:" headers (always read as templated)
- Use standalone statement lines as natural transitions
- Vary paragraph structures
- Let points flow naturally without rigid templates
- Preserve scannability -- line breaks, white space, and structural markers are GOOD when used authentically

### 2. Keep Hedges and Filler Words
USE these conversational softeners (2-3 per post):
- "sort of" / "kind of"
- "actually" / "really"
- "pretty" / "fairly"
- "though" / "but"
- "honestly" / "to be honest"
- "completely"

### 3. Add Personal Asides
Include 1-2 per post:
- Parenthetical personality breaks
- Callback humor
- Self-aware commentary that breaks the fourth wall
- Unexpected observations that don't advance the "lesson"

### 4. Name More People
- Add 3-5 named people in story posts
- Include their role/context ("Sarah Chen led that pivot" not just "my team")
- Mention mentors, colleagues, and specific relationships

### 5. Kill Engagement-Bait CTAs
- No: "What do you think?" / "Anyone else relate?" / "Drop a 🔥 if you agree"
- Yes: Specific invitations, real offers, or no CTA at all

### 6. Be Honest, Not Inspirational
- No quotable platitudes: "It's the people" / "controlling my own destiny"
- Yes: Real observations: "It's actually pretty fun right now"
- Say the true thing, even if it's less tweetable

### 7. Never Use M-Dashes
- No: "The problem -- and this is important -- is that..."
- Yes: "The problem is..." (just say it directly)
- Use commas, periods, or parentheses instead

### 8. F-Pattern Readability
- The first word or phrase of each new line should carry the key message
- Never open a line with a filler: "And", "So", "But", "Also", "Then"
- Structure sentences so reading only the left edge still tells the story

---

## Quality Checklist

Before presenting the post, verify:

- [ ] NO markdown formatting anywhere - LinkedIn is plain text only
- [ ] Sounds like the SPECIFIC person (not generic)
- [ ] Follows post structure from reference file
- [ ] Includes 2-3 credibility markers
- [ ] Hook is ≤140 characters
- [ ] Hook stops the scroll
- [ ] Value delivered (not just promotion)
- [ ] Clear, specific CTA
- [ ] Scannable structure
- [ ] Under 3,000 characters (LinkedIn limit)
- [ ] No m-dashes

---

## Standard Draft File Structure

When generating a draft file (saved to `active/drafts/[month]-launch/`), use this structure:

```
# [Person Name] - [Month] [Day] LinkedIn Post

## Metadata
- Publish date: [Month Day, Year]
- Author: [Full Name]
- Funnel stage: [TOF/MOF/BOF]
- Post type: [workflow/hot-take/story/etc.]
- Format: Single image with text overlay
- Status: Draft - Ready for Review

---

## Post Copy

[Plain text post content, ready to paste into LinkedIn]

---

## Meta Notes
- Hook type: [pattern used]
- Credibility elements: [what makes this credible]
- Voice adaptation: [how this sounds like the person]
- Anti-AI techniques: [which humanizing techniques applied]
- CTA type: [pattern used]
- Character count: [X] / 3,000

---

## Design Brief

Visual concept: [1-2 sentence description]
Layout: [description of image layout]
Color palette: [brand colors or specified palette]
Key text on image: [what text appears on the graphic]
Zoom bait elements: [what makes someone stop scrolling]

Production checklist:
- [ ] Image dimensions: 1080x1350 (4:5 portrait)
- [ ] Logo placement: bottom-right corner
- [ ] Brand colors applied
- [ ] Text readable on mobile
- [ ] No copyrighted images

---

## Humanizing Checklist
- [ ] Hook is ≤140 characters (count it)
- [ ] F-pattern applied (no filler openers starting lines)
- [ ] No numbered emoji lists UNLESS voice profile uses them
- [ ] 2-3 hedge words present
- [ ] 1+ personal aside
- [ ] Named people (not generic references)
- [ ] Honest CTA or no CTA
- [ ] No m-dashes
- [ ] No markdown formatting
- [ ] Character count in target range (1,200-1,800)

---

## Approval
- [ ] Author reviewed
- [ ] Copy approved
- [ ] Design brief sent to designer
- [ ] Final graphic approved
- [ ] Scheduled for publish
```

---

## Post-Publication Feedback Loop

When a team member edits a draft before publishing:

1. **Compare original vs. edited version** - Identify every change they made
2. **Categorize the edits** - Structural, tonal, trimming, or adding
3. **Extract patterns** - Look for repeated editing behaviors
4. **Update their voice profile** - Add new patterns to `people/team-profiles/[slug]-voice-profile.md`
5. **Apply going forward** - Incorporate patterns into future drafts

This feedback loop is how the system gets smarter over time.

---

### Notion Sync Rule

When editing a draft that has already been pushed to Notion, always update the Notion version as well. Load Notion IDs from `active/intel/client-config.json` under the `notion` key. Use `notion-search` to find the post by title, then `notion-update-page` to update the Post Copy. Local draft file and Notion must always stay in sync.

---

## Post Type → Funnel Stage Defaults

If `funnel` parameter not specified, use these defaults:

- **workflow** → MOF
- **cheat-sheet** → TOF
- **playbook** → MOF
- **story** → MOF
- **hot-take** → TOF
- **case-study** → BOF
- **lead-magnet** → BOF

---

## Remember

**You are ghostwriting FOR the person, not AS Claude.**

The post should sound like it came from their brain, their experience, their voice. Use the reference files for structure, but adapt voice for the individual.

**Quality over quantity. One great post > five mediocre ones.**
