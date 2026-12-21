---
title: "The concept workbook: how the whole game works"
entry: 7
date: 2026-12-19
summary: "My working document for the whole game: the story from the first wrong click to the last pop-up, the five rooms, and what's still open."
type: process
phases: [define, ideate]
status: ongoing
outcomes: [OLR01-I-1, OLR02-I-1, OLR03-I-2]
draft: true
---

> [!NOTE]
> My workbook is a living document that I started on 1 December 2026. I fill in sections as ideas come and leave blanks for later. This post is where it lives on the blog, and it gets updated along with it.

## What I did

I made one workbook that covers the whole game: the overview, the story and world, the hub, every room, the posters and visual style, accessibility, sound, and my research and decision logs. Each room gets the same template, so I can compare them: which UX principle it breaks, the game logic, the research behind it, the fixed version, accessibility, and the greybox and test plan.


## The story, from start to escape

This is the first draft of the story spine.

1. **The wrong pop-up.** The game opens on a normal, clean laptop desktop. A pop-up says *"Your PC is running slowly. Fix now?"* The X is tiny and low-contrast, and every button does the same thing. Whatever you press is wrong, so the first dark pattern is the player's own first action. The screen tears, the icons melt into pixels, and the laptop boots into the game.
2. **The introduction.** A visual-novel text box with a pixel-art mascot in an old-software style: Harmony, cheerful and a bit too eager. He explains the rule: pass four tests and you can go. More about him in [the mascot post](/posts/06-mascot-research/).
3. **The lore file.** One laptop in the hub holds an optional file. It's the only lore in the game, written like a boring internal document, and it ends with *"Your mascot will be with you shortly."*
4. **The four rooms.** No new story here. The mascot only reacts: he blames you (*"User error!"*) while the design is the real problem. Each room's computer shows him a bit further out of the screen, and between rooms he gets less cheerful and more desperate.
5. **The gift shop.** After room four you walk through a gift shop styled like a website footer and checkout. It's a long corridor, and at some point you realise you have to backtrack. Then the pop-ups start to beg: *"Are you sure you want to leave?"*, *"We'll miss you!"*, *"Offer ends in 00:09"*, and the visitor counter shows 1.
6. **The ending sting.** You escape, and he stays hostile. The desktop returns to normal. Then one last pop-up: *"Harmony would like to send you notifications"*, with only **Allow** and **Ask later**.

> [!INSIGHT]
> What the story teaches: the player causes the problem with the very first click, so bad design makes users look like they're at fault. Each room is a different UX failure with the same mascot behind it. And the last thing you see is a dark pattern with no real "No".

## The five rooms

| Room | What it's about |
|---|---|
| [Room 1: the Doors Room](/posts/09-room-1-doors/) | Colour and the Stroop effect |
| [Room 2: the Computer Room](/posts/10-room-2-computer/) | Conventions, mirrored |
| [Room 3: the Feedback Room](/posts/11-room-3-feedback/) | Visibility of system status |
| [Room 4: the Accessibility Room](/posts/12-room-4-accessibility/) | Inclusive design |
| [The exit: the Gift Shop](/posts/13-exit-gift-shop/) | Dark patterns and the roach motel |

## The ending, for now

The horror ending: you escape, and the mascot stays hostile. The fixed rooms, the before-and-after numbers and the Spool quote could move to a separate post-game mode. I haven't decided yet.

## Still open

- Does the mascot let you go, or follow you out?
- Is the Spool quote part of the ending, or a post-game mode?
- The overview, the hub and most of the room details are still blank. They get filled in during the research weeks.

## What changed since the last version

- **1 Dec 2026:** first version: template for every room, story spine draft 1, ending and mascot details.

> [!NEXT]
> Fill in the Doors Room section first, because it's the room I build and polish for the jury.
