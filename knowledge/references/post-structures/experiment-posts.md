# Behind-the-Scenes Experiment Posts - Reference Guide

> All example posts use plain text formatting. LinkedIn does not support markdown.

## Definition
Experiment posts share what you tested, how you ran it, and the insights you gained. They pull back the curtain on your process, showing readers the real work behind results. These posts build trust because they demonstrate you're actively testing and learning, not just theorizing.

## When to Use
- You tested a new approach, tool, or workflow
- You discovered something unexpected through experimentation
- You want to share learnings before you have "final" results
- You're building in public and want to show process
- You have a unique methodology others can learn from

## Funnel Mapping
**Primary:** MOF (Middle of Funnel) - Builds trust through demonstrated expertise
**Secondary:** TOF (Top of Funnel) - When the experiment reveals surprising insights

## Post Structure Pattern

```
[HOOK - What you tested or built]

[CONTEXT - Why you ran this experiment]

[THE SETUP - How you structured it]

[THE PROCESS - Step-by-step of what you did]

[INSIGHT GAINED - What you learned]

[WHAT'S NEXT - Future experiments or applications]

[CTA - Offer to share or ask for input]
```

---

## Winning Examples

### Example 1: AI Content Workflow (Fivos Aresti)

**Hook:**
Every month, we publish 100+ content pieces for ourselves and our clients.

The most common question I get is:

"Do you use AI to create your content?"

Yes and no.

**Context:**
We combine AI workflows with humans in the loop.

Here's the breakdown:

**The Process:**
1. Content Ideation:

A human researches multiple sources to find content ideas:

- Favikon for LinkedIn top performing posts
- Sybill for questions & objections in sales calls
- beehiiv for newsletters in that niche
- Sandcastles AI for trending short form content

2. Content Drafting:

We don't write posts with AI, but we do use:

- Perplexity to find supporting research points
- MagicPost to optimize formatting
- Claude to fix grammar mistakes

3. Content Development:

There are 3 key teams involved:

- Content writers that manually write the posts
- Designers that create infographics & carousels in Figma
- Video editors that edit our videos with Adobe Premiere

4. Content Management:

Notion is our second brain. We use it to:

- Create content calendars
- Keep track of content pipeline
- Collaborate with our design & editing team

5. Distribution

We publish content on:

- LinkedIn: always manually
- Email newsletter: through beehiiv (launching this Friday!)
- Blogs: using Webflow's CMS
- YouTube: through Buffer (check out Dan's channel)

**Insight Gained:**
From there, we:

- Analyze what performed
- Double down on what resonated
- Repurpose our best content pieces in different formats

If anyone is telling you that AI alone can do your content...

I promise you that's not the case.

AI + Humans is the only way for the time being.

**Analysis:**
- Opens with scale (100+ pieces/month) for credibility
- Addresses common question directly
- Step-by-step process breakdown
- Specific tools at each stage
- Clear insight/takeaway at end

---

### Example 2: Inbound Lead Automation (Fivos Aresti)

**Hook:**
We book 90+ meetings every month. At 15 minutes of prep per meeting, that's 22.5 hours a month.

I built an automation to bring that down to <5 minutes

...and automate our inbound lead enrichment process.

**Context:**
Whenever someone books a meeting from our website, Cal.com sends information to Clay through a webhook.

The only input is:

Their email

**The Process:**
Then this workflow gets triggered, automatically:

1. Company Enrichment

- Clay finds domain from their email
- Findymail's API enriches domain for company info
- Claygent gives us funding info and recent news

2. Person Enrichment

- Clay gives us the full work background of the person
- BetterContact give us their phone number
- ChatGPT gives us their timezone

3. Claude Summary

- All information is combined to create a lead summary
- The lead gets scored
- A pre-meeting brief is auto-generated

4. Slack Notification

- A Slack brief is sent with important links
- Lorenzo approves, if the lead is qualified
- If it's qualified, they enter pre-frame sequences (Customer.io)

5. HubSpot Deals

- If they're approved, a HubSpot deal is created
- Contact & company records created + associated
- The pre-meeting brief link is stored as a property

**Insight Gained:**
So now before every meeting, we have an in-depth Google Doc with everything we needed to prepare.

Here's how the Slack summary looks like [visual]

PS: If you want the Clay template, we'll have it live on our website next week ... alongside many others

**Analysis:**
- Quantifies the problem (22.5 hours to <5 minutes)
- Shows complete workflow end-to-end
- Names specific tools and integrations
- Offers to share the template (lead magnet)

---

### Example 3: AI Research Analysis (Ivan Falco)

**Hook:**
We analyzed 20K+ AI answers across ChatGPT, Claude, and Perplexity. Here's what the top 1% most cited companies are doing differently.

**Context:**
I partnered with AirOps (the #1 tool to Win AI Search) to break this down.

The numbers hit hard:

- 8% of B2B signups now come from AI chatbots.
- Content less than 3 months old gets cited 3x more.
- Traffic from AI chatbots converts at 24% vs 4% for traditional SEO.
- Third-party mentions drive 2x more citations than your own content.

If AI can't find you, neither can your customers.

**Insight Gained:**
Here's what you need to track:

- Share of Voice (the higher your share, the more you own the conversation)
- Brand Visibility (if AI never says your name, buyers won't see you)
- Citation Rate (when AI name-drops you, it signals trust)
- Sentiment Score (being seen in the right light matters)

**What Actually Moves Citations:**

1) Structure for agents
Multi-type schema = +13% citations
Lists = 17x more likely cited
Proper heading hierarchy = 3x boost

2) Refresh constantly
SaaS/Finance: every 3 months
Ecommerce: every 3-6 months
Healthcare: every 6-9 months

3) Win third-party mentions
Reddit gets picked up by Perplexity & ChatGPT.
LinkedIn is favored by Google AI mode.
Quora is growing fastest in AI Overviews.
Digital PR matters more than ever.

