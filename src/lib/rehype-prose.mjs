/**
 * Small upgrades to how posts render:
 *  - "> [!DECISION]" style blockquotes become labelled callout boxes
 *  - an image on its own line becomes a figure; its "title" becomes the caption
 *  - tables get a wrapper so they can scroll sideways on phones
 *  - links to other websites open in a new tab and get a ↗ marker
 */

const CALLOUTS = {
  NOTE: 'Note',
  TIP: 'Tip',
  INSIGHT: 'Insight',
  DECISION: 'Decision',
  CHALLENGE: 'Challenge',
  GROWTH: 'Growth',
  REFLECTION: 'Reflection',
  NEXT: 'Next step',
  IMPORTANT: 'Important',
  WARNING: 'Warning',
  CAUTION: 'Caution',
};

const isWhitespace = (n) => n.type === 'text' && !n.value.trim();
const el = (tagName, className, children = []) => ({
  type: 'element',
  tagName,
  properties: className ? { className: [].concat(className) } : {},
  children,
});

function imageTitle(img) {
  const p = img.properties || {};
  if (p.title) return String(p.title);
  // Astro may already have moved the attributes into its own image marker
  for (const [k, v] of Object.entries(p)) {
    if (k.startsWith('__ASTRO_IMAGE') && typeof v === 'string') {
      try {
        const t = JSON.parse(v).title;
        if (t) return String(t);
      } catch {}
    }
  }
  return '';
}

export default function rehypeProse() {
  return (tree) => {
    const walk = (node) => {
      if (!node.children) return;

      node.children = node.children.map((child) => {
        if (child.type !== 'element') return child;

        // 1. Callouts
        if (child.tagName === 'blockquote') {
          const p = child.children.find((c) => c.type === 'element');
          const first = p && p.tagName === 'p' ? p.children[0] : null;
          const m = first && first.type === 'text' ? first.value.match(/^\[!(\w+)\][ \t]*\n?/) : null;
          if (m) {
            const kind = m[1].toUpperCase();
            first.value = first.value.slice(m[0].length);
            if (!first.value) p.children.shift();
            if (p.children[0]?.tagName === 'br') p.children.shift();
            if (!p.children.length) child.children.splice(child.children.indexOf(p), 1);
            const label = CALLOUTS[kind] ?? kind.charAt(0) + kind.slice(1).toLowerCase();
            return el('aside', ['callout', `callout--${kind.toLowerCase()}`], [
              el('p', 'callout__label', [{ type: 'text', value: label }]),
              ...child.children,
            ]);
          }
        }

        // 2. Lone image -> figure
        if (child.tagName === 'p') {
          const real = child.children.filter((c) => !isWhitespace(c));
          if (real.length === 1 && real[0].type === 'element' && real[0].tagName === 'img') {
            const caption = imageTitle(real[0]);
            const kids = [real[0]];
            if (caption) kids.push(el('figcaption', null, [{ type: 'text', value: caption }]));
            return el('figure', 'figure', kids);
          }
        }

        // 3. Tables scroll on small screens
        const parentClasses = [].concat(node.properties?.className || []);
        if (child.tagName === 'table' && !parentClasses.includes('table-wrap')) {
          return el('div', 'table-wrap', [child]);
        }

        // 4. External links
        if (child.tagName === 'a') {
          const href = String(child.properties?.href || '');
          if (/^https?:\/\//.test(href)) {
            child.properties.target = '_blank';
            child.properties.rel = 'noopener noreferrer';
            child.properties.className = [].concat(child.properties.className || [], 'ext');
          }
        }
        return child;
      });

      node.children.forEach(walk);
    };
    walk(tree);
  };
}
