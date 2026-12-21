---
# To tick a box in the learning outcomes table: change  disabled>  to  checked disabled>
# When post 02 has a real job in it, add this to the "Wrap up" row:
#   I compare them with the [job I'm aiming for](/posts/02-target-job/).
title: Plan of attack
entry: 1
date: 2026-12-19
summary: "Five weeks to build, test and improve a playable slice of The Design of Everyday Horrors before the first jury."
type: plan-of-attack
phases: [define]
status: done
outcomes: [OLR02-I-1, OLR05-I-3, OLR07-I-1, OLR02-T-3]
cover: ./plan-of-attack-board.png
coverAlt: "My original plan of attack board: brief, role goals, definition of done and job skills. Click to enlarge."
---

## The goal in one sentence

> Before the first jury on 8 February 2027, I will build, playtest and improve a playable vertical slice of *The Design of Everyday Horrors*, so players feel what broken design does to them and why good UX matters.

What would make me proud is a finished prototype that is a fun horror experience. And if some players actually tell me it frightened them, even better. That's my little extra goal.

The slice is the intro, the Doors Room fully playable, and one more room as a greybox. I'm honestly a bit worried the full game is too ambitious for five weeks, so I'd rather have one room that really works than four rooms that are half done.

## The board

This is my plan as I first mapped it. Read it from top to bottom: the brief leads to two role goals, each goal has its own definition of done, and together they train the job skills at the bottom.

The board still says 4 weeks. The plan is now five weeks, and the milestones below are the up-to-date version.

<div class="board">
<p class="board__head">Brief</p>
<div class="board__grid">
<div class="note note--brief"><p>Over 4 weeks I build and iterate a playable prototype of <strong>The Design of Everyday Horrors</strong>, a horror escape game where every room breaks a UX principle on purpose. I run 3 rounds of playtests, find 3 specific improvements, and put them into the next version. The game is a vertical slice: the intro, the Doors Room fully, and a greybox of one more room.</p></div>
<div class="note note--brief"><p>Every trap in the game is based on a real deceptive pattern from real products, such as fake urgency, misleading buttons, nagging pop-ups and flows that are hard to leave. For each one I note where it appears, how players react, and what the honest version would look like.</p></div>
<div class="note note--brief"><p>The challenges use known effects, such as how conflicting information slows us down, how learned habits break when an interface changes, and how stressful it is when a system gives no feedback. The horror comes from design choices I can measure, not random scares. I use the playtests to see where the tension works and where it turns into plain frustration.</p></div>
<div class="note note--brief"><p>The game shows what happens when a product forgets some of its users, such as people who are colour-blind or need larger text. The game itself also has to be accessible to its players: a content warning, reduced-motion and no-strobing options, designs that don't rely on colour alone, and controls that work on a phone. I check these against WCAG and test them with players.</p></div>
</div>
<div class="board__flow"><i></i><b></b><i></i></div>
<p class="board__head">Role goals</p>
<div class="board__tracks">
<div class="note note--ux"><p class="note__role">UX designer</p><p>Conduct 3 new usability tests on a digital product, identify three specific improvements, and implement them into an iterated prototype by the end of 4 weeks.</p></div>
<div class="board__plus" aria-hidden="true">+</div>
<div class="note note--a11y"><p class="note__role">Accessibility specialist</p><p>Audit the accessibility of a web application, identify at least five accessibility issues, and present a report with recommended changes that align with WCAG standards.</p></div>
</div>
<div class="board__flow"><i></i><b></b><i></i></div>
<p class="board__head">Definition of done</p>
<div class="board__tracks">
<div class="board__track">
<div class="note note--done"><p>Each round tested the same way: a short script and three questions. <em>Was it clear? Was it fun, 1 to 5? Where did you get stuck?</em></p></div>
<div class="note note--done"><p>Playable browser prototype that works on mobile: intro cutscene, Doors Room fully, one more room in greybox.</p></div>
<div class="note note--done"><p>Test rounds with at least 3 people each, ending in a final high-fidelity pass on the Doors Room.</p></div>
<div class="note note--done"><p>3 improvements, each documented with what the test showed, what I changed and the result.</p></div>
<div class="board__flow board__flow--one"><i></i></div>
<div class="note note--result"><p>A blog post per iteration, so the process is visible for the 5 January briefing.</p></div>
</div>
<div class="board__plus board__plus--blank" aria-hidden="true"></div>
<div class="board__track">
<div class="note note--a11y"><p>Accessibility audit of my own prototype: at least 5 issues found, each with severity and a screenshot.</p></div>
<div class="note note--a11y"><p>Report with recommended changes that align with WCAG standards.</p></div>
<div class="note note--a11y"><p>The most important fixes built into the next version and checked with a player who needs them.</p></div>
</div>
</div>
<div class="board__flow"><i></i><b></b><i></i></div>
<p class="board__head">Job skills I improve</p>
<div class="board__grid board__grid--3">
<div class="note note--skill"><p><strong>Usability testing:</strong> plan, run and turn results into changes</p></div>
<div class="note note--skill"><p><strong>Prototyping:</strong> greybox to high-fidelity in code</p></div>
<div class="note note--skill"><p><strong>Accessible and inclusive design:</strong> reduced motion, colour-blind-safe doors, Accessibility Room</p></div>
<div class="note note--skill"><p><strong>Game UX:</strong> pacing, feedback, difficulty and fun</p></div>
<div class="note note--skill"><p><strong>Storytelling and motion:</strong> mascot, intro and parody tone</p></div>
<div class="note note--skill"><p><strong>Research:</strong> real dark patterns and heuristics behind every room</p></div>
</div>
</div>

