# Voice Extraction Interview Guide

**Time required:** 30 minutes per person
**Output:** One transcript file per person, placed in `people/interviews/[Name-Lastname]/`

This interview is the most important step in the setup. Without it, posts will sound generic -- technically correct but hollow. With it, every post sounds like it came from the person's own brain.

---

## Before You Start

**What to tell the interviewee:**
> "I'm going to ask you questions about how you work and what you think. There are no right answers -- the more specific and honest, the better. I'll record this and use it to write LinkedIn posts that sound like you wrote them yourself."

**Setup:**
- Record the call (Loom, Otter.ai, or any recorder)
- You talk ~20%, they talk ~80%
- Transcribe after: paste into Otter.ai, Fathom, or use a transcription tool
- Save transcript as `people/interviews/[Name-Lastname]/[name]-deep-dive-transcript-1.md`

---

## Interview Questions (30 min)

### Block 1: Origin Story (5 min)

These questions surface personal narrative and "why" content -- the fuel for story and hot-take posts.

1. **"Walk me through how you got to where you are now. Not the resume version -- the real version."**
   *(Listen for: turning points, unexpected paths, moments of doubt, what almost didn't happen)*

2. **"What's something you believed about [their field] when you started that you now know is completely wrong?"**
   *(Listen for: contrarian takes, lessons from experience, what they'd tell their past self)*

3. **"What's the moment that made you go, 'okay, this is what I'm supposed to be doing'?"**
   *(Listen for: emotional clarity, defining experience, the "click" moment)*

---

### Block 2: Methodology (10 min)

These questions surface workflow, playbook, and how-to content. The most reusable block.

4. **"Walk me through exactly how you do [their core thing]. Pretend I'm starting from scratch."**
   *(Listen for: step-by-step process, specific tools by name, order of operations, what most people skip)*

5. **"What's the biggest mistake you see others make in [their area]? What do they do instead of what actually works?"**
   *(Listen for: pain-point content, the gap between what's common and what's effective)*

6. **"What are the 2-3 things that, if someone just did these consistently, they'd get 80% of the results?"**
   *(Listen for: pareto principles, simplified frameworks, the KISS version of their methodology)*

7. **"Give me a specific client or project example -- what was the situation, what did you do, and what happened?"**
   *(Listen for: before/after details, specific numbers, timeline, what the client said)*

---

### Block 3: Contrarian Takes (7 min)

These questions surface hot-take and trend-signal content. The highest-engagement posts come from here.

8. **"What's something everyone in [their field] says that you think is wrong or overhyped?"**
   *(Listen for: the contrarian take. Push for specifics if they're hedging.)*

9. **"What advice do you see on LinkedIn in your space that makes you cringe?"**
   *(Listen for: what NOT to post, and the inverse of that is often a great post)*

10. **"What trend is happening right now that most people haven't caught on to yet?"**
    *(Listen for: early signals, insider knowledge, what's coming before the mainstream covers it)*

---

### Block 4: Voice Calibration (5 min)

These questions help you match their actual language and personality.

11. **"How would you explain [their core expertise] to a smart 12-year-old?"**
    *(Listen for: their natural language when they drop the jargon. These phrases often become great hooks.)*

12. **"What's the thing you could talk about for 3 hours without getting tired?"**
    *(Listen for: what actually energizes them. This is their best content territory.)*

13. **"What's something you've never posted about but probably should?"**
    *(Listen for: underexplored angles, things they assume everyone knows but don't)*

---

### Block 5: Boundaries (3 min)

Critical for avoiding posts they'll want to edit heavily or won't approve.

14. **"Is there anything you want to make sure we never post about? Topics, competitors, specific clients?"**

15. **"When you read posts in your space that feel cringe or try-hard, what specifically makes them feel that way to you?"**
    *(Listen for: what to avoid in tone, structure, and topic)*

---

## After the Interview

**Immediate:**
1. Download the recording + auto-transcript
2. Clean up the transcript (fix names, remove filler words) -- keep it rough and honest, just readable
3. Save as `people/interviews/[Name-Lastname]/[name]-deep-dive-transcript-1.md`

**Then run:**
```
/content-ideation mode=person person=[slug] count=12
```

This scans the transcript and generates ideas across all 12 post types. Review the output and add any strong ideas to the ideation file.

---

## What Good Transcripts Look Like

A good transcript captures:
- **Specific examples** with real client/project context
- **Named tools and platforms** they actually use
- **Actual numbers** (percentages, timeframes, quantities)
- **Their exact phrases** -- the words they naturally use, not polished versions
- **Emotional beats** -- what excited them, frustrated them, surprised them

A bad transcript has:
- Vague answers like "it depends" without follow-up
- Generic advice that anyone could give
- No specific examples or stories
- No numbers or proof points

**If answers are too vague:** Push with "Can you give me a specific example?" or "What happened exactly?"

---

---

## Interview Type 2: Bi-Weekly Strategy Call (30 min, every 2 weeks per poster)

This is the engine of the content system. Not a formal interview -- a working session.

**Cadence:** Every 2 weeks per person who posts. Separate calls per person -- not a team call.

---

### Before the Call

1. Open the latest weekly intel brief: `active/intel/[latest]-weekly-brief.md`
2. Find the "Pre-Call Agenda for [Name]" section
3. Review which "Needs Info" ideas are sitting in their ideation file: `active/ideation/[slug]-content-ideation.md`
4. Come with 3 talking points ready: "Here's what your market is posting about right now..."

---

### The Call Format (30 min)

**5 min: Market briefing**
Share the pre-call agenda from the intel brief. Frame it as:
> "Here's what's happening in your space this week -- [talking point]. This matters for your audience because [reason]. I want to know if any of these resonate with you."

**10 min: Opportunity discussion**
Walk through the Needs Info ideas from their ideation file. For each one:
- Briefly explain the opportunity ("Competitors are covering [topic] but none of them show the [specific angle] -- that's your lane")
- Ask if it resonates
- Decide together which 1-2 topics to develop in the next 15 minutes

**15 min: Methodology extraction**
For each chosen topic, go deep:
- "Walk me through this exactly. What do you actually do, step by step?"
- "Give me a specific client or project example with real numbers"
- "What's the thing most people get wrong here?"
- "What would surprise someone who thinks they already know how to do this?"

---

### After the Call

1. Transcribe the recording (Otter.ai, Fathom, or paste into Claude)
2. Save as: `people/interviews/[Name-Lastname]/[name]-transcript-[N].md`
3. Run: `/content-ideation mode=person person=[slug] count=6`
4. For any "Needs Info" ideas that now have enough information: change their status from `Needs Info` to `Available`

Once status is `Available`, run the post:
```
/linkedin-ghostwriting person=[slug] type=[post-type] topic="[topic]" funnel=[tof|mof|bof]
```

---

### What Makes a Good Bi-Weekly Call

**Good:** They teach you something specific. You leave with enough to write a 700-word post.

**Bad:** You discuss what to post, never get to the methodology. No new transcript content.

**Push for specifics:** If answers are vague, use "Can you walk me through a specific example?" or "What did you actually do -- not the concept, the specific steps?"

---

## Troubleshooting

**"They're too vague in their answers"**
Push harder with: "Okay but give me the actual example -- what was the client situation, what did you do specifically?"

**"They say 'I don't have any strong opinions'"**
Ask: "What would you change about how [their field] works if you could?" or "What's the lazy way everyone does this, and what's the better way?"

**"They're nervous about posting"**
Remind them: "We're not posting anything you don't approve. The first draft is just a starting point -- we iterate until it sounds exactly like you."

**"They don't have interview time"**
Async option: Send them the 15 most important questions above via Loom or voice note. Ask them to record their answers. Quality drops slightly but still much better than no interview.
