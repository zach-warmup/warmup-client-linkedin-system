---
name: content-ideation
description: "Mine interview transcripts to generate LinkedIn content ideas across all 12 post types from the ColdIQ funnel framework. Use when starting ideation for a new content cycle or expanding a person's topic library. Triggers on: content ideation, generate ideas, what should we post, topic ideas for X. Outputs a validated idea bank per person across all funnel stages."
---

# Content Ideation Skill

Mine interview transcripts to generate LinkedIn content ideas across all 12 post types from the ColdIQ funnel framework.

## Usage

```
/content-ideation mode=[all|person] person=[slug] count=[n]
```

**Parameters:**
- `mode`: `all` (scan all transcripts) or `person` (scan one person)
- `person`: Required if mode=person. Use the person's slug (e.g. "sarah-chen") matching their entry in `active/intel/client-config.json`
- `count`: Total ideas to generate per person (default: 12, one per post type)

**Examples:**
```
/content-ideation mode=all count=12
/content-ideation mode=person person=sarah-chen count=24
/content-ideation mode=person person=john-doe
```

---

## Instructions

You are mining interview transcripts to generate content ideas across all 12 post types from the ColdIQ LinkedIn funnel.

### STEP 1: Load Client Config and ColdIQ Framework

**Load client config:**
Read `active/intel/client-config.json`. Extract:
- `client_name` -- for context
- `niche_context` and `differentiators` -- the lens for evaluating ideas
- `team_members` -- array of `{ name, slug, role, positioning }` objects

**The 12 Post Types:**

| # | Post Type | Funnel | Formula |
|---|-----------|--------|---------|
| 1 | `hot-take` | TOF | Common belief → Your opposing POV |
| 2 | `trend-signal` | TOF | Trend happening → What buyers should know → What to do |
| 3 | `pain-point` | TOF | Specific pain → Hidden cause → Better angle |
| 4 | `benchmark` | TOF | Data-driven comparison (old vs new, tool vs tool) |
| 5 | `playbook` | MOF | Outcome → Clear steps → What it unlocks |
| 6 | `experiment` | MOF | What you tested → How you ran it → Insight gained |
| 7 | `workflow` | MOF | Business problem → Overview of process → Why it works |
| 8 | `metrics` | MOF | Metric trend → What changed → Principle behind the change |
| 9 | `story` | MOF | Where they were → What changed → Tangible result |
| 10 | `case-study` | BOF | Before → What we did → After (result) → CTA |
| 11 | `lead-magnet` | BOF | Important problem → Name of resource → How to get it |
| 12 | `offer` | BOF | Who it's for → Main outcome you deliver → Next step |

---

### STEP 2: Load Interview Transcript(s)

Based on the `mode` parameter:

**If mode=all**, read ALL transcripts for all team members:
- For each person in `config.team_members`, look in `people/interviews/[Name-Lastname]/` for any `.md` files

**If mode=person**, read only that person's transcript(s):
- Find the person's name from `config.team_members` where slug matches the `person` parameter
- Look in `people/interviews/[Name-Lastname]/` for their transcript files

If no transcript exists for a person, still generate ideas for them using their role and positioning from config. Mark these as `Needs Info` status with specific questions to fill the gaps. A partially-known idea beats no idea -- surface opportunities even without transcript data.

---

### STEP 3: Load Voice Profile for Context

For each person being analyzed, read their voice profile:
- `people/team-profiles/[slug]-voice-profile.md`

The voice profile provides positioning context for evaluating which ideas are a natural fit vs. a stretch.

---

### STEP 4: Mine Transcript for Each Post Type

For each of the 12 post types, scan the transcript looking for content that fits that format. If the transcript is sparse or missing, use the person's role and positioning to generate a `Needs Info` idea -- a concrete working title with 3 questions to fill the gap. Never leave a post type blank when it would be a strong fit for this person's role.

---

#### TOF POST TYPES (40% of content)

**1. HOT-TAKE Ideas**
*Formula: Common belief → Your opposing POV*

Look for:
- Frustrations with industry norms
- "Everyone does X but I think..."
- Contrarian opinions backed by experience
- Things they've seen fail that others still do

Transcript signals:
- "I hate when...", "Most people think...", "That's not how it works..."
- Frustration with old methods, bad advice, or common mistakes

**2. TREND-SIGNAL Ideas**
*Formula: Trend happening → What buyers should know → What to do*