> [!DECISION]
> After making this board I added one question to the test script: **"How tense did it feel, 1 to 5?"** A horror game that's fun but not scary would miss the point. More on that in [what fun means for a horror game](#what-fun-means-for-a-horror-game).

## Is it SMART?

- **Specific.** One slice: the intro, the Doors Room and one greybox room. Three test rounds, three improvements, one accessibility audit.
- **Measurable.** At least 3 players per round, at least 5 accessibility issues, and fun and tension scores from 1 to 5 every round.
- **Achievable.** I keep the scope small: the Doors Room first, everything else after. I know a lot of friends and gamers who want to test, and I'll put the greybox online early so they can play it straight in their browser. I build the game in VS Code with Three.js, model the rooms in Blender and design the UI in Figma, with Claude as a coding assistant. I already know Blender and I can code. Three.js is new for me because I'm not in the web major, but my roommate is, so I can ask her for help.
- **Relevant.** To make a game with really bad, annoying UI on purpose, I first need to know a lot about good UI. That's the UX designer part. The settings also have to work for people with different needs, which is the accessibility part. Both lead to the work I want to do later: game UX/UI and interactive experiences.
- **Time-bound.** Five weeks, from 4 January to 7 February 2027, with the first jury on 8 February. My last milestone is on 3 February, so the final four days are a buffer.

## What "fun" means for a horror game

Losing is never fun, in any game. What I want is that players try really hard to win. When they beat a room they're extremely happy, and when they don't, they actually get scared. *Five Nights at Freddy's* is the closest example I can think of.

I've been into games and horror movies since I was young, so I can usually tell from someone's reaction alone whether they're scared or just frustrated. I'll watch for that in every test, and I'll ask for their feedback too.

| I want players to feel… | How I check it | Target in the last round |
|---|---|---|
| **Tension.** The timer, the mascot and the broken design make them nervous. | "How tense did it feel, 1 to 5?" and how they react while playing | Average ≥ 4 / 5 |
| **The win.** They're really happy when they finally beat a room. | Their reaction at the exit, and "Was it fun, 1 to 5?" | Fun ≥ 4 / 5 |
| **Fair, not frustrating.** When they're stuck, it's because of the trap, not because the game is unclear. | "Was it clear?" and "Where did you get stuck?" | Fewer stuck points every round, and nobody quits |

> [!INSIGHT]
> Stretch goal: at least one player tells me the game actually frightened them.

## Milestones, week by week

I'm not a big planner. Detailed calendars never work for me, but a simple list of what has to be done by the end of each week does. So that's how my milestones are set up: every one starts with what I'm going to do, and says when it counts as done.

The project starts on 4 January and this blog is due on 5 January, so when I hand it in I'm only one day in. This post is the plan. The proof comes in the process posts after it.

