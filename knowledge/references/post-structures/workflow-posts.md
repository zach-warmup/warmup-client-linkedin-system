# Workflow Posts - Reference Guide

> All example posts use plain text formatting. LinkedIn does not support markdown.

## Definition
Workflow posts break down a complex process into clear, numbered steps that readers can follow and implement. They show the "how" with specific tools, tactics, and sequence. Unlike playbooks (which cover strategic phases), workflows are tactical step-by-step processes.

## When to Use
- You want to share a repeatable process that others can copy
- You have 5-9 specific steps in a sequence
- You can name specific tools/platforms at each step
- You're solving a concrete problem with a clear outcome

## Funnel Mapping
**Primary:** MOF (Middle of Funnel) - Builds trust by showing tactical expertise
**Secondary:** BOF (Bottom of Funnel) - When showcasing client results or proprietary systems

## Post Structure Pattern

```
[HOOK - Big result or bold claim]

[CONTEXT - Why this matters / The problem it solves]

Here's how it works:

Step 1: [Step 1 title]
[1-2 lines explanation]
Tools: [Specific tool names]

Step 2: [Step 2 title]
[1-2 lines explanation]
Tools: [Specific tool names]

[Continue through 5-9 steps]

[RESULT/OUTCOME - What this unlocks]

[CTA - Follow for more, link in comments, etc.]
```

---

## Winning Examples

### Example 1: bolt.new $40M ARR PLG Enrichment Workflow

**Hook:**
bolt.new went from 0-$40M ARR in 5 months.

Growth at that rate is almost unheard of.

I got the chance to deep dive into their GTM workflows with Nathan Merzvinskis, as they are running all their inbound enrichments through Freckle.io.

**Context/Problem:**
What I found interesting is that they have two distinct segments:
- B2C users building products/websites.
- B2B users building apps/prototypes for their business.

98% of their inbound sign-ups are personal e-mails.

But many of those are actually B2B users.

Potentially just making use of their free plan.

Or circumventing procurement to just start building.

Meaning...

A huge driver of their enterprise motion, is actually doing reverse lookups of personal emails to find the business users behind them.

And of course enriching + scoring work email sign-ups.

**Workflow:**
Here's how it works:

1. Snowflake sign-up data → Freckle.io table

2. Check if email is educational / personal / work with formulas

3. Reverse lookup to find LI profile

Tools: ContactOut, The Swarm 🔆, Reverse Contact

4. Enrich company info (e.g. domain, headcount, industry)

Tools: Freckle.io, Apollo

5. Enrich contact (e.g. job title, location)

Tools: Freckle.io, LinkedIn

6. AI lead scoring

Tools: Anthropic, OpenAI

7. Push Tier 1 & 2 enrichment data back to HubSpot

8. Route to sales reps with AI account research

9. Nurture → demos

**Outcome:**
PLG with the right product is just a different ball game.

**Analysis:**
- 9 steps (right in the sweet spot)
- Each step has specific tools named
- Addresses a concrete PLG → enterprise problem
- Uses a big brand name (bolt.new) for credibility
- Includes collaboration mention (Nathan Merzvinskis)

---

### Example 2: 2025 Content Demand Gen System

**Hook:**
Most B2B companies still don't understand content.

The winners are turning it into a team sport.

**Context (Old vs New):**
OLD WAY
- "We're at this conference!"
- "Merry Christmas from Acme!"
- Boring post announcements on the company page.
- No system to turn engagement → demand.
- No founder-led content.

NEW WAY
- Employee-led content
- Many personal brands = company brand.
- Workflows, playbooks, cheat sheets, templates, stories.
- Systematic way to convert from socials.
- Everyone knows the founders + team.

**Workflow:**
2025 CONTENT DEMAND GEN

1. Capture: Unowned audience → owned audience you can nurture.

- Capture engagers via Trigify.io.
- Grab profile viewers via Teamfluence™.
- Post lead magnet to build newsletter via beehiiv.
- Export connections from LinkedIn.
- Deanonymize website visitors via Warmly,
- Make it easy for prospects to book directly via Cal.com, Inc.

2. Enrich and score: Find high-value opportunities.

- Route captured leads into Clay.
- Find emails with Findymail.
- Lookup contact in CRM (e.g. HubSpot).
- Qualify based on company + title in Clay.
- Enrich phone numbers for Tier 1s with BetterContact.

3. Outbound retargeting: Start conversions with best-fit prospects.

- Automated email campaigns via Instantly.ai.
- Automated DM campaigns via HeyReach.io.
- And cold calling using CRM tasks, slack notifications, and a dialer.

**Outcome:**
This is the exact system we use.

In 6 months, we booked 450+ meetings and scaled to $1.5M ARR.

And we help our client build the same.

LinkedIn content is the best inbound channel for B2B.

**Analysis:**
- 3 major phases with 5-6 sub-tactics each
- Old vs New contrast creates context
- Multiple tools per phase shows depth
- Concrete results (450+ meetings, $1.5M ARR)
- Ends with belief statement

---

### Example 3: HubSpot "Magic Buttons" Workflow

**Hook:**
I call these these the "magic buttons".

I barely see anyone using these HubSpot cards.

**Context:**
We're combining them with Clay to help our clients' sales teams launch complex enrichment workflows with buttons directly in HubSpot.

For this set-up, on the contact-level we built buttons for:
- Finding phone numbers with BetterContact
- Enriching contacts using LinkedIn data
- Finding emails with Findymail

