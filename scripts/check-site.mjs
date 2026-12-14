// A local preflight and a gate before Pages receives any files.
import { readdirSync, readFileSync } from 'node:fs';
import { join, posix } from 'node:path';

const files = new Set(readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter(entry => !entry.isDirectory())
  .map(entry => join(entry.parentPath, entry.name).replaceAll('\\', '/').slice('dist/'.length)));
const errors = [];
for (const name of files) {
  if (/\.pdf$|(^|\/)(?:cv|resume)(?:[._/-]|$)/i.test(name)) errors.push(`Private document or PDF: ${name}`);
  if (/^(?:lily(?:\/|$)|cname$)/i.test(name)) errors.push(`Reserved Pages path: ${name}`);
}
for (const path of ['', 'blog/', 'garden/', 'research/']) {
  if (!files.has(`${path}index.html`)) errors.push(`Missing page: /${path}`);
}

const pages = new Map();
for (const name of files) {
  if (name.endsWith('.html')) pages.set(name, readFileSync(join('dist', name), 'utf8'));
}
for (const [name, html] of pages) {
  // Check the site's own root-relative URLs and anchors, not outbound links.
  for (const [, href] of html.matchAll(/\s(?:href|src)="(\/(?!\/)[^"]*|#[^"]+)"/g)) {
    const url = new URL(href, `https://local.invalid/${name}`);
    const path = decodeURIComponent(url.pathname.slice(1));
    const target = url.pathname.endsWith('/') ? posix.join(path, 'index.html') : path;
    if (!files.has(target)) errors.push(`${name}: broken link ${href}`);
    else if (url.hash && pages.has(target) && !pages.get(target).includes(`id="${decodeURIComponent(url.hash.slice(1))}"`)) {
      errors.push(`${name}: missing anchor ${href}`);
    }
  }
}
if (errors.length) throw new Error(errors.join('\n'));
console.log(`Pages preflight passed: ${pages.size} HTML pages, ${files.size} files.`);
