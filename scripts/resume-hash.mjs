import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

export const HASH_FILE = 'src/data/resume-pdf.sha256';
/** Fingerprint of the resume data, used to detect a PDF that was not regenerated. */
export const resumeHash = () =>
  createHash('sha256').update(readFileSync('src/data/resume.json', 'utf8').replaceAll('\r\n', '\n')).digest('hex');