Look for:
- Observations about what's changing in their industry
- New tools or approaches they're seeing work
- Shifts in buyer behavior or market dynamics
- Early signals they're noticing before others

Transcript signals:
- "I'm seeing more...", "Things are changing...", "The new way is..."

**3. PAIN-POINT Ideas**
*Formula: Specific pain → Hidden cause → Better angle*

Look for:
- Problems they solve for clients daily
- Frustrations they hear repeatedly
- Root causes they've identified behind common struggles

Transcript signals:
- "The problem is...", "What people don't realize...", "The real reason is..."

**4. BENCHMARK Ideas**
*Formula: Data-driven comparison*

Look for:
- Before/after comparisons with real numbers
- Tool vs. tool comparisons from experience
- Old approach vs. new approach with data
- Industry benchmarks vs. what they achieve

Transcript signals:
- "We went from X to Y...", "Compared to...", "The difference was..."

---

#### MOF POST TYPES (30% of content)

**5. PLAYBOOK Ideas**
*Formula: Outcome → Clear steps → What it unlocks*

Look for:
- Strategic frameworks they follow
- Multi-step processes for achieving outcomes
- Repeatable systems they've built

Transcript signals:
- "The way I approach it...", "Our framework is...", "The system works like..."

**6. EXPERIMENT Ideas**
*Formula: What you tested → How you ran it → Insight gained*

Look for:
- Tests they've run (A/B tests, new approaches)
- Things they tried that surprised them
- Lessons from failed experiments

Transcript signals:
- "We tested...", "I tried...", "What surprised me was..."

**7. WORKFLOW Ideas**
*Formula: Business problem → Overview of process → Why it works*

Look for:
- Specific tool setups and automation sequences
- Day-to-day operational processes
- Technical implementations with step-by-step details

Transcript signals:
- "Here's how we set it up...", "The workflow goes...", "First we do X, then Y..."

**8. METRICS Ideas**
*Formula: Metric trend → What changed → Principle behind the change*

Look for:
- Specific KPIs they track
- Results from campaigns with real numbers
- Performance improvements with context

Transcript signals:
- Numbers, percentages, "went from X to Y"

**9. STORY Ideas**
*Formula: Where they were → What changed → Tangible result*

Look for:
- Career transformation moments
- Personal struggles and breakthroughs
- Client journey stories
- "Aha moment" experiences

Transcript signals:
- "I used to...", "Then I realized...", "That's when everything changed..."

---

#### BOF POST TYPES (30% of content)

**10. CASE-STUDY Ideas**
*Formula: Before → What we did → After (result) → CTA*

Look for:
- Specific client wins with measurable results
- Transformation stories with proof
- Before/after scenarios with numbers

Transcript signals:
- "For [client]...", "We helped them go from...", "The result was..."

**11. LEAD-MAGNET Ideas**
*Formula: Important problem → Name of resource → How to get it*

Look for:
- Templates, playbooks, or resources they've created
- Frameworks that could be packaged as downloads
- Checklists or guides they use internally

Transcript signals:
- "I created this...", "We have a template for...", "I can share..."

**12. OFFER Ideas**
*Formula: Who it's for → Main outcome you deliver → Next step*

Look for:
- Clear articulation of who they help
- Specific outcomes they deliver
- Unique value prop or differentiator

Transcript signals:
- "We help [type of company]...", "What we do is...", "Our specialty is..."

---

### STEP 5: Generate Ideas by Post Type

For each person, organize ideas by post type:

```
===============================================
CONTENT IDEAS: [Person Name]
Generated: [Date]
Source: [Transcript filename(s)]
Total Ideas: [n]
===============================================

## TOF IDEAS (Top of Funnel - Awareness)

### Hot-Take Ideas

**Idea 1: [Working Title]**
| Field | Value |
|-------|-------|
| Post Type | hot-take |
| Funnel Stage | TOF |
| Status | Available |
| Source | "[Quote or paraphrase from transcript]" |
| Hook Angle | [The contrarian angle] |
| Key Points | • Point 1 • Point 2 • Point 3 |
| Credibility | [Why they can speak to this] |

**Ready Command:**
/linkedin-ghostwriting person=[slug] type=hot-take topic="[topic]" funnel=tof

---

**Idea 2: [Working Title -- Needs Info]**
| Field | Value |
|-------|-------|
| Post Type | hot-take |
| Funnel Stage | TOF |
| Status | Needs Info |
| Source | Strong fit based on positioning -- need transcript data |
| Hook Angle | [What the post would be about based on their role] |

**Questions to ask in next call:**
1. [Specific question to unlock this idea]
2. [Follow-up for proof/data]
3. [Question for their unique angle]

**Ready Command (after collecting info):**
/linkedin-ghostwriting person=[slug] type=hot-take topic="[topic]" funnel=tof

---

[Repeat for each post type]

---

## SUMMARY

| Post Type | Ideas Generated | Status | Strength |
|-----------|-----------------|--------|----------|
| hot-take | 2 | 1 Available, 1 Needs Info | Strong - has contrarian opinions |
| trend-signal | 1 | Needs Info | Medium - needs trend observations |
| ...etc |

**Recommended Follow-Up Questions:**
- [Questions to ask in next interview to fill gaps]
```