And these are all proper enrichment workflows.

The data funnels through Clay to layer in extra steps for better outputs (e.g. find missing LinkedIn URLs when finding phone numbers or confirming current work tenure when we enrich contacts).

On the company-level, we built buttons for:
- Qualifying companies
- Disqualifying companies
- Finding HQ phone numbers
- Finding additional stakeholders

**Workflow:**
If you want to set this up yourself:
1. Edit your contact/company view.
2. Add a card on the right-side.
3. Choose "Enroll in Workflow" from the card library.
4. Setup a workflow that sends data to Clay via webhook.
5. Send data back to HubSpot from your Clay workflow.

**Outcome:**
We're doing a bunch more exciting stuff with Clay<>HubSpot.

Will continue sharing the builds!

**Analysis:**
- Simple 5-step workflow (perfect for quick wins)
- Shows both the "what" and the "how to build it yourself"
- Specific HubSpot navigation instructions
- Promises future content (engagement driver)

---

## Pattern Analysis

### Hook Patterns (Most Effective)

1. **Big Brand + Big Number**
   - "bolt.new went from 0-$40M ARR in 5 months"
   - "I helped ColdIQ go from $2M to $6M in 10 months"

2. **Contrarian Observation**
   - "Most B2B companies still don't understand content"
   - "I barely see anyone using these HubSpot cards"

3. **Specific Result**
   - "We booked 450+ meetings in 6 months"
   - "In 6 months, we booked 373 meetings in 4 months"

4. **Trend Commentary**
   - "Signals are the most overhyped GTM trend in 2025. But I'm still a huge fan."

### Step Structure Patterns

**Format:**
- Use plain text numbers (1. 2. 3.) or "Step 1:" labels
- Each step = 1-3 lines max
- Tool mentions in nearly every step
- Use → arrows sparingly to show flow (e.g., "Data → Platform")

**Optimal Length:**
- 5-7 steps: Easy to implement, high save rate
- 8-9 steps: Comprehensive, shows depth
- 3-4 phases with sub-bullets: Strategic overview

### CTA Patterns

1. **Follow for more**: "Follow for more GTM tips" (simple, common)
2. **Link in comments**: "Link is in the comments 👇" (drives engagement)
3. **Stay tuned**: "Stay tuned for a massive resource we're releasing next week 👀"
4. **Continue sharing**: "Will continue sharing the builds!"

### Credibility Boosters

1. **Client/Brand Name Drop**
   - "I got the chance to deep dive into their GTM workflows with Nathan Merzvinskis"
   - "We set up this for [Company Name]"

2. **Specific Results**
   - "450+ meetings"
   - "$1.5M ARR"
   - "373 meetings in 4 months"

3. **Personal Proof**
   - "This is the exact system we use"
   - "From testing 100s of tools, these ones made the cut"

---

## Do's and Don'ts

### ✅ DO:

- **Name specific tools** - Generic "use an email finder" is weak. "Find emails with Findymail" is strong.
- **Show the sequence** - Steps should build on each other logically
- **Include tool context** - Brief reason why that tool (e.g., "Findymail for higher deliverability")
- **Add results** - Concrete outcomes make it credible
- **Use plain text numbering** - "1." or "Step 1:" keeps it clean and human
- **Keep steps concise** - 1-3 lines per step max

### ❌ DON'T:

- **Go beyond 9 steps** - Anything longer becomes a playbook/guide
- **Skip tool names** - Readers want to know what to use
- **Make it theoretical** - Workflows must be actionable
- **Bury the result** - Lead with or end with concrete outcomes
- **Mix strategic + tactical** - Keep it tactical (save strategy for playbooks)

---

## WarmUp-Specific Framework

### Topics to Cover:
- Email deliverability workflows
- Domain warming sequences
- Cold email orchestration processes
- Inbox setup and configuration
- Technical DNS/SPF/DKIM setup
- Warm-up scheduling systems
- Integration workflows (CRM → WarmUp → Sequencer)

### WarmUp Workflow Template:

```
[HOOK - Problem with cold email or deliverability stat]

[CONTEXT - Why email infrastructure matters]

Here's how to [achieve specific outcome]:

1. [Step 1]
Tool/Platform: WarmUp.ai (or integration partner)

2. [Step 2]
Tool/Platform: [Named tool]

[Continue 5-7 steps]

[RESULT - What this unlocks for deliverability/meetings/replies]

This is how we help our clients book [X] meetings with [Y]% reply rates.

Follow for more email deliverability tactics.
```

### Voice Adaptation:
- **Mike (CEO)**: Strategic workflows with business outcomes
- **Paula (CRO)**: Sales-focused workflows with pipeline impact
- **Mery (Head of Ops)**: Technical setup workflows with step-by-step precision
- **Deisy (Support Lead)**: Troubleshooting workflows with clear diagnosis
- **Zach (CMO)**: Content + outbound integration workflows
- **Josh (CTO)**: Technical infrastructure workflows with dev details

---

## Quick Reference Checklist

Before publishing a workflow post, ensure:

- [ ] 5-9 numbered steps (or 3-4 phases with sub-bullets)
- [ ] Specific tools named (not generic categories)
- [ ] Clear outcome or result stated
- [ ] Hook creates curiosity or shows big result
- [ ] Each step is 1-3 lines max
- [ ] Plain text numbering used (no emoji number lists)
- [ ] CTA at the end
- [ ] Personal/client proof included
- [ ] Steps flow logically in sequence
- [ ] No jargon without context
