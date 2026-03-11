# Content Intelligence System

Automated competitive intelligence + LinkedIn content production, running on autopilot.

---

## API Keys Required

You need 3 keys. Get these before setup.

| Key | Where to get it | Required? |
|-----|----------------|-----------|
| `ANTHROPIC_API_KEY` | [console.anthropic.com](https://console.anthropic.com) | Yes -- powers all content analysis and post drafting |
| `APIFY_API_TOKEN` | [apify.com](https://apify.com) (free tier works) | Yes -- scrapes LinkedIn posts from monitored creators |
| `SLACK_WEBHOOK_URL` | Slack app settings > Incoming Webhooks | Optional -- Monday morning briefing notifications |

Add all three as GitHub secrets in your repo (Settings > Secrets and Variables > Actions) before running the workflow.

---

## What this is

Every Monday morning, your team opens Slack and finds a briefing:

- What the top voices in your industry posted this week
- Which topics are getting traction
- 3-5 specific content ideas tailored to each person on your team, tied to what's actually happening in your market right now

Instead of staring at a blank screen wondering what to post, you have your week's best opportunities surfaced and ready before the workday starts.

Then, when it's time to write, one command runs the full production cycle: ideation bank → idea selection → calendar → all post drafts → Notion sync. One human checkpoint (you pick which ideas to run). Everything else is automatic.

---

## What it does each week

1. **Monitors** 10-20 LinkedIn creators in your space (competitors, industry voices, adjacent experts)
2. **Identifies** which topics are getting traction this week -- what's resonating, what's being ignored
3. **Surfaces** 3-5 content ideas per team member, grounded in your company's unique angle and differentiators
4. **Delivers** a Monday morning briefing to Slack with the top opportunities
5. **Appends** ideas automatically to each person's idea bank, building a growing library over time

---

## What you get

**Before this system:**
You show up to the weekly content call with nothing, try to come up with ideas on the spot, end up recycling the same 3 topics, and posts go out that feel disconnected from what's actually happening in your market.

**After:**
You come to the call with a curated briefing in hand. You know what your competitors posted. You know what's trending. You have 5 specific angles for your next post, each one tied to a gap in what's already been covered. The call is 15 minutes instead of an hour.

---

## The content cycle

One command kicks off the full monthly cycle:

```
/linkedin-orchestrate month=apr posts_per_person=2
```

**Phase 1 -- Ideation** (automatic)
Scans interview transcripts to generate LinkedIn post ideas across 12 post types: hot-takes, workflows, playbooks, stories, case studies, lead magnets, and more.

**Selection gate** (human in the loop)
You review the best ideas across the team and pick which ones to run this month. One response. Takes 5 minutes.

**Phase 2 -- Calendar** (automatic)
Schedules approved ideas across the month, balanced across top-of-funnel, middle-of-funnel, and bottom-of-funnel. Respects each person's posting day and spacing rules.

**Phase 3 -- Drafting** (automatic)
Writes every post in each person's authentic voice, loaded from their interview transcript and voice profile. Applies 15+ anti-AI humanizing techniques so posts don't read like ChatGPT wrote them.

**Phase 4 -- Notion sync** (automatic)
Pushes every draft to your Notion content calendar, organized by author, date, funnel stage, and post type.

---

## The content system

Posts follow the **ColdIQ funnel framework** -- a proven content distribution formula:

- **40% Top of Funnel** -- Build audience. Hot-takes, trend signals, pain-point posts.
- **30% Middle of Funnel** -- Build trust. Workflows, playbooks, case studies, experiments.
- **30% Bottom of Funnel** -- Convert. Lead magnets, offers, direct case studies with CTAs.

Every post includes a design brief for your graphic designer or AI image tool. No more briefs written from scratch.

---

## Voice quality

Posts don't sound like AI because they're built from real interview transcripts.

Before the first content cycle, each team member does a 30-minute voice extraction interview. The system mines that transcript for:
- Actual phrases they use (not corporate speak)
- Real stories from their experience (not generic examples)
- Contrarian takes backed by their specific expertise
- Proof points with real numbers

The result: posts that teammates recognize as sounding like themselves.

See `tools/INTERVIEW_GUIDE.md` for the full interview process.

---

## Get started

```bash
node tools/setup.mjs
```

The wizard takes about 5 minutes. It asks for:
- Company name and what you do
- Each team member who will post content
- LinkedIn creators to monitor

Then it generates all required files and tells you exactly what to do next.

**Full setup sequence:** `tools/create-client-repo.md`

---

## Requirements

- Node.js 18+
- GitHub account (for automated Monday intel runs)
- Apify API token (LinkedIn scraping -- free tier works)
- Anthropic API key (post analysis and drafting)
- Slack webhook URL (optional, for Monday briefings)

---

## File structure

```
├── active/
│   ├── intel/            Weekly briefs + client config + targets
│   ├── ideation/         Content idea banks per person
│   ├── drafts/           Drafted posts (organized by month)
│   └── calendars/        Monthly content calendars + CSVs
├── people/
│   ├── team-profiles/    Voice profiles per team member
│   └── interviews/       Interview transcripts
├── tools/
│   ├── setup.mjs         Run this first
│   ├── INTERVIEW_GUIDE.md  How to do voice extraction
│   ├── create-client-repo.md  Checklist for new client setup
│   └── weekly-intel/     Automated intel script
├── .github/workflows/    GitHub Actions (runs Monday morning)
└── .claude/skills/       Claude skills for content production
```

---

## The skills

| Skill | Command | What it does |
|-------|---------|-------------|
| Full cycle | `/linkedin-orchestrate month=X` | Runs the complete monthly content production cycle |
| One post | `/linkedin-ghostwriting person=X type=Y topic="Z"` | One-off post outside the full cycle |
| Ideation | `/content-ideation mode=person person=X` | Mines transcripts for content ideas |
| Calendar | `/content-calendar month=X` | Generates calendar without running full cycle |
| Intel | `/weekly-intel` | Manual competitive research run |

All skills load from `active/intel/client-config.json` -- no hardcoded names or company-specific data anywhere.

---

## Quality standard

Every post is checked against a humanizing checklist before it's presented:

- Hook is 140 characters or less (what's visible before "see more")
- F-pattern applied (key message at the start of each line, not filler words)
- 2-3 hedge words present ("actually," "pretty," "sort of") -- real humans hedge
- At least one personal aside or personality break
- Named people, not "my team" or "a client"
- No m-dashes (an AI tell that undermines authenticity)
- No engagement-bait CTAs ("What do you think?")
- Plain text only -- no markdown (LinkedIn doesn't render it)

One great post beats five mediocre ones.
