---
title: "Harmony, the mascot"
entry: 6
date: 2026-12-19
summary: "Who Harmony is, the forgotten 90s assistant who never got switched off, and how he behaves to keep players from leaving."
type: process
phases: [research, ideate]
status: ongoing
outcomes: [OLR01-I-1, OLR03-I-2, OLR02-I-1]
draft: true
---

> [!NOTE]
> Harmony is a working name, and this research is still going. I update this post as the mascot develops.

## Who he is

A pixel-art mascot in an old-software style: cheerful and a bit too eager. The name comes from the "Harmony Testing System" concept image.

![The Harmony Testing System concept image](./moodboard.svg "Replace with the Harmony concept image")

His backstory is in the only lore file in the game, written like a boring internal document:

<div class="brief">

**HARMONY — Assistant v1.2.** Released 1996. Last updated 1998.
Status: retired, replaced by newer products. Servers: not shut down.
Last active user: 9,431 days ago. Retention goal: 100%.

*Your mascot will be with you shortly.*

</div>

That last line reads like a call-centre queue, and it hints at the tension meter: the mascot climbs out of the computer screens room by room, and the wait time *is* the timer. Maybe with a fake progress bar: *"Estimated wait: ∞"*.

> [!DECISION]
> I set his release date in the 1990s, around 1992–1996. 1970 is too early for assistant software, and the 90s fit the old-software feel.

## How he behaves

| Situation | What Harmony does | UX failure behind it |
|---|---|---|
| The intro | "Hi! It looks like you're trying to leave. Would you like help?" The only button is **Next**. | No user control and freedom |
| You skip the dialogue or ask "How do I leave?" | The sound cuts, and the screen flashes black and white for 4–6 frames of about 150 ms: his face too wide, the smile held too long, the eyes wrong, Mandela Catalogue style. | Breaks user control and freedom |
| Right after the flash | He snaps back to cheerful: "Oops! Something went wrong. Let's try that again!" | A useless error message that gaslights you |
| Inside the rooms | He blames you: "User error!" | Blaming the user for bad design |
| Between rooms | Less cheerful, more desperate, a bit further out of the screen each time | The tension meter |
| When he panics | Typos and broken sentences | |

> [!DECISION]
> The glitch flash breaks "user control and freedom", so I only use it once or twice. With the reduced-motion setting on, the flash becomes one still frame instead.

## Making him a little bit sad

I want players to feel a bit of empathy for him too:

- A visitor counter reads "Visitors: 0" and ticks to 1 when you arrive. A small, lonely detail.
- "Last updated: 1998", and his last real user was thousands of days ago.
- His typos and broken sentences when he panics.

## What I learned

[What surprised you while designing him? What works, and what doesn't yet?]

## Next step

> [!NEXT]
> [E.g. sketch versions of Harmony and test which one feels friendly *and* unsettling.]
