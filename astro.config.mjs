// @ts-check
import { defineConfig } from 'astro/config';
import rehypeBase from './src/lib/rehype-base.mjs';
import rehypeProse from './src/lib/rehype-prose.mjs';

// GitHub Pages serves this site at https://liviubalan114.github.io/Passion-Project/
// If you ever rename the repository, change `base` to match the new name.
const site = 'https://liviubalan114.github.io';
const base = '/Passion-Project';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  markdown: {
    rehypePlugins: [[rehypeBase, { base }], rehypeProse],
    shikiConfig: { theme: 'vitesse-black' },
  },
});
