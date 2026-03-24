# SPEC.md — Next.js Master Skills for Claude Code

## Overview

`@claude-code/skills-nextjs` is an npm package that provides 21 comprehensive skill files for Claude Code agents, covering every aspect of Next.js 16 (March 2026) development with the App Router.

## Goal

Transform the complete Next.js documentation (17,655 lines) into a modular, usable skill system that:
1. Auto-loads when Claude Code detects a Next.js project
2. Provides expert-level guidance for every Next.js feature
3. Includes copy-paste production-ready code examples
4. Cross-links related skills for complex tasks

## Design Principles

1. **Self-contained skills** — each skill file can stand alone; no external references needed
2. **Production-ready examples** — all code compiles against Next.js 16
3. **Decision-tree navigation** — CLAUDE.md routes to the right skill instantly
4. **Cross-linked** — skills reference each other (e.g., caching ↔ ISR)
5. **Progressive complexity** — skills ordered: foundation → interaction → production → ecosystem

## Package Structure

```
@claude-code/skills-nextjs/
├── CLAUDE.md              # Master skill — auto-loaded on Next.js project
├── README.md              # Human-readable index + decision tree
├── SPEC.md                # This file
├── package.json           # npm package manifest
└── skills/
    ├── core.md            # App Router fundamentals
    ├── routing.md         # Dynamic routes
    ├── data-fetching.md  # Server Components + fetch
    ├── streaming.md       # Suspense + loading
    ├── mutations.md       # Server Actions
    ├── forms.md          # Forms + Zod
    ├── caching.md         # Cache Components
    ├── route-handlers.md  # API routes
    ├── proxy.md           # proxy.ts + CSP
    ├── auth.md            # Auth + sessions
    ├── security.md        # Security best practices
    ├── styling.md         # Tailwind + CSS Modules
    ├── images-fonts.md   # next/image + next/font
    ├── metadata.md        # Metadata + OG images
    ├── isr.md            # Incremental Static Regeneration
    ├── i18n.md           # Internationalization
    ├── mdx.md            # MDX
    ├── deployment.md      # Deployment guides
    ├── performance.md     # Performance optimization
    ├── testing.md         # Testing setup
    └── advanced.md        # Custom server, instrumentation, PWA
```

## Skill Anatomy

Each skill file follows this structure:

```
# <Skill Name>

## Overview
What it is, when to use it, key APIs.

## Prerequisites
Which other skills are required (linked).

## Step-by-Step Guide
Numbered steps with code blocks.

## Patterns
Composability with other skills.

## Gotchas
Common pitfalls and fixes.

## Code Examples
Full production-ready examples.

## File Templates
Exact stubs to generate.
```

## 21 Skills Coverage

| # | File | Depth | Lines Est. |
|---|------|-------|-----------|
| M | CLAUDE.md | Master index + decision tree | ~200 |
| 1 | core.md | App Router, layout, page, error, loading, not-found | ~300 |
| 2 | routing.md | Dynamic, groups, parallel, intercepted | ~400 |
| 3 | data-fetching.md | Server Components, fetch, ORMs, cache | ~400 |
| 4 | streaming.md | Suspense, loading.js, use() API | ~250 |
| 5 | mutations.md | Server Actions, cookies, redirect | ~300 |
| 6 | forms.md | Forms, Zod, useActionState, useOptimistic | ~400 |
| 7 | caching.md | use cache, cacheLife, cacheTag, PPR | ~350 |
| 8 | route-handlers.md | route.ts, NextRequest/NextResponse | ~300 |
| 9 | proxy.md | proxy.ts, CSP nonce, matcher | ~350 |
| 10 | auth.md | Sessions, DAL, DTOs, Zod | ~600 |
| 11 | security.md | CSP, taint, server-only, IDOR | ~500 |
| 12 | styling.md | Tailwind v4, CSS Modules, CSS-in-JS | ~350 |
| 13 | images-fonts.md | next/image, next/font | ~300 |
| 14 | metadata.md | Metadata API, OG, sitemap | ~400 |
| 15 | isr.md | revalidate, generateStaticParams | ~300 |
| 16 | i18n.md | Accept-Language, dictionaries | ~300 |
| 17 | mdx.md | @next/mdx, MDX pages | ~250 |
| 18 | deployment.md | Docker, Vercel, CI, adapters | ~400 |
| 19 | performance.md | next/dynamic, Turbopack | ~300 |
| 20 | testing.md | Playwright, Vitest, Jest, Cypress | ~300 |
| 21 | advanced.md | Custom server, instrumentation, Draft Mode, PWA | ~400 |

## Publishing

```bash
npm login
npm publish --access public
```

Users install via:
```bash
claude skill install @claude-code/skills-nextjs
```

## Versioning

Based on Next.js 16 (March 2026). Update version + regenerate skills when Next.js releases new major features.

## Content Source

All content derived from the official Next.js documentation (nextjs.md, 17,655 lines, March 2026). Skills are restructured for task-based navigation rather than reference documentation style.
