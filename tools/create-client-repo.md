# New Client Setup Checklist

Step-by-step for spinning up the content engine for a new paying client.

**Time to complete:** 2-3 hours (not counting interviews)
**Prerequisites:** GitHub account, Apify API token, Anthropic API key

---

## Step 1: Copy the template

```bash
# Option A: Copy the folder
cp -r client-template/ [client-name]-content-engine/
cd [client-name]-content-engine/

# Option B: If client-template is a GitHub template repo
# Go to the repo → "Use this template" → "Create a new repository"
```

---

## Step 2: Initialize git

```bash
git init
git add .
git commit -m "Initial setup from client-template"
```

---

## Step 3: Create a private GitHub repo

1. Go to github.com → New repository
2. Name it: `[client-name]-content-engine` (or something meaningful)
3. Set to **Private** (client data stays confidential)
4. Do NOT initialize with README (you already have files)

```bash
git remote add origin [repo URL from GitHub]
git push -u origin main
```

---

## Step 4: Run the setup wizard

```bash
node tools/setup.mjs
```

The wizard will ask you to provide:
- Company name, industry, what they do, differentiators
- Each team member: name, role, positioning, posting day/time
- LinkedIn creators to monitor (or skip and add manually later)
- Notion database IDs (optional, if they use Notion)

**Output:** Creates `active/intel/client-config.json`, `active/intel/targets.json`, per-person ideation stubs, voice profile stubs, and `CLAUDE.md`.

---

## Step 5: Add monitoring targets (if not done in wizard)

Edit `active/intel/targets.json`. Use `active/intel/targets.example.json` as the format guide.

**Tier 1:** 5-10 top creators in their space -- the ones they actually watch
**Tier 2:** 5-10 secondary monitors -- competitors, adjacent voices, up-and-comers

Aim for 10-20 total targets. More targets = richer intelligence.

---

## Step 6: Schedule team interviews

Book 30-minute calls with each team member who will post content.

See `tools/INTERVIEW_GUIDE.md` for full questions and instructions.

**After each interview:**
1. Download and clean up the transcript
2. Save to `people/interviews/[Name-Lastname]/[name]-deep-dive-transcript-1.md`
3. Run: `/content-ideation mode=person person=[slug] count=12`
4. Review the generated ideas and add notes

---

## Step 7: Add GitHub Actions secrets

Go to the GitHub repo → Settings → Secrets and variables → Actions → New repository secret

| Secret Name | Where to get it |
|-------------|----------------|
| `APIFY_API_TOKEN` | apify.com → Account → Settings → Integrations |
| `ANTHROPIC_API_KEY` | console.anthropic.com → API Keys |
| `SLACK_WEBHOOK_URL` | (Optional) Slack → Apps → Incoming Webhooks → Add to Slack |

---

## Step 8: Add Notion IDs to config (if using Notion)

1. Create a Notion database for the content calendar (or use an existing one)
2. Copy the database ID from the URL: `notion.so/[workspace]/[DATABASE_ID]?v=...`
3. Edit `active/intel/client-config.json`:
   ```json
   "notion": {
     "calendar_database_id": "[paste here]",
     "data_source_id": "[paste here]"
   }
   ```
4. The data source ID is different from the database ID -- use `notion-fetch` or check Notion API docs

---

## Step 9: Push config files to GitHub

```bash
git add active/intel/client-config.json active/intel/targets.json
git add people/team-profiles/ active/ideation/
git add CLAUDE.md
git commit -m "chore: initial client config and team setup"
git push
```

**Note:** Never commit `.env` files, API keys, or sensitive client information.

---

## Step 10: Verify the weekly intel workflow runs

1. Go to GitHub → Actions → "Weekly LinkedIn Intel"
2. Click "Run workflow" → Run workflow
3. Watch the logs. Should complete in 2-5 minutes.
4. Check `active/intel/` for the generated brief file
5. Check `active/ideation/` files -- should have new ideas appended

If it fails, check:
- Secrets are set correctly (Step 7)
- `active/intel/targets.json` has valid LinkedIn URLs
- `tools/weekly-intel/` has `package.json` and `run.mjs`

---

## Step 11: Run the first content cycle

Open Claude Code in the client's project folder and run:

```
/linkedin-orchestrate month=[current month] posts_per_person=2
```

The orchestrator will:
1. Check ideation files (prompt you to run interviews if empty)
2. Generate a selection menu of the best ideas
3. You select which ideas to schedule
4. Calendar is generated automatically
5. All posts are drafted automatically
6. Posts are synced to Notion

---

## Ongoing Maintenance

**Weekly (automated):**
- GitHub Actions runs every Monday at 5am UTC
- Brief is committed to `active/intel/[date]-weekly-brief.md`
- Top ideas appended to each team member's ideation file

**Monthly:**
- Run `/linkedin-orchestrate month=[next month] posts_per_person=2`
- Review and approve post drafts in Notion
- Send design briefs to designer
- Team members post manually on their scheduled days

**Quarterly:**
- Review targeting list -- add new voices, remove inactive ones
- Update voice profiles if team members' positioning has evolved
- Review funnel distribution -- are BOF posts generating leads?

---

## Offboarding (if needed)

1. Archive the GitHub repo (don't delete -- keep client history)
2. Remove the client's Slack webhook from GitHub secrets
3. Export Notion content calendar as CSV for client records
4. Store final voice profiles and transcripts in a shared drive for the client

---

## Troubleshooting

**"No posts found" in weekly brief**
- Check that LinkedIn URLs in `targets.json` are correct (no trailing slashes)
- Verify APIFY_API_TOKEN is valid (test it at apify.com → Console)
- Some creators post infrequently -- 0 posts in a week is normal for tier 2 targets

**"Could not find ideation file" in weekly intel**
- The ideation files are created by `setup.mjs` or manually
- Make sure `[slug]-content-ideation.md` exists in `active/ideation/`
- Slug format: lowercase, hyphens only (e.g. `sarah-chen-content-ideation.md`)

**"Post sounds generic"**
- Voice interview was skipped or too surface-level
- Re-run the interview with more specific questions (push for examples and numbers)
- Run `/content-ideation` again after adding transcript

**"/linkedin-orchestrate reads wrong Notion IDs"**
- Open `active/intel/client-config.json` and verify the IDs are correct
- The skill loads IDs from config -- no hardcoding in skill files
