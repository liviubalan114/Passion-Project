# Passion Project — process log

The process blog for my UX passion project.
Live at **https://liviubalan114.github.io/Passion-Project/**

---

## Where things live

| What | File |
|---|---|
| Home: who I am | `src/content/home/about.md` |
| Home: ikigai | `src/content/home/ikigai.md` |
| Home: passion project intro | `src/content/home/project.md` |
| Blog posts | `src/content/posts/<folder>/index.md` |
| Images for a post | in the same folder as its `index.md` |
| PDFs and other downloads | `public/files/` |
| Labels, learning outcomes, site name | `src/data/site.ts` |
| Colours, fonts, overall look | `src/styles/global.css` |

## Write a new post

1. Copy the folder `src/content/posts/00-template` and rename it, e.g. `06-user-interviews`.
   The folder name becomes the web address: `/posts/06-user-interviews/`.
2. Open `index.md` and fill in the part between the `---` lines:
   - `entry`: the next number (6, 7, …)
   - `type`, `phases`, `status`, `outcomes`: the labels (options are listed in the template)
   - **delete `draft: true`**, or the post won't appear on the live site
3. Replace the example text with your own. The template shows every style: callouts, galleries, tables, embeds.
4. Put your images in the same folder and link them like `![description](./my-image.jpg "caption")`.

You can do all of this directly on github.com: open the folder, use **Add file → Upload files** for images, and the pencil icon to edit text. The site rebuilds itself about a minute after every change.

## Labels

Every post carries four kinds of labels:

- **Type**: plan of attack, target job, whiteboard challenge, influencers, muchness, process
- **Phase**: research, define, ideate, prototype, test, reflect
- **Status**: done, ongoing, planned
- **Learning outcomes (OLR)**: shown on the dedicated *Outcomes* page with a coverage matrix

## Run it on your computer

```bash
npm install      # once
npm run dev      # then open http://localhost:4321/Passion-Project/
```

Drafts (`draft: true`) are only visible here, never on the live site.
