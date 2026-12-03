// Rehype plugin: the Markdown in this repository links to other files by relative path
// (`implementations/opencheck.md`, `../CONTRIBUTING.md`). On the site those become the
// matching page where there is one, and the file on GitHub where there is not.
// It also drops any <h1> (every page prints its own title from front matter) and wraps
// tables so a wide one scrolls inside the page on a phone.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { REPO_URL, BRANCH } from './repo.mjs';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const BASE = (process.env.SITE_BASE ?? '/bods-registry').replace(/\/$/, '');

/** Map a repository path (posix, relative to the root) to a site path, or null. */
export function sitePathFor(repoPath) {
  const p = repoPath.replace(/\/$/, '');
  if (p === '' || p === 'README.md') return '/about/';
  if (p === 'CONTRIBUTING.md') return '/contribute/';
  if (p === 'learnings' || p === 'learnings/README.md') return '/learnings/';
  if (p === 'implementations' || p === 'implementations/README.md') return '/implementations/';
  if (p === 'extensions' || p === 'extensions/README.md') return '/extensions/';
  let m = p.match(/^learnings\/(\d{4}-\d{2}-\d{2}-[a-z0-9-]+)\.md$/);
  if (m) return `/learnings/${m[1]}/`;
  m = p.match(/^implementations\/([a-z0-9-]+)\.md$/);
  if (m && m[1] !== 'template') return `/implementations/${m[1]}/`;
  return null;
}

function visit(node, fn, parent) {
  fn(node, parent);
  if (node.children) for (const c of [...node.children]) visit(c, fn, node);
}

export function rewriteRepoLinks() {
  return (tree, file) => {
    const source = file?.path ?? file?.history?.[0];
    const dir = source ? path.dirname(source) : REPO_ROOT;
    visit(tree, (node, parent) => {
      if (node.type !== 'element') return;
      if (node.tagName === 'h1' && parent) {
        parent.children.splice(parent.children.indexOf(node), 1);
        return;
      }
      if (node.tagName === 'table' && parent && !parent.properties?.className?.includes?.('tablewrap')) {
        const i = parent.children.indexOf(node);
        parent.children[i] = { type: 'element', tagName: 'div', properties: { className: ['tablewrap'] }, children: [node] };
        return;
      }
      if (node.tagName !== 'a') return;
      const href = node.properties?.href;
      if (typeof href !== 'string' || /^([a-z]+:|#|\/)/i.test(href)) return;
      const [target, hash] = href.split('#');
      const abs = path.resolve(dir, target);
      const rel = path.relative(REPO_ROOT, abs).split(path.sep).join('/');
      if (rel.startsWith('..')) return;
      const page = sitePathFor(rel);
      const anchor = hash ? `#${hash}` : '';
      if (page) node.properties.href = `${BASE}${page}${anchor}`;
      else {
        const isDir = target.endsWith('/') || (fs.existsSync(abs) && fs.statSync(abs).isDirectory());
        const kind = isDir ? 'tree' : 'blob';
        node.properties.href = `${REPO_URL}/${kind}/${BRANCH}/${rel}${anchor}`;
      }
    });
  };
}