4) Go micro-niche
You need content for every question about your products and services.
The game is topical depth now.

5) Be in the conversation
Forums, Reddit, Q&A where your buyers are.
Add value, don't spam or promote.

**CTA:**
Webflow went from 2% to 10% AI-attributed signups in under a year.

5x growth in a channel with 6x better conversion rates.

Eoin (Head of Growth at AirOps) gave me permission to share the full "AI Search Report" with all of you.

Let me know if you want it in the comments.

**Analysis:**
- Massive sample size (20K+) creates authority
- Partnership adds credibility
- Data-first approach with specific numbers
- Actionable insights organized by category
- Lead magnet offer at end

---

### Example 4: Cloudflare Outage Campaign (Ivan Falco)

**Hook:**
Cloudflare is down again. If I was a Web/Dev Agency I'd be launching this outbound campaign ASAP.

**The Setup:**
First, I'd ask myself:

Who is more affected by the Cloudflare outage?

1) Large-scale media/news outlets - lost in ad revenue
2) Financial/FinTech services - can be a major risk to security
3) High-traffic E-commerce/SaaS - downtime means a lot of sales
4) Digital agencies / Marketing tech - they manage client sites this can damage their reputation

Let's say we're going for High-traffic E-commerce.

**The Process:**
I would go to Apollo and scrape a list of e-commerce sites with $10M+ revenue or decent company size.

I would then bring it to Clay to verify:

- High traffic (using Semrush integration) - to prove they lose money when down.
- If they use Cloudflare (using BuiltWith integration) - to confirm they are affected.

If they are fit, then I'd go ahead and find the emails of the key personas to reach out to, using waterfall enrichment (LeadMagic, Prospeo.io, FullEnrich).

Then I would wait 1-2 days once panic mode is gone.

And send that to Instantly.ai to automate my email outreach.

**Example Output:**
I'd say something like:

"Hey {{firstName}},

This is the 3rd Cloudflare outage in the last 4 months.

Since you guys are doing massive volume, every minute your site is down, it's costing you serious revenue.

That's why we build Multi-CDN Failover systems (Solution X).

If Cloudflare breaks, your traffic automatically switches to AWS/Akamai so you never go offline.

We handle the transition seamlessly.

Worth a chat?"

Or any related service that you'd like to pitch.

**CTA:**
Try this out, and tell me how it goes.

**Analysis:**
- Timely/newsjacking hook
- Walks through entire thought process
- Shows ICP segmentation thinking
- Includes qualification criteria
- Provides actual email copy template
- Invites testing and feedback

---

## Pattern Analysis

### Hook Patterns (Most Effective)

1. **Scale + Process**
   - "Every month, we [do X at scale]. Here's how."
   - "We [tested/analyzed/built] [impressive number]. Here's what we found."

