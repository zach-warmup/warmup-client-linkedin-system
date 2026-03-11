# LinkedIn Content Engine

Turn your team's expertise into a qualified pipeline. Every post is written in their authentic voice, grounded in what's actually moving in your market right now, and built to generate intent signals that feed your outbound system.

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

A complete LinkedIn revenue engine. Here's the loop:

**Monday morning** -- the system auto-runs competitive intelligence on 10-20 top voices in your space and delivers a briefing to Slack. You know what's getting traction, what gaps exist, and exactly which angles are worth pursuing.

**Bi-weekly call** -- you open the call with 5 ready-to-go ideas per person, backed by market context. 15 minutes to pick the best ones and extract the real methodology behind each. Recorded, transcribed, done.

**Post drafts** -- one command turns those transcripts into fully-written LinkedIn posts in each person's authentic voice. Ideation bank → idea selection → calendar → all drafts → Notion sync. One human checkpoint. Everything else is automatic.

**Posts go live** -- team members publish. Every post is engineered to generate intent signals: saves, DMs, profile views, connection requests from the right people.

**Pipeline** -- those signals feed your outbound system (Trigify → Clay → HubSpot → Instantly/HeyReach). Qualified prospects, contextual reach-outs, meetings booked.

The intel is the fuel. The post is the product. The pipeline is the outcome.

---

## What it does each week

The automated intelligence layer runs every Monday and feeds everything downstream:

1. **Monitors** 10-20 LinkedIn creators in your space (competitors, industry voices, adjacent experts)
2. **Identifies** which topics are getting traction -- what's resonating, what's being ignored, where the gaps are
3. **Surfaces** 3-5 content ideas per team member, grounded in your company's unique angle and differentiators
4. **Delivers** a Monday morning briefing to Slack with the top opportunities and a pre-built agenda for your bi-weekly call
5. **Appends** ideas automatically to each person's idea bank, building a growing library over time

Without this layer, calls start from zero. With it, you walk in knowing exactly what to talk about.

---

## What you get

**Before this system:**
Posts go out inconsistently, written from scratch each time, with no connection to what's actually moving in your market. Team members sound generic. No one knows if LinkedIn is doing anything. Outbound is cold.

**After:**
Your team members become recognized voices in your market. Prospects who've never been contacted reach out because they've seen the content. Your outbound team has warm context when they do reach out -- "I saw your post on X" -- instead of cold pitches into a void. Every month, the idea bank grows, the voice gets sharper, and the system runs faster. LinkedIn becomes a predictable source of qualified pipeline, not a guessing game.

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