---

### STEP 6: Infer Content Type Strengths from Voice Profile

Rather than using a fixed strengths table, read the voice profile to infer which post types are a natural fit:

- If the voice profile describes someone who "challenges industry assumptions" → strong for hot-take
- If it describes someone who "breaks down systems and processes step by step" → strong for workflow, playbook
- If it describes someone who "shares personal journey and transformation" → strong for story
- If it describes someone who "cites specific results and data" → strong for metrics, case-study

Use this inference to:
1. Prioritize generating more ideas for their natural strengths
2. Flag which post types may need more interview content to develop well
3. Include in the summary table with strength ratings (Strong/Medium/Weak/Gap)

---

## Quality Checklist

Before presenting ideas, verify:

- [ ] All 12 post types are addressed (even if some have no ideas)
- [ ] Each idea is based on REAL transcript content (not fabricated)
- [ ] Ideas include source quotes/paraphrases for verification
- [ ] Hook angles are specific and compelling (not generic)
- [ ] Credibility markers are included
- [ ] Ready commands are correctly formatted with the person's slug
- [ ] Gaps are identified with follow-up questions

---

## Handling Gaps

If a transcript doesn't have content for a post type that would be a strong fit for this person's role:

1. **Generate a `Needs Info` idea anyway** -- don't leave strong post types blank
2. **Write a concrete working title** based on their positioning, even without transcript data
3. **Include 3 specific questions** to ask in the bi-weekly call to fill the gap
4. **Note the gap in the summary table** with "Needs Info" status

**Philosophy:** A partially-known idea with questions beats no idea. The orchestrator will skip `Needs Info` ideas when drafting -- they're waiting, not wasted.

Example gap handling:
```
### Experiment Ideas

**Idea 1: [What We Tested When We Switched From X to Y -- Needs Info]**
| Field | Value |
|-------|-------|
| Post Type | experiment |
| Funnel Stage | MOF |
| Status | Needs Info |
| Source | Strong fit based on positioning -- need transcript data |
| Hook Angle | What you tested, what surprised you, what changed as a result |

**Questions to ask in next call:**
1. "Have you run any A/B tests or experiments recently in [their area]?"
2. "What's something you tried that didn't work the way you expected?"
3. "Give me a specific example -- what changed when you ran the experiment?"

**Ready Command (after collecting info):**
/linkedin-ghostwriting person=[slug] type=experiment topic="[topic]" funnel=mof
```

---

## Distribution Guidance

**If count=12 (default):** Aim for 1 idea per post type -- but aim to generate 15-18 total, with extras flagged as `Needs Info`. More ideas with questions beats fewer complete ideas.
- 4 TOF ideas (1 each: hot-take, trend-signal, pain-point, benchmark)
- 5 MOF ideas (1 each: playbook, experiment, workflow, metrics, story)
- 3 BOF ideas (1 each: case-study, lead-magnet, offer)

**If count=24:** Aim for 2 ideas per post type

**If count=6:** Prioritize their strongest post types based on voice profile inference

**Key principle:** Don't hold back ideas because the transcript is sparse. Generate the idea with what you know, flag gaps with `Needs Info` status, and include specific questions. A partially-known idea is better than a blank post type. The person running the bi-weekly call will collect the missing context.

---

## Integration with Content Calendar

After running ideation, the output feeds into `/content-calendar`:

```
/content-ideation mode=all count=12
    (generates ideas per person based on their transcripts)

/content-calendar month=apr topic_bank="[path to ideation output]"
    (pulls from ideation to fill calendar slots)
```
