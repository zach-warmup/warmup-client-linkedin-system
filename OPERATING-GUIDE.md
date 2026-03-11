# Operating Guide: LinkedIn Content Engine

**For:** Mike Hurley (and any future operator)
**What this is:** Everything you need to run this system for a client, start to finish.

This guide is structured linearly -- you can screen-share and walk through it with a new client or team member from top to bottom.

---

## 1. What This System Does

In plain terms: you set it up once per client, it gathers LinkedIn intelligence every Monday automatically, and you run a 30-minute call every 2 weeks per person to collect the methodology. Then one command drafts and schedules their posts.

**Your time per client per month: 2-3 hours.**

| What | Time |
|------|------|
| Bi-weekly call per poster (every 2 weeks) | 30 min x 2 = 60 min |
| Reading the Monday intel brief | 5 min |
| Running the monthly content command | 5 min |
| Reviewing and approving drafts | 5-10 min per post |
| Designer handoff | 15 min |
| **Total** | **~2-3 hours/month** |

**What's automated:**
- LinkedIn intelligence gathering every Monday
- Content ideas appended to each person's idea bank
- Pre-call agenda generated per person
- Post drafting after you run one command
- Notion sync of the content calendar

**What you do:**
- Voice extraction interview (once per person, at start)
- Bi-weekly 30-min strategy call per poster
- Idea selection gate (pick which ideas to develop)
- Approve final drafts
- Brief the designer

---

## 2. Before You Touch the System: What to Gather from the Client

Before setting up a new client, collect this information in a kickoff call or intake form.

**Company info:**
- [ ] Company name
- [ ] Industry / market
- [ ] What they do in 2-3 sentences (their niche context)
- [ ] 3-5 things that make them different from competitors
- [ ] 5-10 keywords/phrases that are core to their market

