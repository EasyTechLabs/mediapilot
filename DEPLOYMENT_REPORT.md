# Deployment report — MediaPilot public website

Report date: 19 December 2026. Stage: **source built and pushed. Not deployed.**

## 1. Repository

| Item | Value |
| ---- | ----- |
| GitHub repository | https://github.com/EasyTechLabs/mediapilot (public, website only) |
| `main` | `1e62221`: `.gitignore` + short README (baseline) |
| `feature/public-website-google-oauth` | `d92ebb0` build tooling → `fe11e80` website → `da83457` docs → the commit that adds this report |
| Pull request | Not opened |
| History | New, independent repository. No history from the private MediaPilot application. No force-push. |

## 2. Build and test results (Node 24.24.0, npm 11.21.3)

| Check | Result |
| ----- | ------ |
| `tsc --noEmit` | Pass |
| `eslint . --max-warnings=0` | Pass |
| `next build` (static export) | Pass: 8 pages + sitemap, robots, OG image, icon; all static |
| `scripts/check-site.mjs` | Pass: 8 routes, 21 internal links/assets, metadata, canonicals, anchors, sitemap, no secrets, internal paths, trackers or external fonts, no verification claims |
| `check:release` | **Fails by design**: 29 owner placeholders remain (see `OWNER_DECISIONS.md`) |
| `npm audit` | 0 vulnerabilities |
| Fresh clone from GitHub → `npm ci` → `npm run check` | Pass |
| Local preview (all routes HTTP 200; unknown route 404) | Pass |
| Visual check | Desktop 1440 px and mobile 390 px (home, privacy, features): no horizontal overflow; navigation collapses to a menu button |

Known notice: ESLint 9 prints an end-of-support notice. ESLint 10 is not yet supported by the plugins in
`eslint-config-next`, and TypeScript 7 is not yet supported by `typescript-eslint`, so ESLint 9 and TypeScript 6
are pinned deliberately.

## 3. Vercel: not connected

Nothing has been created or authorised on Vercel. Next steps (owner, in a browser):

1. Sign in at vercel.com and decide on the plan (Hobby is for non-commercial use; see `OWNER_DECISIONS.md` C5).
2. **Add New → Project → Import Git Repository** and authorise the Vercel GitHub app for the **EasyTechLabs**
   organisation, limited to the `mediapilot` repository only.
3. Project name `mediapilot-public-site`. Framework preset **Next.js**. Root directory `/`. Install and build
   commands come from `vercel.json`. No environment variables are needed.
4. Production branch: `main` (C4). The feature branch then gets a **preview** deployment automatically.
5. Check the preview: every route, mobile layout, response headers (`curl -sI <preview>/privacy`), and the
   build log. Preview URLs are not indexed by search engines.

## 4. Domain and DNS: not changed

- `esytol.com` uses GoDaddy nameservers (`ns57/ns58.domaincontrol.com`).
- `mediapilot.esytol.com` has **no DNS record** today, so adding one will not replace anything.
- When ready: in Vercel → Project → Settings → Domains, add `mediapilot.esytol.com`, then create **exactly the
  record Vercel displays** (normally a CNAME for the subdomain) at GoDaddy. Do not guess values, and do not change
  other records. Vercel then verifies the domain and issues the TLS certificate.

## 5. Production release gate

Deploy to `mediapilot.esytol.com` only when all of the following are true:

- [ ] `OWNER_DECISIONS.md` sections A and B resolved; `npm run check:release` passes
- [ ] Preview reviewed and approved by the owner
- [ ] Feature branch merged to `main` (owner approval)
- [ ] Domain added and DNS record applied (owner approval), SSL issued
- [ ] Live checks: all routes 200 over HTTPS, headers present, sitemap and robots reachable

Then continue with `GOOGLE_OAUTH_READINESS.md` (Search Console, authorized domain, branding, verification).

## 6. Status summary

| Item | Status |
| ---- | ------ |
| Preview URL | None (Vercel not connected) |
| Production URL | Not deployed |
| Domain verification | Not started |
| SSL | Not applicable yet |
| Google OAuth verification | Not submitted; **not verified** |

## 7. Isolation confirmation

The private MediaPilot application was not modified. Its working tree, branch, configuration, database, server
process and OAuth settings were read for fact-finding only, with no writes. No YouTube upload was made and no
OAuth flow was run.