2. **Time/Effort Savings**
   - "This took 22 hours. I built an automation to do it in 5 minutes."
   - "I spent [X] building this so you don't have to."

3. **Common Question**
   - "The most common question I get is: [question]"
   - "Everyone asks me [X]. Here's the answer."

4. **Timely Opportunity**
   - "[Event] just happened. Here's how I'd respond."
   - "If I were [role], I'd be doing [X] right now."

### Structure Components

**The Setup Section:**
- Why you ran this experiment
- What problem you were solving
- Your hypothesis or approach

**The Process Section:**
- Step-by-step breakdown
- Tools used at each stage
- Decision points explained

**Insight Section:**
- What you learned
- What surprised you
- What you'd do differently

### Evidence Patterns

1. **Specific Numbers**
   - "100+ content pieces/month"
   - "90+ meetings"
   - "20K+ AI answers analyzed"

2. **Named Tools**
   - Tool at each step creates credibility
   - Shows you've actually done this

3. **Time Investment**
   - "22.5 hours to <5 minutes"
   - Shows real before/after impact

4. **Visual Proof**
   - "Here's how the Slack summary looks"
   - Screenshots, workflows, outputs

### CTA Patterns

1. **Template/Resource Offer**
   - "If you want the Clay template, we'll have it live next week"
   - "Let me know if you want the full report"

2. **Invitation to Try**
   - "Try this out, and tell me how it goes"
   - "Test this with your own data"

3. **Discussion Prompt**
   - "What experiments are you running?"
   - "What would you do differently?"

---

## Do's and Don'ts

### DO:

- **Show your work** - Step-by-step process, not just results
- **Name specific tools** - Creates credibility and usefulness
- **Quantify before/after** - Time saved, efficiency gained
- **Include failures/learnings** - Shows authenticity
- **Offer templates/resources** - Turn experiment into lead magnet
- **Explain your thinking** - Why you made certain decisions

### DON'T:

- **Just share results** - Process is as valuable as outcome
- **Be vague about tools** - Specificity = credibility
- **Skip the "why"** - Context matters for learning
- **Overclaim results** - Honest experiments build more trust
- **Hide difficulties** - Challenges make it relatable
- **Forget the insight** - What did you actually learn?

---

## WarmUp-Specific Framework

### Experiments to Share:
- Warm-up schedule testing (different ramp approaches)
- ESP comparison testing
- Domain setup experiments
- Deliverability recovery case studies
- Reply rate optimization tests
- Infrastructure scaling experiments
- Tool integration workflows

### WarmUp Experiment Post Template:

```
[HOOK - What you tested/built related to email deliverability]

[CONTEXT - Why you ran this experiment]

[THE SETUP - Your approach and hypothesis]

[THE PROCESS - Step-by-step breakdown]
- Step 1: [Action + tool used]
- Step 2: [Action + tool used]
[...]

[RESULTS/INSIGHT - What you learned]

[WHAT'S NEXT - Future tests or applications]

[CTA - Offer to share or ask for input]
```

### Example WarmUp Experiment Posts:

**Mike (CEO):**
- "We tested 3 different warm-up strategies across 50 domains. Here's what won."
- "I built a deliverability monitoring system. Here's the full workflow."

**Deisy (CSO):**
- "We ran the same campaign on 3 different ESPs. Here's the comparison."
- "Here's the exact workflow we use to diagnose deliverability issues."

**Paula (GTME):**
- "I tested 5 different reply rate optimization tactics. Here's what worked."
- "We experimented with sending windows for 30 days. The data surprised us."

**Mery (Jr GTME):**
- "I'm learning email infrastructure by testing everything. Here's what I found this week."
- "First time setting up DNS from scratch. Here's my step-by-step process."

**Joshua (TBD):**
- "We stress-tested our infrastructure at 10x volume. Here's what broke."
- "I built an automated deliverability alert system. Here's how."

---

## Quick Reference Checklist

Before publishing an experiment post, ensure:

- [ ] Clear hook about what you tested/built
- [ ] Context explains why you ran this experiment
- [ ] Step-by-step process breakdown included
- [ ] Specific tools named at each stage
- [ ] Before/after or quantified impact shown
- [ ] Genuine insight or learning shared
- [ ] Failures/challenges acknowledged (if any)
- [ ] Visual proof included where possible
- [ ] Template or resource offered
- [ ] Discussion CTA to drive engagement
