# vasu-tyagi.github.io/portfolio

Personal portfolio site. Static, built with Astro, deployed to GitHub Pages
at https://vasu-tyagi.github.io/portfolio/.

## Develop

```bash
npm install
npm run dev        # http://localhost:4321/portfolio/
npm run build      # static output in dist/
npm run preview    # serve the built output locally
```

## Edit content

### Projects

All project cards come from `src/data/projects.yaml`. Each entry has an
`id`, `title`, `tier` (`featured`, `team`, `in-progress`, or `coursework`),
`order`, and the card fields (`problem`, `built`, `stack`, `outcome`,
`links`, `note`). The file is schema-validated at build time, so a typo
fails the build instead of shipping a broken card. Nothing is pulled from
the GitHub API.

The homepage shows a hand-picked selection, chosen by id in
`src/pages/index.astro`.

### Blog posts

Add a markdown file to `src/content/writing/`:

```yaml
---
title: Post title
description: One or two sentences for the list and the RSS feed.
date: 2026-07-15
---
```

The filename becomes the URL slug. `draft: true` keeps a post out of the
built site, the list, and the RSS feed (drafts render in local dev only,
marked as drafts). The feed lives at `/portfolio/rss.xml`.

### External writing links

Add entries to `src/data/external-writing.ts`. While the list is empty the
writing page shows a placeholder.

### Site facts

Name, email, and profile links live in `src/data/site.ts`.

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the
site and publishes it to GitHub Pages. One-time repository setup: in the
GitHub repo settings under Pages, set the source to "GitHub Actions".

The Astro config pins `site: https://vasu-tyagi.github.io` and
`base: /portfolio`, so all links, canonical URLs, the sitemap, and the RSS
feed resolve under the `/portfolio/` sub-path.

## Content rules

Everything published must be real. Team projects and coursework are marked
as such, missing content gets an honest placeholder, and copy follows the
house style: plain professional English, no em dashes.
