---
# ════════════════════════════════════════════════════════════
#  TEMPLATE — copy this whole folder to start a new post.
#  draft: true  →  you see it on your computer, but it is
#                  NOT published on the live site.
# ════════════════════════════════════════════════════════════
title: "Template: every style you can use"
entry: 0                       # the entry number shown in the log (06, 07, …)
date: 2026-12-19               # YYYY-MM-DD
summary: "A one-sentence summary. It appears in the log, in search results and under the title."
type: process                  # plan-of-attack | target-job | whiteboard | influencers | muchness | process
phases: [research, reflect]    # any of: research, define, ideate, prototype, test, reflect
status: done                   # done | ongoing | planned
outcomes: [OLR02-T-3, OLR10-I-1]   # learning outcomes this post is evidence for
cover: ./cover.svg             # optional: delete these two lines for no cover
coverAlt: "What the cover image shows"
draft: true
---

For **process posts**, try to always use the same four headings: *What I did*, *Why*, *What I learned*, *Next step*. That way your teacher knows exactly where to look in every post.

## What I did

Normal text is written as-is. Make something **bold**, *italic*, or <mark>highlighted</mark>. Link to [another website](https://example.com) (opens in a new tab ↗) or to [another entry](/posts/01-plan-of-attack/).

Bulleted list:

- First point
- Second point
- Third point

Numbered list:

1. Step one
2. Step two
3. Step three

### A smaller sub-heading

Sub-headings appear indented in the "On this page" sidebar.

## Why: decisions & callouts

Callouts make the important parts easy to spot. Start a line with `> [!TYPE]`:

> [!DECISION]
> I chose X over Y because of Z. This helps the briefing and the end result because [reason]. Use this for every important process choice (OLR02-I-1).

> [!INSIGHT]
> Something you discovered from research or testing.

> [!CHALLENGE]
> Something that went wrong or was hard.

> [!GROWTH]
> How you turned that challenge into growth (OLR10-I-1).

> [!REFLECTION]
> Critically questioning your own workflow (OLR02-T-3).

> [!NEXT]
> What you'll do next.

> [!NOTE]
> A neutral side note.

A normal quote becomes a big pull quote. Great for interview quotes:

> "I never use the app at home. Only on the train, with one hand."
>
> — Participant 3

## Images

An image on its own line gets a numbered caption. The caption is the text in quotes:

![Describe the image for screen readers](./wide.svg "This text becomes the caption")

Click any image in a post to open it full screen.

A gallery: put images between `<div class="gallery">` and `</div>`, with an empty line before and after each image:

<div class="gallery gallery--3">

![First sketch](./sketch-1.svg "Sketch 01")

![Second sketch](./sketch-2.svg "Sketch 02")

![Third sketch](./sketch-3.svg "Sketch 03")

</div>

Use `gallery--2` for two columns, `gallery--3` for three, or just `gallery` to let it decide.

## Tables & checklists

| Method | Participants | Main finding |
|--------|--------------|--------------|
| Interviews | 5 | People only use it on the go |
| Survey | 42 | 70% want offline mode |

- [x] A finished task
- [ ] A task still to do

## Embeds: video, Figma, PDF

YouTube or Vimeo: copy the video's "embed" link into the `src`:

<div class="embed">
  <iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="Video title" allowfullscreen></iframe>
</div>

Figma prototype: in Figma, Share → Copy embed code, and use the link:

<div class="embed">
  <iframe src="https://embed.figma.com/proto/FILE_ID?embed-host=share" title="Figma prototype" allowfullscreen></iframe>
</div>

PDF: put the file in `public/files/` and link it starting with `/files/`:

<div class="embed embed--doc">
  <object data="/files/job-post.pdf" type="application/pdf"></object>
</div>

## Brief / highlighted box

<div class="brief">

#### Problem statement

**How might we** help commuters plan their trip with one hand?

</div>

## Link cards

<div class="cards">

- **[Name or title](https://example.com)** One line about why this link matters.
- **[Name or title](https://example.com)** One line about why this link matters.

</div>

---

## What I learned

The line above is a divider: three dashes `---` on their own line.

**Job skills check-in:** This week I worked on [one of the six job skills on my board]. I got better at [what], and I still need to work on [what]. (OLR07-I-1)

## Next step

> [!NEXT]
> Delete everything you don't need, and write!
