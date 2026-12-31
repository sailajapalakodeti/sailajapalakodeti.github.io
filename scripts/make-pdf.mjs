// Prints the built /resume/ page to public/ with the Chrome already installed on this computer.
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { preview } from 'astro';
import { resumeHash, HASH_FILE } from './resume-hash.mjs';

const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));
if (!chrome) throw new Error('Google Chrome was not found. Install it, or set CHROME_PATH to its location.');

const output = resolve('public/sailaja-palakodeti-resume.pdf');
const profile = mkdtempSync(join(tmpdir(), 'resume-pdf-'));
const server = await preview({ server: { port: 4399 }, logLevel: 'error' });
try {
  rmSync(output, { force: true });
  // Asynchronous, because the preview server runs in this same process.
  await promisify(execFile)(chrome, [
    '--headless', '--disable-gpu', '--no-first-run', `--user-data-dir=${profile}`,
    '--no-pdf-header-footer', `--print-to-pdf=${output}`, `http://localhost:${server.port}/resume/`,
  ], { timeout: 60_000 });
  if (!existsSync(output)) throw new Error('Chrome did not create the PDF.');
  writeFileSync(HASH_FILE, `${resumeHash()}\n`);
  console.log(`Created ${output}`);
} finally {
  await server.stop();
  rmSync(profile, { recursive: true, force: true });
}
