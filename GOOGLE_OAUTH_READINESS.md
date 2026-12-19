# Google OAuth readiness — MediaPilot

**Status: NOT submitted. Not verified.** Google has not reviewed or verified MediaPilot. This document is a
preparation checklist only. Verification is complete only when Google confirms it in the Google Cloud Console.

Requirements change. Check each item against Google's current documentation (OAuth consent screen and app
verification help, the Google API Services User Data Policy, and the YouTube API Services Terms and Developer
Policies) at the time of submission.

## 1. Public URLs (prepared, not yet live)

| Purpose | URL | Page ready? |
| ------- | --- | ----------- |
| Application homepage | https://mediapilot.esytol.com/ | Built; needs deployment |
| Privacy policy | https://mediapilot.esytol.com/privacy | Built; **blocked on owner decisions** (`OWNER_DECISIONS.md` A, B) |
| Terms of service | https://mediapilot.esytol.com/terms | Built; **blocked on owner decisions** |
| Data deletion | https://mediapilot.esytol.com/data-deletion | Built; **blocked on owner decisions** |
| Contact | https://mediapilot.esytol.com/contact | Built; **blocked on owner decisions** |
| Security | https://mediapilot.esytol.com/security | Built |

None of these resolve yet: the domain is not connected to Vercel and no DNS record exists for
`mediapilot.esytol.com`.

## 2. Homepage requirements

- [x] Publicly accessible, with no login required
- [x] Identifies the app by the same name as the consent screen (**MediaPilot**); the consent-screen app name must match exactly
- [x] Describes what the app does and why it requests Google data
- [x] Links to the Privacy Policy (header, footer and body)
- [ ] Hosted on a domain the owner has verified (see §4)
- [x] Does not imply Google or YouTube endorsement; the footer carries a non-affiliation statement
- [ ] Operator identity shown (placeholder until A1/A2 are resolved)

## 3. Privacy policy requirements

- [x] Hosted on the same domain as the homepage
- [x] Lists each requested scope with what is accessed, why, how it is processed, whether and where it is stored, and sharing
- [x] Limited Use statement referencing the Google API Services User Data Policy
- [x] States that Google user data is not sold, not used for advertising and not used to train generalised AI/ML models
- [x] Describes AI processing accurately (local models; Cloudflare only for public research; no Google data to AI)
- [x] Describes revocation (myaccount.google.com/permissions) and the deletion process
- [x] References the YouTube Terms of Service and the Google Privacy Policy (YouTube API Services requirement)
- [ ] Retention period stated (B1, open)
- [ ] Contact email working (A4, open)
- [ ] Effective date (A7, open)

## 4. Domain verification (owner actions)

1. In **Google Search Console**, add the property `esytol.com` (Domain property, verified by DNS TXT record) or
   the URL-prefix property `https://mediapilot.esytol.com/`. Use an account that is an Owner or Editor of the
   Google Cloud project.
2. Add the TXT record Google gives you at your DNS host (GoDaddy nameservers are currently in use for
   `esytol.com`). Do not change other records.
3. In **Google Cloud Console → Google Auth Platform → Branding**, add `esytol.com` under **Authorized domains**.
4. Set the homepage, privacy policy and terms URLs from §1.

## 5. OAuth consent screen branding (owner actions)

- [ ] App name: `MediaPilot` (must match the website)
- [ ] User support email: the address decided in A3/A4 (must belong to the owner or a Google Group they manage)
- [ ] App logo: optional. Uploading one triggers brand verification; it must be the owner's own logo (the site's mark is an original design)
- [ ] Developer contact email
- [ ] Homepage / privacy / terms links as in §1
- [ ] Publishing status: **In production** (decided 19 Dec 2026); user type External

## 6. Scope justification (for the verification form)

| Scope | Justification text (draft) |
| ----- | -------------------------- |
| `https://www.googleapis.com/auth/youtube.upload` | MediaPilot uploads videos that the channel owner has explicitly approved to the owner's own channel. Every upload is set to private; the owner makes videos public manually in YouTube Studio. No narrower scope permits uploading. |
| `https://www.googleapis.com/auth/youtube.readonly` | Used to read the authenticated channel's ID and title, to confirm the sign-in belongs to the intended channel before any upload, and to check the status of uploaded videos. |
| `https://www.googleapis.com/auth/yt-analytics.readonly` | Used to read YouTube Analytics reports for the owner's own channel, which are shown to the owner as short performance summaries. |

Broader scopes (`youtube`, `youtube.force-ssl`, `youtubepartner`) are deliberately **not** requested and are rejected
by the application. Check how Google classifies these scopes (sensitive or restricted) on the Data Access page of
the Cloud Console. The classification determines the review required.

## 7. Data handling summary (for reviewers)

- The app is operated privately by its owner for channels they manage; there are no public user accounts.
- OAuth tokens are stored locally on the owner's computer (owner-only files, encrypted disk), one per channel.
- Stored data: a connection record (channel ID, title, scopes), upload history (video IDs and titles of uploads),
  a quota ledger and a sign-in state. No analytics datastore.
- No Google data is sent to AI providers. Remote AI (Cloudflare) is used only for public web research.
- No human other than the owner accesses the data.
- Revocation: myaccount.google.com/permissions. Deletion: manual, on request via the privacy email.

## 8. Demo video (owner to record)

Google usually asks for an unlisted YouTube video showing:

- [ ] the app name and the full OAuth consent flow, with the consent screen visible in English and the URL bar showing the OAuth client ID
- [ ] each scope being used: an approved video uploading as **private**; the channel check; an analytics summary
- [ ] the owner making the video public manually in YouTube Studio, not the app

Record it only after the safeguards in `OWNER_DECISIONS.md` B3 are active.

## 9. Verification checklist

- [ ] All `OWNER_DECISIONS.md` blocking items resolved; `npm run check:release` passes
- [ ] Website deployed to production at `https://mediapilot.esytol.com` with valid HTTPS
- [ ] Domain verified in Search Console by a project Owner/Editor
- [ ] Authorized domain added; branding fields and links set
- [ ] Scopes listed on the Data Access page match exactly the three scopes above
- [ ] Scope justifications and demo video prepared
- [ ] YouTube API Services compliance reviewed (Developer Policies storage rules, `OWNER_DECISIONS.md` B6)
- [ ] Submit for verification in the Cloud Console
- [ ] Respond to Google's email requests promptly; do **not** state that the app is verified until Google confirms it
