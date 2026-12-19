import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/LegalPage";
import { Owner } from "@/components/Placeholder";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "/security",
  "Security",
  "The security practices MediaPilot actually follows: least-privilege Google permissions, private-only uploads, local owner-only storage and human approval.",
);

const SECTIONS = [
  { id: "approach", title: "Our approach" },
  { id: "permissions", title: "Least-privilege Google permissions" },
  { id: "publishing", title: "Publishing safeguards" },
  { id: "storage", title: "Credential and data storage" },
  { id: "ai", title: "AI data boundaries" },
  { id: "access", title: "Access to MediaPilot" },
  { id: "website", title: "This website" },
  { id: "not-claimed", title: "What we do not claim" },
  { id: "report", title: "Reporting a security issue" },
];

export default function SecurityPage() {
  return (
    <LegalPage
      title="Security"
      sections={SECTIONS}
      intro={
        <p>
          This page describes the security practices MediaPilot actually uses. We describe only what has been built and
          checked, and we leave out details that would help an attacker.
        </p>
      }
    >
      <LegalSection id="approach" title="1. Our approach">
        <p>
          MediaPilot is built on a few principles: ask for as little access as possible, keep data on the owner&apos;s
          own computer, require a human decision before anything reaches an audience, and fail safe when something is
          unclear.
        </p>
      </LegalSection>

      <LegalSection id="permissions" title="2. Least-privilege Google permissions">
        <ul>
          <li>
            MediaPilot requests only <code>youtube.upload</code>, <code>youtube.readonly</code> and{" "}
            <code>yt-analytics.readonly</code>.
          </li>
          <li>
            It is built to reject broader scopes (<code>youtube</code>, <code>youtube.force-ssl</code>,{" "}
            <code>youtubepartner</code>). A sign-in that includes one is discarded rather than stored.
          </li>
          <li>A sign-in missing a required scope is also refused, so MediaPilot never runs with an unexpected set of permissions.</li>
          <li>When Google stops accepting a saved sign-in, MediaPilot stops YouTube activity and alerts the owner to reconnect.</li>
        </ul>
      </LegalSection>

      <LegalSection id="publishing" title="3. Publishing safeguards">
        <ul>
          <li>Uploads are switched off by default and need a deliberate owner action to switch on.</li>
          <li>
            Every upload explicitly sets the video to <strong>private</strong>. This is enforced at several separate
            points in the software, not just one.
          </li>
          <li>
            The permissions MediaPilot holds do not allow it to change an existing video&apos;s visibility. Making a video
            public is done by the owner in YouTube Studio.
          </li>
          <li>An upload requires an owner approval bound to the exact video file. A changed file needs a new approval.</li>
          <li>A video cannot move forward until the rights for each of its components are recorded as verified.</li>
        </ul>
      </LegalSection>

      <LegalSection id="storage" title="4. Credential and data storage">
        <ul>
          <li>Google OAuth tokens are stored on the owner&apos;s computer, never on this website or in its code repository.</li>
          <li>Token files and YouTube records are restricted to the owner&apos;s user account.</li>
          <li>The computer&apos;s internal disk, where this data is kept, uses full-disk encryption.</li>
          <li>
            Each channel&apos;s sign-in is stored separately and checked against the expected channel before use. A
            sign-in for the wrong channel is discarded.
          </li>
          <li>MediaPilot is designed so that tokens and other secrets are not written to its logs or error messages.</li>
        </ul>
      </LegalSection>

      <LegalSection id="ai" title="5. AI data boundaries">
        <ul>
          <li>Google and YouTube data is not sent to any AI provider.</li>
          <li>
            Internal content, such as scripts and content plans, is restricted to AI models running on the owner&apos;s
            computer. The software refuses to send it to a remote provider.
          </li>
          <li>A remote AI provider is used only for research on public information.</li>
        </ul>
      </LegalSection>

      <LegalSection id="access" title="6. Access to MediaPilot">
        <p>
          MediaPilot&apos;s control dashboard is not part of this website and is not offered as a public web service.
          Access to it requires the owner&apos;s sign-in.
        </p>
      </LegalSection>

      <LegalSection id="website" title="7. This website">
        <ul>
          <li>The website is a set of static pages, with no server-side application, database, accounts or forms.</li>
          <li>It sets no cookies and loads no third-party scripts, analytics or trackers.</li>
          <li>
            It is served over HTTPS with security headers, including a Content Security Policy, HSTS and protection
            against being embedded in other sites.
          </li>
          <li>Its source code is public and contains no credentials.</li>
        </ul>
      </LegalSection>

      <LegalSection id="not-claimed" title="8. What we do not claim">
        <p>
          MediaPilot holds no security certification (such as ISO 27001 or SOC 2) and has not been independently
          audited. MediaPilot has not been verified by Google. We will update this page if that changes.
        </p>
      </LegalSection>

      <LegalSection id="report" title="9. Reporting a security issue">
        <p>
          If you believe you have found a security problem in this website or MediaPilot, please email{" "}
          <Owner field="supportEmail" asEmail /> with the details. Please do not post it publicly, and do not access,
          change or delete data that is not yours while investigating. We will acknowledge genuine reports and work to
          fix confirmed issues.
        </p>
        <p>
          For privacy requests, see the <Link href="/privacy">Privacy Policy</Link> and{" "}
          <Link href="/data-deletion">Data Deletion</Link> pages.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
