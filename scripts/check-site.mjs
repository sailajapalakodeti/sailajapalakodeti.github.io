// Checks the built site: no TODO markers, no broken internal links, and a PDF that matches the resume.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { resumeHash, HASH_FILE } from './resume-hash.mjs';

const dist = 'dist';
const site = 'https://sailajapalakodeti.github.io';
const errors = [];
const files = readdirSync(dist, { recursive: true })
  .map((f) => join(dist, f))
  .filter((f) => statSync(f).isFile());
const text = new Map(
  files.filter((f) => /\.(html|xml|txt|js|css|svg|json)$/.test(f)).map((f) => [f, readFileSync(f, 'utf8')]),
);

for (const [file, body] of text) {
  if (body.includes('[[TODO')) errors.push(`${relative(dist, file)}: contains a [[TODO marker`);
}

const decode = (s) => s.replaceAll('&amp;', '&').replaceAll('&#38;', '&');
for (const [file, html] of text) {
  if (!file.endsWith('.html')) continue;
  const page = new URL(relative(dist, file).replace(/index\.html$/, ''), `${site}/`);
  // Ignore code samples and inline scripts; their text is not markup.
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, (s) => s.slice(0, s.indexOf('>') + 1));
  for (const [, , value] of markup.matchAll(/<[a-z][^>]*?\s(href|src)="([^"]*)"/gi)) {
    const url = new URL(decode(value), page);
    if (url.origin !== site) continue;
    let target = join(dist, decodeURIComponent(url.pathname));
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
    if (!existsSync(target)) {
      errors.push(`${relative(dist, file)}: broken link ${value}`);
    } else if (url.hash && target.endsWith('.html')) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (!text.get(target).includes(`id="${id}"`)) errors.push(`${relative(dist, file)}: no element with id "${id}" for ${value}`);
    }
  }
}

if (!existsSync(HASH_FILE) || readFileSync(HASH_FILE, 'utf8').trim() !== resumeHash()) {
  errors.push('The resume PDF is out of date. Run "npm run pdf" and commit the changed files.');
}

if (errors.length) {
  console.error(`\nSite check failed:\n${errors.map((e) => `  - ${e}`).join('\n')}\n`);
  process.exit(1);
}
console.log(`Site check passed (${files.filter((f) => f.endsWith('.html')).length} pages).`);
