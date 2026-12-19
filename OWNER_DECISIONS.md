# Owner decisions register

These items can only be decided by the owner. Until each is resolved, the website shows a visible
**“Owner to confirm”** placeholder, the legal pages carry a draft notice, and `npm run check:release` fails.
**The site must not be deployed to `mediapilot.esytol.com` until every “Blocking” item is resolved.**

To resolve an item, set its value in `src/lib/site.ts` → `OWNER` (or make the content change noted) and update the
status here.

## A. Legal and contact details (blocking)

| #  | Decision | Field in `site.ts` | Shown on | Status |
| -- | -------- | ------------------ | -------- | ------ |
| A1 | Legal operator name (the person or entity legally responsible) | `operatorName` | Privacy, Terms, Contact | **Open** |
| A2 | Legal status of EasyTechLabs: registered entity (give type and registration if you wish to publish it), trading name, or project brand | `brandStatus` | Privacy, Contact | **Open** |
| A3 | Public support email (must be monitored; also used for security reports) | `supportEmail` | Terms, Security, Contact | **Open** |
| A4 | Privacy contact email (may be the same as A3; Google requires a working contact) | `privacyEmail` | Privacy, Data Deletion, Contact | **Open** |
| A5 | Governing law and jurisdiction (provisionally **India**, unconfirmed) | `jurisdiction` | Privacy §12, Terms §14, Contact | **Open** |
| A6 | Business or correspondence address: is one required/desired? If yes, the exact text | `address` | Privacy, Terms, Contact | **Open** (a value of “Not published” is acceptable if you decide so) |
| A7 | Effective date of the Privacy Policy, Terms, Security and Data Deletion pages | `effectiveDate` | All legal pages | **Open** |

## B. Data handling (blocking)

| #  | Decision | Field | Facts found | Status |
| -- | -------- | ----- | ----------- | ------ |
| B1 | Retention period for tokens, connection records, upload history, message records **and local backups** | `retentionPeriod` | No automatic deletion or retention period is implemented. Tokens are kept while connected; records until deleted. Local backups may contain copies. | **Open** |
| B2 | Deletion completion timeframe (for example, “30 days”) | `deletionTimeframe` | Deletion is manual; no automated workflow exists. | **Open** |
| B3 | Confirm that the live MediaPilot instance will have the private-only and upload kill-switch safeguards **active before** any channel is connected | (no field) | The website describes these safeguards. They are implemented and tested, but as of 19 Dec 2026 not yet active in the running instance. No channel is connected and no token exists, so no upload is possible today. | **Open** |
| B4 | Confirm the final Google scope list is exactly `youtube.upload`, `youtube.readonly`, `yt-analytics.readonly` | (no field) | Matches the application's code. Any change requires a Privacy Policy update first. | **Open** (confirm) |
| B5 | Confirm the full list of processors: Google, Cloudflare (public research only), Meta WhatsApp (when enabled), Vercel (website), GitHub (website source) | (no field) | From the code and current configuration. | **Open** (confirm) |
| B6 | YouTube API Services Developer Policies: confirm MediaPilot's storage of API data (connection record, upload history, analytics summaries) meets the policies' refresh and deletion rules, and adjust B1 accordingly | (no field) | Not yet assessed against the current policy text. | **Open** |

## C. Website choices (non-blocking)

| #  | Decision | Current default |
| -- | -------- | --------------- |
| C1 | Keep the “report website problems on GitHub issues” link on `/contact` | Kept, with a warning not to post personal data |
| C2 | Add a licence to this public repository (none means all rights reserved) | No licence |
| C3 | Professional legal review of the Privacy Policy and Terms (they were drafted from the code; they are **not** lawyer-reviewed) | Recommended before production |
| C4 | Production branch on Vercel | `main` |
| C5 | Vercel plan: Hobby is limited to non-commercial use; confirm whether this site needs Pro | Not decided |
| C6 | Analytics/cookies on the website | None (adding any requires a Privacy Policy update) |

## D. Recorded facts used for the policies (from inspection of the application, 19 Dec 2026)

- Scopes requested: exactly `youtube.upload`, `youtube.readonly`, `yt-analytics.readonly`. `youtube`,
  `youtube.force-ssl` and `youtubepartner` are rejected; a token carrying them is discarded.
- Tokens are stored locally on the owner's computer, in owner-only files with one folder per channel, on a
  FileVault-encrypted internal disk. No token file currently exists.
- Local records: connection record (channel ID, title, scopes, time), quota ledger, upload history (channel ID, file
  hash, title, visibility, workflow/approval references, video ID, timestamps, resumable-session reference) and
  sign-in state.
- Uploads always set `privacyStatus: private`. The upload kill switch is off by default. Public release is manual
  in YouTube Studio.
- Analytics are fetched on request and formatted into a text summary by ordinary code, not an AI model. There is no
  analytics datastore. Summaries can be delivered via WhatsApp, which is currently off.
- Remote AI (Cloudflare) is used for public research only; internal content is restricted to local models by a
  software guard. Google data is not sent to any AI provider.
- There is no disconnect or revoke feature in the application; disconnection and deletion are manual.
