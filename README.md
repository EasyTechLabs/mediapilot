# MediaPilot — public website

The public product and trust-information website for **MediaPilot** (an EasyTechLabs product), intended for
`https://mediapilot.esytol.com`.

This repository contains **only the website**. It is public. The MediaPilot application itself is private and is
not, and must never be, part of this repository.

## What's here

| Route            | Purpose                                                                 |
| ---------------- | ----------------------------------------------------------------------- |
| `/`              | Homepage: product overview, workflow, safeguards, YouTube integration, FAQ |
| `/features`      | Capability list with an honest status for each item                      |
| `/how-it-works`  | Step-by-step workflow: what the AI prepares vs. what the owner decides   |
| `/privacy`       | Privacy Policy, including Google user data and Limited Use disclosures   |
| `/terms`         | Terms of Service                                                         |
| `/security`      | Verified security practices                                              |
| `/contact`       | Contact details                                                          |
| `/data-deletion` | How to revoke Google access and request deletion                         |

Also generated: `sitemap.xml`, `robots.txt`, an Open Graph image and an SVG favicon.

## Stack

- Next.js 16 (App Router), TypeScript 6, React 19
- **Static export** (`output: "export"`): plain HTML/CSS/JS, no server, database, API routes, forms or cookies
- No analytics, trackers or third-party scripts. Fonts (IBM Plex) are self-hosted by `next/font` at build time
- Plain CSS (`src/app/globals.css`), no UI framework
- Security headers in `vercel.json` (CSP, HSTS, frame denial, etc.)

```
src/
  app/            routes (one folder per page), layout, sitemap, robots, OG image
  components/     header, footer, legal-page layout, placeholders, workflow, badges
  lib/
    site.ts           site identity + OWNER fields (unresolved owner decisions = null)
    capabilities.ts   capability status register (keep truthful)
    routes.ts, meta.ts
scripts/
  build-local.sh  build in an internal-disk workspace (see below)
  check-site.mjs  post-build validation of out/
  serve-out.mjs   local static preview server (127.0.0.1)
```

## Owner details and placeholders

Legal and contact details (operator name, emails, jurisdiction, effective date, retention, etc.) live in
`src/lib/site.ts` → `OWNER`. Any `null` value renders a highlighted **“Owner to confirm”** placeholder and a draft
notice on the legal pages. `npm run check:release` **fails** while any placeholder remains. See
[`OWNER_DECISIONS.md`](OWNER_DECISIONS.md). Never replace a `null` with a guess.

## Local development

Requires Node.js ≥ 20.9 (Node 24 LTS recommended, matching Vercel).

```bash
npm ci
npm run dev            # http://localhost:3000
npm run check          # typecheck + lint + build + site checks
npm run check:release  # also fails on any unresolved owner placeholder
npm run preview        # serve the built out/ on http://127.0.0.1:4321
```

### Working copy on an exFAT drive

The maintainer's working copy lives on an exFAT drive, which cannot hold `node_modules` (no symbolic links) and
creates `._*` AppleDouble files. In that setup, run:

```bash
bash scripts/build-local.sh          # check (default) | build | preview
```

It copies the source (without `.git`, `node_modules`, `._*`) to an internal-disk workspace
(`$MEDIAPILOT_SITE_WORKDIR`, default `~/Builds/mediapilot-public-site`), installs and builds there, and copies back
only `package-lock.json`. `._*` files are git-ignored.

## Deployment

Vercel, connected to this GitHub repository: framework preset Next.js, install `npm ci`, build `npm run build`
(see `vercel.json`). Preview deployments come from feature branches; production from `main`. See
[`DEPLOYMENT_REPORT.md`](DEPLOYMENT_REPORT.md) for status and next steps, and
[`GOOGLE_OAUTH_READINESS.md`](GOOGLE_OAUTH_READINESS.md) for the Google verification checklist.

**Do not deploy to the production domain while `npm run check:release` fails.**

## Content rules

- Describe only what MediaPilot actually does. Use the statuses in `src/lib/capabilities.ts`.
- No claims of Google/YouTube verification, endorsement or certification.
- No fake testimonials, logos, metrics or pricing.
- No internal infrastructure details (hosts, ports, paths, process details) and no credentials.
- Any change to Google scopes, data storage, AI providers or processors must be reflected in `/privacy` first.
