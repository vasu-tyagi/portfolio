---
title: How this blog works
description: A draft that documents how to publish posts on this site. Set draft to false, or delete this file.
date: 2026-07-02
draft: true
---

This file is a draft. It is visible in local dev only and is excluded from
the built site, the post list, and the RSS feed until `draft: true` is
removed.

## Publishing a post

1. Add a markdown file to `src/content/writing/`. The filename becomes the
   URL slug: `threat-modelling-rag.md` publishes at
   `/writing/threat-modelling-rag`.
2. Give it frontmatter:

```yaml
---
title: Threat modelling a RAG pipeline
description: One or two sentences shown in the list and in the RSS feed.
date: 2026-07-15
---
```

3. Write the post below the frontmatter. Standard markdown works: headings,
   lists, links, images, and code blocks with syntax highlighting.
4. Push. The site rebuilds, the list updates, and the post lands in
   `rss.xml`.

## Notes

- `draft: true` keeps a post out of the published site while you work on it.
- Dates render in ISO form (2026-07-15) and control sort order, newest
  first.
