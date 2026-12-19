import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/LegalPage";
import { Owner } from "@/components/Placeholder";
import { pageMeta } from "@/lib/meta";
import { EXTERNAL } from "@/lib/site";

export const metadata = pageMeta(
  "/data-deletion",
  "Data Deletion",
  "How to disconnect YouTube, revoke MediaPilot's Google permissions and request deletion of stored Google-derived information.",
);

const SECTIONS = [
  { id: "overview", title: "Overview" },
  { id: "revoke", title: "Revoke Google access" },
  { id: "request", title: "Request deletion of stored data" },
  { id: "what-deleted", title: "What is deleted" },
  { id: "what-kept", title: "What may be kept" },
  { id: "youtube-content", title: "Videos on YouTube" },
  { id: "timeframe", title: "Process and timeframe" },
  { id: "contact", title: "Contact" },
];

export default function DataDeletionPage() {
  return (
    <LegalPage
      title="Data Deletion"
      sections={SECTIONS}
      intro={
        <p>
          How to disconnect your YouTube channel from MediaPilot, remove its Google permissions, and have the information
          it stored deleted.
        </p>
      }
    >
      <LegalSection id="overview" title="1. Overview">
        <p>There are two separate steps, and you can do either or both:</p>
        <ol>
          <li>
            <strong>Revoke access</strong> in your Google Account. This takes effect immediately and stops MediaPilot from
            using your account.
          </li>
          <li>
            <strong>Request deletion</strong> of the information MediaPilot has already stored. MediaPilot has no
            automatic deletion feature, so deletion is done manually by the operator when you ask.
          </li>
        </ol>
      </LegalSection>

      <LegalSection id="revoke" title="2. Revoke Google access">
        <ol>
          <li>
            Go to <a href={EXTERNAL.googlePermissions}>myaccount.google.com/permissions</a> and sign in to the Google
            account that owns the connected YouTube channel.
          </li>
          <li>Under third-party apps and services, find MediaPilot.</li>
          <li>Choose to remove all of its access.</li>
        </ol>
        <p>
          Once access is revoked, any token MediaPilot holds stops working, and it can no longer upload to your channel
          or read your channel data or analytics.
        </p>
      </LegalSection>

      <LegalSection id="request" title="3. Request deletion of stored data">
        <p>
          Email <Owner field="privacyEmail" asEmail /> with the subject line <strong>“MediaPilot data deletion request”</strong>{" "}
          and include:
        </p>
        <ul>
          <li>the YouTube channel name and, if you know it, the channel ID (it starts with “UC”);</li>
          <li>the email address of the Google account that connected the channel;</li>
          <li>whether you also want to stop using MediaPilot.</li>
        </ul>
        <p>
          Please do not send passwords, sign-in codes or tokens. We will never ask for them. To protect your data, we may
          ask you to confirm that you control the channel before deleting anything.
        </p>
      </LegalSection>

      <LegalSection id="what-deleted" title="4. What is deleted">
        <p>When a deletion request is completed, the operator deletes the following for your channel:</p>
        <ul>
          <li>the stored Google OAuth tokens (access and refresh tokens) and their folder;</li>
          <li>the connection record (channel ID, channel title, granted scopes, timestamps);</li>
          <li>upload history entries for your channel (file fingerprints, titles, video IDs, timestamps);</li>
          <li>the saved sign-in state for your channel;</li>
          <li>analytics summaries for your channel held in local message records, where they can be identified.</li>
        </ul>
        <p>Where possible, the operator will also revoke the token with Google as part of deletion.</p>
      </LegalSection>

      <LegalSection id="what-kept" title="5. What may be kept">
        <ul>
          <li>
            <strong>Daily API usage counts</strong> (the quota ledger), which contain no personal data and no channel
            content.
          </li>
          <li>
            <strong>Local backups</strong> made by MediaPilot may hold copies of records until they are deleted or
            replaced. Backup handling: <Owner field="retentionPeriod" />.
          </li>
          <li>
            <strong>Records needed for security or legal reasons</strong>, such as a record that a deletion request was
            received and completed, only where needed and only for as long as needed.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="youtube-content" title="6. Videos on YouTube">
        <p>
          Videos uploaded to your channel belong to your channel and are kept by YouTube, not by MediaPilot. MediaPilot
          cannot delete them, because it does not hold that permission. To delete a video, use{" "}
          <a href={EXTERNAL.youtubeStudio}>YouTube Studio</a>.
        </p>
      </LegalSection>

      <LegalSection id="timeframe" title="7. Process and timeframe">
        <ol>
          <li>We acknowledge your request.</li>
          <li>We confirm that you control the channel, if needed.</li>
          <li>The operator deletes the data listed above and revokes the token where possible.</li>
          <li>We confirm completion to you by email.</li>
        </ol>
        <p>
          Deletion is completed within <Owner field="deletionTimeframe" /> of confirming the request.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="8. Contact">
        <p>
          Privacy and deletion requests: <Owner field="privacyEmail" asEmail />. See also the{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
