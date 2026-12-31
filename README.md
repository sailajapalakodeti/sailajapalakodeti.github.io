# Personal website

Source for <https://sailajapalakodeti.github.io>. It is built with [Astro](https://docs.astro.build), which turns Markdown and templates into plain HTML files. GitHub Pages hosts it for free.

If you know .NET: `package.json` is the `.csproj`, `npm` is NuGet, `package-lock.json` is the package lock file, `.astro` files are close to Razor pages, and `dist/` is the publish folder.

**This repository is public.** Anyone can read drafts, deleted text and old versions. Never commit a phone number, street address, password or confidential employer information. Keep source resumes outside this folder, and remove location data from photos first.

## Run locally

Install Node.js 26, then run:

```bash
npm ci          # restore packages (first time, and after dependency changes)
npm run dev     # local site at http://localhost:4321, updates as you type, shows drafts
npm run verify  # type-check, build and check links, exactly as the deployment does
npm run preview # serve the last build, without drafts
```

## Add a post

1. Copy `src/content/blog/sample-post.md` to a new file in the same folder. The file name becomes the address: `redis-caching.md` becomes `/blog/redis-caching/`. Use lowercase letters, numbers and hyphens.
2. Edit the fields at the top, then write below them.
3. Set `draft: false` and push. Nothing else needs editing.

You can also do this on GitHub: open the folder, choose **Add file > Create new file**, paste, and commit to `main`.

| Field | Required | Notes |
|---|---|---|
| `title`, `description`, `date` | Yes | Date is `YYYY-MM-DD`. Put quotes around text that contains a colon |
| `tags` | No | `[C#, Redis]` |
| `draft` | No | `true` keeps it off the live site. If you leave it out, the post is published |
| `relatedVideo` | No | File name of a video, without `.md` |

The Blog link, the RSS feed and "Latest posts" on Home appear with the first published post.

## Add a video

1. Copy `src/content/videos/sample-video.md` to a new file in the same folder.
2. Set `youtubeId` to the 11 characters after `watch?v=` in the YouTube address.
3. Optional: put an image beside the file and add `thumbnail: ./my-video.jpg`.
4. Set `draft: false` and push.

To connect a post and a video, set `relatedVideo` in the post **or** `relatedPost` in the video. One side is enough; both pages will link to each other. If one of them is a draft, no link appears until it is published.

## Change the links to your newsletter or YouTube channel

Edit `src/data/links.json`, here or on GitHub. Each item appears in the menu, on Home and in the footer. To add one, put a comma after the last `}` and add:

```json
{ "label": "YouTube", "title": "Channel name", "text": "What the channel covers.", "url": "https://www.youtube.com/@your-channel" }
```

## Update the resume

The resume and the main Home page text are in `src/data/resume.json`. Dates are `YYYY-MM`. Leave out `end` for a current role.

After every change, regenerate the PDF. This prints the Resume page using Google Chrome on your computer:

```bash
npm run pdf
npm run verify
```

Commit `resume.json`, the PDF in `public/` and `src/data/resume-pdf.sha256` together. The build fails if the PDF is out of date, so edit the resume on your computer rather than on GitHub.

If your name or headline changes, also replace the link preview image, `public/og.png` (1200x630).

## Deploy

Push to `main`. GitHub Actions runs `npm run verify` and publishes the result, usually within a few minutes. Progress is on the repository's **Actions** tab.

## When a build fails

**The previous version of the site stays live**, so there is no rush.

1. Open **Actions**, choose the failed run, then the red step. The message is near the end.
2. Run `npm run verify` locally to see the same message.

| Message | Fix |
|---|---|
| `data does not match collection schema` | A field is missing, misspelled or has the wrong type. The message names the file and field |
| `does not match a file in src/content/...` | `relatedVideo` or `relatedPost` names a file that does not exist |
| `resume.json is not valid`, `links.json is not valid` | Fix the field it names |
| `contains a [[TODO marker` | Fill in the missing text |
| `broken link` | Fix the address. Internal links look like `/blog/my-post/` |
| `The resume PDF is out of date` | Run `npm run pdf` and commit the changed files |

To undo a change, run `git revert <commit>` and push.

## Update dependencies

A few times a year is enough. The live site is static files, so an old version keeps working.

```bash
npm outdated
npm update            # minor and patch updates
npx @astrojs/upgrade  # new major Astro version; read its upgrade guide first
npm run verify
```

Look through the site with `npm run dev`, then commit `package.json` and `package-lock.json`. Keep the Node version the same in `.nvmrc`, `package.json` and `.github/workflows/deploy.yml`, and use even-numbered versions only.

| Package | Why it is here |
|---|---|
| `astro` | Builds the site |
| `@astrojs/rss`, `@astrojs/sitemap` | RSS feed and sitemap |
| `@astrojs/check`, `typescript` | Type-checking in `npm run verify` |

## Add a custom domain later (optional, costs money)

1. Buy a domain and follow [GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) to add its DNS records and set it under **Settings > Pages**. A `CNAME` file is not needed.
2. Replace `https://sailajapalakodeti.github.io` in `astro.config.mjs`, `public/robots.txt` and `scripts/check-site.mjs`.
3. Run `npm run pdf`, because the PDF shows the site address, then push.
