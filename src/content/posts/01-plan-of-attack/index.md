---
title: Plan of attack
entry: 1
date: 2026-12-19
summary: "Four weeks of building, testing and improving a playable slice of The Design of Everyday Horrors, plus one week to wrap up before the jury."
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
- **Achievable.** I know a lot of friends and gamers who want to test, so finding players won't be the problem. I'll put the greybox online early so they can play it straight in their browser. And I keep the scope small: the Doors Room first, everything else after.
- **Achievable, tools.** I build the game in VS Code with Three.js, model the rooms in Blender, and design the UI in Figma. I already know Blender and I can code, and I use Claude as a coding assistant. I haven't used Three.js before because I'm not in the web major, but my roommate is, so I can ask her for help.
- **Relevant.** To make a game with really bad, annoying UI on purpose, I first need to know a lot about good UI. That's the UX designer part. The settings also have to work for people with different needs, which is the accessibility part. Both lead to the work I want to do later: game UX/UI and interactive experiences.
- **Time-bound.** Four weeks of building from 4 January, one week to wrap up, and the first jury on 8 February.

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

| By the end of | Milestone | Done when… | OLR |
|---|---|---|---|
| **Week 1** · 10 Jan | **Research** every room: the UX principle it breaks, the real dark patterns behind it, and the honest version. | Each room has its own research post, starting with the Doors Room. | `OLR01-I-1` |
| **Week 1** · 10 Jan | **Build** a greybox of the intro and the Doors Room, and **put it online**. | A friend can play from the start to the Doors Room exit in their browser, on a phone or a laptop, without me explaining anything. | `OLR03-I-2` |
| **Week 1** · 10 Jan | **Write** one test script: the three questions from my board, plus "How tense did it feel?" | I use the same script in all 3 rounds, so the results can be compared. | `OLR02-I-1` |
| **Week 2** · 17 Jan | **Playtest** round 1 with at least 3 friends or gamers. | Scores, stuck points and reactions from at least 3 players; improvement #1 chosen and blogged. | `OLR05-I-3` `OLR02-T-3` |
| **Week 2** · 17 Jan | **Implement** improvement #1 and **greybox** the second room. | Version 2 is online; the blog post says what the test showed, what I changed and the result. | `OLR02-I-1` |
| **Week 3** · 24 Jan | **Audit** the accessibility of my own prototype against WCAG. | At least 5 issues, each with severity and a screenshot, plus a report with recommended changes. | `OLR05-I-3` |
| **Week 3** · 24 Jan | **Playtest** round 2, including my friend who is sensitive to motion. | Improvement #2 documented; reduced-motion and no-strobing options checked by them; colours checked with colour-blind simulation tools. | `OLR05-I-3` `OLR10-I-1` |
| **Week 4** · 31 Jan | **Polish** the Doors Room to high fidelity, with the intro and the mascot. | The Doors Room is high-fi; content warning, reduced-motion and no-strobing options all work. | `OLR01-I-1` `OLR03-I-2` |
| **Week 4** · 31 Jan | **Playtest** round 3 and **implement** improvement #3. | 3 improvements documented; fun and tension both average 4 / 5 or higher. | `OLR02-I-1` `OLR10-I-1` |
| **Week 5** · 7 Feb | **Wrap up** the slice, **write** my final reflection and **prepare** the jury. | Final version online, every box below ticked or explained, ready for 8 February. Also my buffer if something runs late. | `OLR02-T-3` `OLR07-I-1` |
| Every week | **Publish** a blog post per iteration. | At least 4 process posts: one per test round plus a final reflection. | `OLR02-T-3` |

## Criteria of success

The project is done when every box below is ticked.

#### As a UX designer

- [ ] Each round tested the same way: a short script and the same questions (clear? fun 1–5? tense 1–5? where did you get stuck?)
- [ ] Playable browser prototype that works on mobile: intro cutscene, Doors Room fully, one more room in greybox
- [ ] Test rounds with at least 3 people each, ending in a final high-fidelity pass on the Doors Room
- [ ] 3 improvements, each documented with what the test showed, what I changed and the result
- [ ] A blog post per iteration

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

Each outcome gets ticked off once a milestone has produced evidence for it.

- [ ] **OLR01-I-1 Concept from insight.** My research into real dark patterns and known effects (like the Stroop effect) becomes the rooms and traps of the game. *Milestones: research, polish.*
- [ ] **OLR02-T-3 Questioning my workflow.** Every iteration ends with a blog post about what worked and what didn't, including how my planning holds up. *Milestones: playtests, weekly posts.*
- [ ] **OLR02-I-1 Justified process choices.** Every improvement is documented with what the test showed, what I changed and why. *Milestones: test script, improvements #1–3.*
- [ ] **OLR03-I-2 Holistic perspective.** The game as a whole experience: story, mascot, motion, pacing, sound, mobile controls and accessibility together. *Milestones: build, polish.*
- [ ] **OLR05-I-3 Inclusive & empathetic.** The accessibility audit, customisable settings, and testing with a player who is sensitive to motion. *Milestones: playtests, audit.*
- [ ] **OLR07-I-1 Personal development plan.** The two role goals and six job skills connect to the [job I'm aiming for](/posts/02-target-job/). *This plan and entry 02.*
- [ ] **OLR10-I-1 Resilience & growth.** When something goes wrong, I first need to notice it, usually through user testing. Then I fix it as well as I can, and if it's bigger, I run multiple iterations until it works. *Milestones: playtest rounds 2 and 3.*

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
