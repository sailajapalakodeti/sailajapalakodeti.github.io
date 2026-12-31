import { z } from 'astro/zod';
import raw from '../data/resume.json';

const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use YYYY-MM, for example 2026-09');

// strictObject rejects unknown fields, so a typo fails the build.
const schema = z.strictObject({
  name: z.string(),
  headline: z.string(),
  location: z.string().optional(),
  linkedin: z.url(),
  github: z.url().optional(),
  intro: z.string(),
  highlights: z.array(z.strictObject({ title: z.string(), text: z.string() })).max(3),
  summary: z.string(),
  experience: z.array(
    z.strictObject({
      company: z.string(),
      roles: z.array(
        z.strictObject({
          title: z.string(),
          location: z.string().optional(),
          start: month,
          end: month.optional(),
          bullets: z.array(z.string()),
        }),
      ),
    }),
  ),
  skills: z.array(z.strictObject({ group: z.string(), items: z.array(z.string()) })),
  education: z.array(z.strictObject({ school: z.string(), award: z.string(), years: z.string() })),
  certifications: z.array(z.string()),
});

const result = schema.safeParse(raw);
if (!result.success) {
  const problems = result.error.issues.map((i) => `  - ${i.path.join('.')}: ${i.message}`);
  throw new Error(`src/data/resume.json is not valid:\n${problems.join('\n')}`);
}

export const resume = result.data;
export const pdfPath = '/sailaja-palakodeti-resume.pdf';

/** "2026-09" becomes "Sep 2026"; a missing end date becomes "Present". */
export function formatMonth(value?: string): string {
  if (!value) return 'Present';
  return new Date(`${value}-01T00:00:00Z`).toLocaleDateString('en-CA', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).replace('.', '');
}
