/**
 * Lets you write links like /files/job-post.pdf in posts.
 * The site lives under /Passion-Project/ on GitHub Pages, so this plugin
 * adds that prefix to every link or embed that starts with a single "/".
 */
export default function rehypeBase({ base }) {
  const prefix = base.replace(/\/$/, '');
  const ATTRS = ['href', 'src', 'data', 'poster'];
  const fix = (v) =>
    typeof v === 'string' && v.startsWith('/') && !v.startsWith('//') && !v.startsWith(prefix + '/')
      ? prefix + v
      : v;

  return (tree) => {
    const walk = (node) => {
      if (node.type === 'element' && node.properties) {
        for (const a of ATTRS) if (a in node.properties) node.properties[a] = fix(node.properties[a]);
      }
      if (node.type === 'raw' && typeof node.value === 'string') {
        node.value = node.value.replace(
          /(\s(?:href|src|data|poster)=["'])(\/(?!\/)[^"']*)/g,
          (_, attr, path) => attr + fix(path),
        );
      }
      if (node.children) node.children.forEach(walk);
    };
    walk(tree);
  };
}
