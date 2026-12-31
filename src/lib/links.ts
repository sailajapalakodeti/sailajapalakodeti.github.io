import { z } from 'astro/zod';
import raw from '../data/links.json';

// Places where I publish outside this site. Shown in the menu, on Home and in the footer.
const result = z
  .array(z.strictObject({ label: z.string().min(1), title: z.string().min(1), text: z.string().min(1), url: z.url() }))
  .safeParse(raw);
if (!result.success) {
  const problems = result.error.issues.map((i) => `  - item ${i.path.join('.')}: ${i.message}`);
  throw new Error(`src/data/links.json is not valid:\n${problems.join('\n')}`);
}
export const links = result.data;