**Team members who will post:**
For each person:
- [ ] Full name
- [ ] Role/title
- [ ] Their positioning (what they stand for, what they're known for, what angle they own)
- [ ] LinkedIn profile URL
- [ ] Preferred posting day and time

**Monitoring targets:**
- [ ] 10-20 LinkedIn creators they watch or compete with
- [ ] Agencies, consultants, or thought leaders in their space

**Notion setup:**
- [ ] Notion workspace access granted
- [ ] Content calendar database ID (or let the system create one)

**Slack:**
- [ ] Slack workspace + channel for intel notifications (optional)
- [ ] Incoming webhook URL

---

## 3. One-Time Setup (Do This Once Per Client)

### Step 1: Copy the template

```bash
cp -r client-template/ [client-slug]/
cd [client-slug]/
```

Or push to a new GitHub repo -- see `tools/create-client-repo.md` for instructions.

### Step 2: Run the setup wizard

```bash
node tools/setup.mjs
```

The wizard walks through all required inputs and generates:
- `active/intel/client-config.json` -- client context, team members, Notion IDs
- `active/intel/targets.json` -- LinkedIn profiles to monitor
- Updated `CLAUDE.md` -- Claude's context file for this client

### Step 3: Add GitHub secrets

In the GitHub repo settings under Secrets and Variables > Actions, add:

| Secret Name | Value |
|-------------|-------|
| `APIFY_API_TOKEN` | From apify.com (scrapes LinkedIn posts) |
| `ANTHROPIC_API_KEY` | From console.anthropic.com (powers analysis) |
| `SLACK_WEBHOOK_URL` | From Slack app settings (optional -- for Monday notifications) |

### Step 4: Verify the workflow runs

Go to Actions tab in GitHub > weekly-intel workflow > Run workflow manually.

If it completes:
- `active/intel/[date]-weekly-brief.md` should exist
- Check Slack for the notification

If it fails: check the GitHub Actions logs. Most common issue is a missing or expired API key.

---

## 4. Interview Type 1: Voice Extraction (30 min, once per person)

**Purpose:** Capture each person's methodology, opinions, and natural language. Without this, posts sound generic. With it, every post sounds like they wrote it themselves.

**When to do it:** Before the first content cycle for each person who will be posting.

**Full question guide:** `tools/INTERVIEW_GUIDE.md`

**Quick version (the 3 most important questions):**
1. "Walk me through exactly how you do [their core thing]. Pretend I'm starting from scratch."
2. "What does everyone in your space say that you think is wrong?"
3. "Give me a specific client example -- situation, what you did, what happened."

**Setup:**
- Record the call (Loom, Otter.ai, any recorder works)
- You talk 20%, they talk 80%
- Transcribe after (paste into Otter.ai or Claude)

**After the interview:**
1. Save transcript: `people/interviews/[Name-Lastname]/[name]-transcript-1.md`
2. Run:
   ```
   /content-ideation mode=person person=[slug] count=12
   ```
3. Review the output -- it generates ideas across all 12 post types
4. The ideas land in their ideation file at `active/ideation/[slug]-content-ideation.md`

---

## 5. Interview Type 2: Bi-Weekly Strategy Call (30 min, every 2 weeks per poster)

**Purpose:** Collect the methodology/angle/story needed to write the next 2 posts. Also fills in "Needs Info" ideas that were flagged by the intel system.

**Cadence:** Every 2 weeks per person. Separate calls -- not a team call.

**Before the call:**
1. Open the latest intel brief: `active/intel/[latest]-weekly-brief.md`
2. Find the "Pre-Call Agenda for [Name]" section
3. Open their ideation file: `active/ideation/[slug]-content-ideation.md`
4. Note which ideas have `Status | Needs Info` -- these have specific questions attached

**The call (30 min):**
- **5 min:** Share what's trending in their space this week (use pre-call agenda)
- **10 min:** Walk through 2-3 "Needs Info" ideas, ask if they resonate, choose 1-2 to develop
- **15 min:** They teach you the methodology for those topics
  - "Walk me through exactly how you do this, step by step"
  - "Give me a specific example with real numbers"
  - "What do most people get wrong here?"

**After the call:**
1. Transcribe the recording
2. Save: `people/interviews/[Name-Lastname]/[name]-transcript-[N].md`
3. Run: `/content-ideation mode=person person=[slug] count=6`
4. Change the status of newly-filled ideas from `Needs Info` to `Available`

---

## 6. The Automated Weekly Rhythm

Every Monday, this happens automatically without you doing anything:

1. GitHub Actions fetches posts from all monitored LinkedIn creators
2. Claude analyzes what's trending in the client's space
3. Ideas are generated per team member (ready-to-draft + needs-info)
4. Brief is written to `active/intel/[date]-weekly-brief.md`
5. Ideas are appended to each person's ideation file
6. Slack notification sent (if configured)

**How to read the brief (the 3 parts that matter):**

The brief has one section per team member. For each person, look at:

1. **Pre-Call Agenda** -- 3 talking points for your next bi-weekly call with them. Opens the conversation naturally.
2. **Ready to Draft** -- ideas you can write now. If you want to move fast, run ghostwriting immediately from these.
3. **Needs More Info** -- strong opportunities where you need to ask specific questions. Save these for the bi-weekly call.

**You don't need to act on every brief.** Let the ideas accumulate. The bi-weekly call is when you work through them.

---

## 7. The Monthly Content Cycle (What Mike Actually Does)

This is the full pipeline: from idea to drafted posts to Notion calendar. One command.

### Step 1: Run the command (30 seconds)

```
/linkedin-orchestrate month=[apr] posts_per_person=[2] mode=fresh
```

This:
1. Reads each person's ideation file
2. Surfaces the best `Available` ideas
3. Shows you the candidates for approval

### Step 2: Select ideas (5 minutes, one message)

The orchestrator pauses and asks: "Here are the candidates. Which ones do you want?"

Reply with your selections. Example:
> "Go with Mike's workflow post and hot-take. Skip the benchmark for now. For Deisy, use the Clay automation one."

### Step 3: Everything after is automatic

- Content calendar generated and saved to `active/calendars/`
- All post drafts written to `active/drafts/[month]-launch/`
- Posts synced to Notion content calendar

### Step 4: Review and approve drafts (5-10 min per post)

Each draft includes:
- The full post copy
- A design brief for the graphic
- A brief rationale for the approach

Read it, note any changes, and tell Claude what to adjust. Most drafts need 1-2 small edits.

### Step 5: Brief the designer

Pull the design brief from each draft file and send to your designer. The brief includes:
- Visual concept
- Key text to include
- Format recommendation (carousel, single image, etc.)

---

## 8. How to Write a Single Post (Outside the Cycle)

When you want one post written outside the full cycle:

```
/linkedin-ghostwriting person=[slug] type=[post-type] topic="[topic]" funnel=[tof|mof|bof]
```

**Examples:**
```
/linkedin-ghostwriting person=sarah-chen type=workflow topic="How we built our Clay enrichment stack" funnel=mof
/linkedin-ghostwriting person=john-doe type=hot-take topic="Why most SDRs are optimizing the wrong metric" funnel=tof
/linkedin-ghostwriting person=sarah-chen type=case-study topic="How we booked 24 meetings in 6 weeks for a fintech client" funnel=bof
```

**Post types:** `hot-take`, `trend-signal`, `pain-point`, `benchmark`, `playbook`, `experiment`, `workflow`, `metrics`, `story`, `case-study`, `lead-magnet`, `offer`

**When to use this:** Quick turnaround on a specific topic, ad hoc content between cycles, or when a timely opportunity comes up.

---

## 9. What Mike Does vs. What's Automatic

| Task | Who | Frequency | Time |
|------|-----|-----------|------|
| LinkedIn intelligence gathering | Automatic (GitHub Actions) | Every Monday | 0 min |
| Ideas appended to ideation files | Automatic | Every Monday | 0 min |
| Slack notification with top ideas | Automatic | Every Monday | 0 min |
| Read the intel brief | Mike | Every Monday | 5 min |
| Voice extraction interview (per person) | Mike | Once at setup | 30 min |
| Bi-weekly strategy call (per poster) | Mike | Every 2 weeks | 30 min |
| Transcribe + save interview | Mike | After each call | 10 min |
| Run content-ideation after call | Mike | After each call | 1 min |
| Update Needs Info ideas to Available | Mike | After each call | 5 min |
| Run monthly orchestrator command | Mike | Monthly | 1 min |
| Select ideas at the gate | Mike | Monthly | 5 min |
| Review + approve drafts | Mike | Monthly | 5-10 min/post |
| Brief the designer | Mike | Monthly | 15 min |
| Send design to client for approval | Mike | Monthly | 5 min |

---

## 10. Troubleshooting

**"Posts sound generic / could have been written by anyone"**

The voice extraction interview wasn't done, or the transcript is too vague. Run Interview Type 1 and get specific methodology details, not concepts. Push for: named tools, real client examples, actual numbers.

**"No posts found in the weekly brief"**

The Apify scraper isn't running. Check:
1. `APIFY_API_TOKEN` secret is set and hasn't expired
2. LinkedIn profile URLs in `targets.json` are valid (full URL, not just username)
3. GitHub Actions workflow ran successfully (check Actions tab)

**"Needs Info ideas never get filled"**

The bi-weekly calls aren't happening on cadence, or they're happening but the questions aren't being asked. Check the "Needs Info" ideas in the ideation file -- each one has 3 specific questions attached. Bring those questions to the next call.

**"Orchestrator can't find ideation files / ideas aren't showing up"**

Slug mismatch. The slug in `client-config.json` must exactly match the filename prefix in `active/ideation/`. If a person's slug is `sarah-chen`, the file must be `active/ideation/sarah-chen-content-ideation.md`. Check for typos.

**"The monthly orchestrator can't find Available ideas"**

Either the ideation files don't have any `Status | Available` ideas yet (run `/content-ideation` or update Needs Info ideas after a call), or the ideation files don't exist yet (run the content-ideation skill after completing the voice extraction interview).

**"GitHub Actions workflow is failing"**

Check the Actions tab for the error message. Most common causes:
- Missing or expired API key secret
- Invalid LinkedIn URL in targets.json (Apify rejects malformed URLs)
- Anthropic API rate limit (rare, but retry after a few minutes)