| Deadline | Milestone | Done when… |
|---|---|---|
| **Week 1** · 10 Jan | **Research** every room: the UX principle it breaks, the real dark patterns behind it, and the honest version. | Each room has its own research post, starting with the Doors Room. |
| **Week 1** · 10 Jan | **Build** a greybox of the intro and the Doors Room, and **put it online**. | A friend can play from the start to the Doors Room exit in their browser, on a phone or a laptop, without me explaining anything. |
| **Week 1** · 10 Jan | **Write** one test script: the three questions from my board, plus "How tense did it feel?" | I use the same script in all 3 rounds, so the results can be compared. |
| **Week 2** · 17 Jan | **Playtest** round 1 with at least 3 friends or gamers. | Scores, stuck points and reactions from at least 3 players; improvement #1 chosen and blogged. |
| **Week 2** · 17 Jan | **Implement** improvement #1 and **greybox** the second room. | Version 2 is online; the blog post says what the test showed, what I changed, how that helps the briefing, and the result. |
| **Week 3** · 24 Jan | **Audit** the accessibility of my own prototype against WCAG. | At least 5 issues, each with severity and a screenshot, plus a report with recommended changes. |
| **Week 3** · 24 Jan | **Playtest** round 2, including my friend who is sensitive to motion. | Improvement #2 documented; reduced-motion and no-strobing options checked by them; colours checked with colour-blind simulation tools. |
| **Week 4** · 31 Jan | **Polish** the Doors Room to high fidelity, with the intro and the mascot. | The Doors Room is high-fi; content warning, reduced-motion and no-strobing options all work. |
| **Week 4** · 31 Jan | **Playtest** round 3 and **implement** improvement #3. | 3 improvements documented; fun and tension both average 4 / 5 or higher. |
| **Week 5** · Wed 3 Feb | **Wrap up** the slice, **write** my final reflection and **prepare** the jury. | Final version online, every box below ticked or explained. |
| 4 to 7 Feb | Buffer, nothing planned. | Only used if something runs late. The jury is on 8 February. |
| Every week | **Publish** a blog post per iteration. | At least 4 process posts: one per test round plus a final reflection. Each has a one-line job skills check-in. |

## Criteria of success

The project is done when every box below is ticked.

#### As a UX designer

- [ ] Each round tested the same way: a short script and the same questions (clear? fun 1–5? tense 1–5? where did you get stuck?)
- [ ] Playable browser prototype that works on mobile: intro cutscene, Doors Room fully, one more room in greybox
- [ ] Test rounds with at least 3 people each, ending in a final high-fidelity pass on the Doors Room
- [ ] 3 improvements, each documented with what the test showed, what I changed, how that helps the briefing, and the result
- [ ] A blog post per iteration, each with a one-line job skills check-in

#### As an accessibility specialist

- [ ] Accessibility audit of my own prototype: at least 5 issues found, each with severity and a screenshot
- [ ] Report with recommended changes that align with WCAG standards
- [ ] The most important fixes built into the next version and checked with a player who needs them

#### For the horror

- [ ] Fun and tension both average 4 / 5 or higher in the last round
- [ ] Fewer stuck points every round, and nobody quits out of frustration
- [ ] Every trap can be traced back to a real dark pattern or known effect
- [ ] Stretch: at least one player says it actually frightened them

## Cross-check with the learning outcomes

Every milestone supports at least one learning outcome, and together they cover all seven. I tick a box once the milestone has produced the proof.

