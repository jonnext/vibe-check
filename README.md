# Vibe Check

Positioning analysis for micro SaaS founders. Drop in your URL, get a report on whether your landing page actually communicates what makes you different in your niche.

This repo is the marketing landing page. The product itself comes later — the page exists to validate demand.

## Stack

- **Next.js 16** (App Router, React 19, Turbopack)
- **Tailwind CSS 4** with `@theme` tokens
- **shadcn/ui** (`base-nova` preset, Base UI primitives, Lucide icons)
- **TypeScript** strict
- **ESLint** (`eslint-config-next`) + **Prettier** with `prettier-plugin-tailwindcss`
- **Vercel** for hosting

### Why this stack

The brief asked for "a real, opinionated stack" with Next.js 15 + Tailwind + shadcn/ui as the default. We took the default and bumped to Next 16, which is the current major and ships Turbopack as the default builder — same mental model, faster builds. Astro was the only serious alternative for a fully static page; we kept Next because the next milestones (lead capture, mock report demo) will want server functions and route handlers, and switching frameworks later would be churn.

## Getting started

Install dependencies and start the dev server:

```bash
pnpm install
pnpm dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

## Scripts

| Script              | What it does                        |
| ------------------- | ----------------------------------- |
| `pnpm dev`          | Local dev server with HMR           |
| `pnpm build`        | Production build (static prerender) |
| `pnpm start`        | Serve the production build          |
| `pnpm lint`         | ESLint                              |
| `pnpm typecheck`    | `tsc --noEmit`                      |
| `pnpm format`       | Prettier write                      |
| `pnpm format:check` | Prettier check (use in CI)          |

## Project layout

```
src/
  app/
    layout.tsx        Root layout, fonts, metadata
    page.tsx          Landing page (placeholder hero)
    globals.css       Tailwind + shadcn theme tokens
  components/
    ui/               shadcn-installed primitives
  lib/
    utils.ts          cn() class merger
```

## Adding shadcn components

```bash
pnpm dlx shadcn@latest add <component>
```

## Deploying

Pushes to `main` deploy to production via Vercel's GitHub integration.

```bash
# preview deploy from a feature branch
vercel deploy

# manual production deploy
vercel deploy --prod
```
