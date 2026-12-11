# ayush987goyal.dev

Personal home for **Ayush Goyal** (Staff Software Engineer at Google, WCA `2014GOYA01`) — a scroll-driven *One day in Bengaluru* (`09:00 → 23:45`) site paired with Staff-level case studies, WCA speedcubing records, game-night PWAs, and technical writing.

## Stack

- **Framework:** Astro + TypeScript (strict)
- **Styling:** Tailwind CSS v4 + unified editorial tokens + self-hosted `Newsreader Variable`, `Inter Variable`, & `JetBrains Mono Variable`
- **Analytics:** Vercel Web Analytics (`@vercel/analytics/astro`), with optional Cloudflare Web Analytics via `PUBLIC_CF_ANALYTICS_TOKEN`
- **Live & Reproducible Data:**
  - Build-time fetch from the official WCA REST API (`2014GOYA01`) with automatic fallback to `src/data/wca-snapshot.json`
  - Side-project commit-hour histogram in `src/data/commits-snapshot.json`, refreshable via `node scripts/refresh-commits.mjs`
- **Writing:** MDX Content Collection under `src/content/writing/` (with `/writing`, `/writing/[slug]`, and `/rss.xml`)

## Local Development

```bash
npm install
npm run dev
```

Production build check:

```bash
npm run build
npm run preview
```

Refresh side-project commit hours from GitHub:

```bash
node scripts/refresh-commits.mjs
```

## Adding Writing

Drop any `.md` or `.mdx` file into `src/content/writing/` with frontmatter:

```yaml
---
title: "My Essay Title"
description: "One-line summary."
publishedAt: 2026-12-11
draft: false
tags: ["engineering"]
---
```

Published posts automatically appear on `/`, `/writing`, `/rss.xml`, and the site-wide `⌘K` command palette.