| Milestone | Learning outcome | How it proves it |
|---|---|---|
| **Research every room**<br>Week 1 | <span class="olr-tick"><input type="checkbox" aria-label="OLR01-I-1 done" disabled> <strong>OLR01-I-1</strong> Concept from insight</span> | My research into real dark patterns and known effects (like the Stroop effect) becomes the rooms and traps of the game. |
| **Build the greybox**<br>Week 1 | <span class="olr-tick"><input type="checkbox" aria-label="OLR03-I-2 done" disabled> <strong>OLR03-I-2</strong> Holistic perspective</span><span class="olr-tick"><input type="checkbox" aria-label="OLR05-I-3 done" disabled> <strong>OLR05-I-3</strong> Inclusive &amp; empathetic</span> | I look at the game as a whole experience from the start: story, pacing and mobile controls together, not only one room. I design it to be readable on a phone and not rely on colour alone. Players only test that from round 1 on. |
| **Write the test script**<br>Week 1 | <span class="olr-tick"><input type="checkbox" aria-label="OLR02-I-1 done" disabled> <strong>OLR02-I-1</strong> Justified process choices</span> | The same questions every round, so I can compare results. They check what the briefing asks for: is it clear, fun and tense, and where do players get stuck? |
| **Playtest round 1**<br>Week 2 | <span class="olr-tick"><input type="checkbox" aria-label="OLR05-I-3 done" disabled> <strong>OLR05-I-3</strong> Inclusive &amp; empathetic</span><span class="olr-tick"><input type="checkbox" aria-label="OLR02-T-3 done" disabled> <strong>OLR02-T-3</strong> Questioning my workflow</span> | I look for anyone the game leaves out: text they can't read, colours they can't tell apart, controls that don't work on their phone. I write down what worked and what didn't. My friend who is sensitive to motion joins in round 2. |
| **Implement improvement #1**<br>Week 2 | <span class="olr-tick"><input type="checkbox" aria-label="OLR02-I-1 done" disabled> <strong>OLR02-I-1</strong> Justified process choices</span> | Documented with what the test showed, what I changed, and how that helps the briefing and the end result. |
| **Audit the accessibility**<br>Week 3 | <span class="olr-tick"><input type="checkbox" aria-label="OLR05-I-3 done" disabled> <strong>OLR05-I-3</strong> Inclusive &amp; empathetic</span> | At least 5 issues checked against WCAG, and customisable settings for people with different needs. |
| **Playtest round 2**<br>Week 3 | <span class="olr-tick"><input type="checkbox" aria-label="OLR05-I-3 done" disabled> <strong>OLR05-I-3</strong> Inclusive &amp; empathetic</span><span class="olr-tick"><input type="checkbox" aria-label="OLR10-I-1 done" disabled> <strong>OLR10-I-1</strong> Resilience &amp; growth</span> | A player who is sensitive to motion tests it. When something goes wrong, I first need to notice it, usually through user testing. |
| **Polish the Doors Room**<br>Week 4 | <span class="olr-tick"><input type="checkbox" aria-label="OLR01-I-1 done" disabled> <strong>OLR01-I-1</strong> Concept from insight</span><span class="olr-tick"><input type="checkbox" aria-label="OLR03-I-2 done" disabled> <strong>OLR03-I-2</strong> Holistic perspective</span> | The researched concept becomes one playable slice: story, mascot, motion and accessibility together. |
| **Playtest round 3 and improvement #3**<br>Week 4 | <span class="olr-tick"><input type="checkbox" aria-label="OLR02-I-1 done" disabled> <strong>OLR02-I-1</strong> Justified process choices</span><span class="olr-tick"><input type="checkbox" aria-label="OLR10-I-1 done" disabled> <strong>OLR10-I-1</strong> Resilience &amp; growth</span> | I fix what went wrong as well as I can, and if it's bigger, I run multiple iterations until it works. For every change I explain how it helps the briefing and the end result. |
| **Wrap up and final reflection**<br>Week 5 | <span class="olr-tick"><input type="checkbox" aria-label="OLR07-I-1 done" disabled> <strong>OLR07-I-1</strong> Personal development plan</span><span class="olr-tick"><input type="checkbox" aria-label="OLR02-T-3 done" disabled> <strong>OLR02-T-3</strong> Questioning my workflow</span> | I look back at the two role goals and six job skills on my board, and write down where I've grown and what I still need to work on. |
| **Publish a post per iteration**<br>Every week | <span class="olr-tick"><input type="checkbox" aria-label="OLR02-T-3 done" disabled> <strong>OLR02-T-3</strong> Questioning my workflow</span><span class="olr-tick"><input type="checkbox" aria-label="OLR07-I-1 done" disabled> <strong>OLR07-I-1</strong> Personal development plan</span> | Every post says what worked and what didn't, including how my planning holds up. It also has one line about which job skill I worked on. |

## Risks and how I'll adapt

> [!CHALLENGE]
> My biggest worry is not finishing in time. The idea might be a bit too ambitious, but I won't know until I get there.

> [!DECISION]
> The Doors Room comes first, and it has to be fully playable before I touch anything else. Every week I check my done list. If I'm behind, the second room simply stays a greybox.

> [!CHALLENGE]
> I don't know anyone who is colour-blind, and the Doors Room is all about colour.

> [!DECISION]
> I'll research colour-blindness properly, test with simulation tools, and make the settings very customisable (colours, contrast, text size) to make up for it. I do know someone who is sensitive to motion, so they'll test the reduced-motion and no-strobing options.

> [!CHALLENGE]
> I've never worked with Three.js before.

> [!DECISION]
> I start with a really simple greybox so I learn Three.js on something small first. When I get stuck, I ask my roommate, who is in the web major, or use Claude to help me debug.

> [!CHALLENGE]
> Horror that turns into plain frustration instead of tension.

> [!DECISION]
> I watch how players react and use their "where did you get stuck?" answers from every round to tune hints, timing and difficulty before adding anything new.

## Reflection

> [!REFLECTION]
> I don't like planning that much. To me it often feels a bit make-believe, and I've never managed to stick to a big, detailed plan. What does work for me is a simple one: "by this week, these things need to be done." That's why my milestones are per week and not per day.
>
> I'm an easygoing, go-with-the-flow person. Very optimistic, more "let's cross that bridge when we get there." Some people think that's a bad thing, but most of the time my optimism has actually proved me right. If you're really sure of yourself, you can do a lot.
>
> The learning outcome I find hardest is OLR07, the personal development plan. Right now I don't feel fully ready for a job yet. I know I have to think about it, I just haven't really. This project is a good moment to start.
