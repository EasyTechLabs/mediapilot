import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/LegalPage";
import { Owner } from "@/components/Placeholder";
import { pageMeta } from "@/lib/meta";
import { EXTERNAL, SITE } from "@/lib/site";

export const metadata = pageMeta(
  "/privacy",
  "Privacy Policy",
  "How MediaPilot collects, uses, stores, shares and deletes information, including Google user data obtained through YouTube API Services.",
);

const SECTIONS = [
  { id: "who", title: "Who we are and what this covers" },
  { id: "summary", title: "Summary" },
  { id: "website", title: "Information this website collects" },
  { id: "app-data", title: "Information the MediaPilot application processes" },
  { id: "google-data", title: "Google user data and YouTube API Services" },
  { id: "limited-use", title: "Limited Use of Google user data" },
  { id: "ai", title: "AI processing" },
  { id: "storage", title: "Where information is stored and how it is protected" },
  { id: "sharing", title: "Service providers and sharing" },
  { id: "retention", title: "Retention" },
  { id: "deletion", title: "Disconnecting and deleting data" },
  { id: "rights", title: "Your rights" },
  { id: "children", title: "Children" },
  { id: "changes", title: "Changes to this policy" },
  { id: "contact", title: "Contact" },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={SECTIONS}
      intro={
        <p>
          This policy explains what information MediaPilot handles, why, where it is kept, who it is shared with and
          how to have it deleted. It is written to describe what the software actually does.
        </p>
      }
    >
      <LegalSection id="who" title="1. Who we are and what this covers">
        <p>
          MediaPilot is an AI-assisted media production and channel-management platform, presented under the{" "}
          {SITE.brand} brand. It is operated by <Owner field="operatorName" /> (“we”, “us”). EasyTechLabs is{" "}
          <Owner field="brandStatus" />.
        </p>
        <p>This policy covers two things:</p>
        <ul>
          <li>
            <strong>This website</strong> ({SITE.url}), which provides public information about MediaPilot.
          </li>
          <li>
            <strong>The MediaPilot application</strong>, which the operator runs on their own computer to produce
            content for YouTube channels they manage, including the connection to Google and YouTube.
          </li>
        </ul>
        <p>
          MediaPilot is currently operated privately by its owner for channels the owner manages. It is not open for
          public sign-up, and it has no customer accounts. In practice, the Google user whose data MediaPilot handles is
          the channel owner who connects their own YouTube channel.
        </p>
      </LegalSection>

      <LegalSection id="summary" title="2. Summary">
        <ul>
          <li>This website sets no cookies and runs no analytics, advertising or tracking scripts.</li>
          <li>
            MediaPilot requests exactly three Google permissions: <code>youtube.upload</code>,{" "}
            <code>youtube.readonly</code> and <code>yt-analytics.readonly</code>. It refuses broader permissions.
          </li>
          <li>Google sign-in tokens and YouTube records are stored on the operator&apos;s own computer, not on our website.</li>
          <li>Google user data is never sold, never used for advertising and never sent to an AI provider.</li>
          <li>Uploads are always private. A video is made public only by the owner, manually, in YouTube Studio.</li>
          <li>
            You can revoke access at any time and request deletion. See{" "}
            <Link href="/data-deletion">Data Deletion</Link>.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="website" title="3. Information this website collects">
        <p>
          This website is a set of static pages. It has no accounts, no sign-in, no forms, no cookies and no analytics,
          advertising or third-party tracking scripts. Its fonts are served from this website itself, so your browser
          does not contact a font provider.
        </p>
        <p>
          The website is hosted by Vercel Inc. As with any web host, Vercel&apos;s servers process technical request
          information, such as your IP address, browser type, the page requested and the time, in order to deliver the
          pages and protect the service. We do not use this information to identify or profile visitors.
          Vercel&apos;s handling is described in its own privacy policy.
        </p>
      </LegalSection>

      <LegalSection id="app-data" title="4. Information the MediaPilot application processes">
        <h3>4.1 Google account and YouTube information</h3>
        <p>
          When the owner connects a YouTube channel, MediaPilot receives and keeps the information described in{" "}
          <a href="#google-data">section 5</a>.
        </p>

        <h3>4.2 Content and workflow information</h3>
        <p>
          MediaPilot stores the material it helps produce: research briefs and their sources, content plans, scripts,
          narration, images, draft videos, the rights and provenance record for each component, and a record of each
          approval decision. This information is created by or for the owner and is stored on the owner&apos;s computer.
        </p>

        <h3>4.3 Owner control messages</h3>
        <p>
          MediaPilot can be controlled through WhatsApp, so the owner can review items and give approvals from a phone.
          This integration is currently <strong>switched off</strong>. When it is switched on, the owner&apos;s commands
          and MediaPilot&apos;s replies pass through Meta&apos;s WhatsApp Cloud API. Those replies can include short
          YouTube Analytics summaries (see <a href="#sharing">section 9</a>).
        </p>

        <h3>4.4 Operational records</h3>
        <p>
          MediaPilot keeps local operational logs and audit records, such as which workflow step ran, when and with what
          outcome, so that problems can be diagnosed and decisions traced. It is designed not to write sign-in tokens or
          other secrets to these logs.
        </p>
      </LegalSection>

      <LegalSection id="google-data" title="5. Google user data and YouTube API Services">
        <p>
          MediaPilot uses <strong>YouTube API Services</strong>. By connecting a YouTube channel to MediaPilot, you are
          also subject to the <a href={EXTERNAL.youtubeTerms}>YouTube Terms of Service</a>, and Google&apos;s handling of
          your information is described in the <a href={EXTERNAL.googlePrivacy}>Google Privacy Policy</a>.
        </p>
        <p>
          MediaPilot connects through Google&apos;s OAuth sign-in. Google shows the permissions being requested before
          you grant them. MediaPilot requests exactly the three scopes below. It is built to refuse broader scopes,
          including <code>youtube</code>, <code>youtube.force-ssl</code> and <code>youtubepartner</code>, which would
          allow editing, re-publishing or deleting existing videos. A sign-in that includes any of them is discarded and
          not stored.
        </p>

        <div className="table-wrap">
          <table>
            <caption className="sr-only">How each Google scope is used</caption>
            <thead>
              <tr>
                <th scope="col">Scope</th>
                <th scope="col">What is accessed</th>
                <th scope="col">Why</th>
                <th scope="col">Stored?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  <code>https://www.googleapis.com/auth/youtube.upload</code>
                </th>
                <td>
                  Permission to upload a video file, its title and description, and a thumbnail to the connected
                  channel.
                </td>
                <td>
                  To upload a video the owner has explicitly approved. Every upload is marked <strong>private</strong>.
                </td>
                <td>
                  The YouTube video ID returned by YouTube is kept in a local upload history (see below). The video
                  itself is kept by YouTube.
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <code>https://www.googleapis.com/auth/youtube.readonly</code>
                </th>
                <td>
                  The connected channel&apos;s ID and title, and basic information about the channel&apos;s own videos.
                </td>
                <td>
                  To confirm which channel a sign-in belongs to before any action, and to check the status of uploads.
                </td>
                <td>
                  The channel ID and title, the scopes granted, and when the check was made are kept in a local
                  connection record.
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <code>https://www.googleapis.com/auth/yt-analytics.readonly</code>
                </th>
                <td>YouTube Analytics reports for the owner&apos;s own channel and its videos, such as views.</td>
                <td>To give the owner short summaries of how their channel and videos are performing.</td>
                <td>
                  Reports are fetched when requested and turned into a short text summary for the owner. MediaPilot does
                  not keep a separate analytics database. If a summary is delivered by message, the text may remain in
                  local message records.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>What is stored locally</h3>
        <ul>
          <li>
            <strong>OAuth tokens</strong>: the access and refresh tokens Google issues, so MediaPilot can act for the
            connected channel without asking you to sign in each time. Each channel has its own token in its own folder.
          </li>
          <li>
            <strong>Connection record</strong>: the YouTube channel ID, channel title, the scopes granted and the time
            they were confirmed. It contains no token.
          </li>
          <li>
            <strong>Upload history</strong>: for each upload, the channel ID, a fingerprint (hash) of the video file, the
            title, the visibility (always private), internal workflow and approval references, the YouTube video ID, and
            timestamps.
          </li>
          <li>
            <strong>Quota ledger</strong>: counts of API usage per day, so MediaPilot stays within Google&apos;s limits.
            It contains no personal data.
          </li>
          <li>
            <strong>Sign-in state</strong>: whether the saved sign-in still works, a reason code and a time. It contains
            no token.
          </li>
        </ul>
        <p>
          At the date of this policy, no YouTube channel is connected to MediaPilot, no token is stored, and uploads are
          switched off.
        </p>

        <h3>How Google user data is processed</h3>
        <p>
          Google user data is processed by the MediaPilot application on the operator&apos;s computer. It is used only to
          provide the features described above to the owner who connected the channel. It is not combined with data
          from other sources to profile anyone, and no one other than the operator has access to it.
        </p>
      </LegalSection>

      <LegalSection id="limited-use" title="6. Limited Use of Google user data">
        <p>
          MediaPilot&apos;s use and transfer to any other app of information received from Google APIs will adhere to
          the{" "}
          <a href={EXTERNAL.googleApiUserDataPolicy}>Google API Services User Data Policy</a>, including the Limited Use
          requirements. In particular:
        </p>
        <ul>
          <li>Google user data is used only to provide and improve the user-facing features described in this policy.</li>
          <li>Google user data is not sold.</li>
          <li>
            Google user data is not transferred to anyone, except where necessary to provide those features, to comply
            with applicable law, or as part of a merger or acquisition with notice to you.
          </li>
          <li>Google user data is not used or transferred for advertising, including retargeting or interest-based ads.</li>
          <li>Google user data is not used to determine creditworthiness or for lending purposes.</li>
          <li>
            Google user data is not used to develop, improve or train generalised artificial intelligence or machine
            learning models.
          </li>
          <li>
            No person reads Google user data except the operator, who is the owner of the connected channel, or where
            required for security purposes or by law.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="ai" title="7. AI processing">
        <p>MediaPilot uses AI models in two ways, and the difference matters:</p>
        <ul>
          <li>
            <strong>Local models.</strong> Scripts, content plans, reviews and other internal content are processed by
            AI models that run on the operator&apos;s own computer. That content is not sent to an external AI provider.
          </li>
          <li>
            <strong>A remote AI provider, for public research only.</strong> To research topics, MediaPilot may send
            public information, such as text from public web pages and public advisories, to Cloudflare&apos;s AI
            service. It does not send internal content, scripts or Google user data there.
          </li>
        </ul>
        <p>
          Data obtained from Google and YouTube, including analytics, is <strong>not</strong> sent to any AI provider,
          local or remote. Analytics summaries are produced by ordinary software, not by an AI model. Not all MediaPilot
          processing is local: research on public information can be processed remotely, as described above.
        </p>
      </LegalSection>

      <LegalSection id="storage" title="8. Where information is stored and how it is protected">
        <ul>
          <li>
            Application data, including OAuth tokens and YouTube records, is stored on the operator&apos;s computer, on
            an internal disk protected by full-disk encryption.
          </li>
          <li>
            Token files and YouTube records are stored in folders that only the operator&apos;s user account can read or
            write.
          </li>
          <li>
            Each channel&apos;s sign-in is stored separately, and MediaPilot checks that a sign-in belongs to the
            expected channel before using it.
          </li>
          <li>
            Google user data is not stored on this website, in its source code repository or with its hosting provider.
          </li>
        </ul>
        <p>
          No system is perfectly secure, but we limit what is collected, keep it local and restrict access. More detail
          is on our <Link href="/security">Security</Link> page.
        </p>
      </LegalSection>

      <LegalSection id="sharing" title="9. Service providers and sharing">
        <p>
          We do not sell personal information or Google user data. Information reaches third parties only as follows:
        </p>
        <div className="table-wrap">
          <table>
            <caption className="sr-only">Third-party services</caption>
            <thead>
              <tr>
                <th scope="col">Provider</th>
                <th scope="col">Purpose</th>
                <th scope="col">What it receives</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Google (YouTube Data API, YouTube Analytics API)</th>
                <td>Sign-in, uploads, channel checks and analytics</td>
                <td>Approved videos and their metadata, and API requests made on the owner&apos;s behalf.</td>
              </tr>
              <tr>
                <th scope="row">Cloudflare (AI service)</th>
                <td>Research on public topics</td>
                <td>Public information only. No Google user data and no internal content.</td>
              </tr>
              <tr>
                <th scope="row">Meta (WhatsApp Cloud API), currently switched off</th>
                <td>Owner commands and replies, when enabled</td>
                <td>The owner&apos;s messages and MediaPilot&apos;s replies, which may include short analytics summaries.</td>
              </tr>
              <tr>
                <th scope="row">Vercel</th>
                <td>Hosting this website</td>
                <td>Standard web request information from website visitors. No Google user data.</td>
              </tr>
              <tr>
                <th scope="row">GitHub</th>
                <td>Hosting this website&apos;s public source code</td>
                <td>Website source code only. No personal data or Google user data.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          We may also disclose information where the law requires it, or to protect the rights, safety or security of
          users, the public or MediaPilot.
        </p>
      </LegalSection>

      <LegalSection id="retention" title="10. Retention">
        <p>
          MediaPilot does not currently delete tokens, connection records, upload history or message records
          automatically after a set period. Instead:
        </p>
        <ul>
          <li>
            OAuth tokens are kept while the channel is connected. MediaPilot has no automatic disconnect feature: the
            operator deletes a channel&apos;s token files manually when the channel is disconnected or a deletion request
            is completed.
          </li>
          <li>
            Connection records, upload history and related records are kept until the owner deletes them, or until a
            deletion request is completed.
          </li>
          <li>
            If you revoke MediaPilot&apos;s access in your Google Account, the stored tokens stop working at once, even
            before the files are deleted.
          </li>
        </ul>
        <p>
          Confirmed retention period: <Owner field="retentionPeriod" />.
        </p>
      </LegalSection>

      <LegalSection id="deletion" title="11. Disconnecting and deleting data">
        <p>You can remove MediaPilot&apos;s access and request deletion at any time:</p>
        <ol>
          <li>
            <strong>Revoke access</strong> from your Google Account at{" "}
            <a href={EXTERNAL.googlePermissions}>myaccount.google.com/permissions</a>. Select MediaPilot and remove its
            access.
          </li>
          <li>
            <strong>Request deletion</strong> of stored Google-derived information by contacting us at{" "}
            <Owner field="privacyEmail" asEmail />.
          </li>
        </ol>
        <p>
          The full process, including what is deleted and what may be kept, is described on the{" "}
          <Link href="/data-deletion">Data Deletion</Link> page.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="12. Your rights">
        <p>
          Depending on where you live, you may have the right to ask what personal information we hold about you, to
          correct it, to have it deleted, to withdraw consent and to complain to a data protection authority. If the
          governing law is confirmed as India, this includes rights under the Digital Personal Data Protection Act,
          2023, as they come into effect. Governing law: <Owner field="jurisdiction" />.
        </p>
        <p>
          To exercise any of these rights, contact <Owner field="privacyEmail" asEmail />. We may need to confirm your
          identity before acting on a request.
        </p>
      </LegalSection>

      <LegalSection id="children" title="13. Children">
        <p>
          This website and MediaPilot are not directed at children, and we do not knowingly collect personal information
          from children.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="14. Changes to this policy">
        <p>
          We will update this policy when MediaPilot&apos;s data handling changes, for example if new Google scopes, new
          service providers or new features are added. The effective date at the top of this page will change. Material
          changes affecting Google user data will be made before the new handling begins.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="15. Contact">
        <p>
          Operator: <Owner field="operatorName" />
          <br />
          Privacy contact: <Owner field="privacyEmail" asEmail />
          <br />
          Address: <Owner field="address" />
        </p>
        <p>
          See also our <Link href="/contact">Contact</Link> page.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
