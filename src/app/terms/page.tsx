import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/LegalPage";
import { Owner } from "@/components/Placeholder";
import { pageMeta } from "@/lib/meta";
import { EXTERNAL, SITE } from "@/lib/site";

export const metadata = pageMeta(
  "/terms",
  "Terms of Service",
  "The terms that apply to the MediaPilot website and to use of the MediaPilot application, including its YouTube integration.",
);

const SECTIONS = [
  { id: "about", title: "About these terms" },
  { id: "availability-of-service", title: "Who can use MediaPilot" },
  { id: "acceptable-use", title: "Acceptable use" },
  { id: "accounts", title: "Account responsibility" },
  { id: "your-content", title: "Your content" },
  { id: "third-party-rights", title: "Copyright and third-party rights" },
  { id: "ai-content", title: "AI-generated content" },
  { id: "accuracy", title: "Accuracy" },
  { id: "youtube", title: "YouTube and Google services" },
  { id: "changes-service", title: "Availability and changes" },
  { id: "termination", title: "Suspension and termination" },
  { id: "disclaimers", title: "Disclaimers" },
  { id: "liability", title: "Limitation of liability" },
  { id: "law", title: "Governing law" },
  { id: "changes-terms", title: "Changes to these terms" },
  { id: "contact", title: "Contact" },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      sections={SECTIONS}
      intro={
        <p>
          These terms apply to the MediaPilot website and to anyone using the MediaPilot application. Please read them
          together with our <Link href="/privacy">Privacy Policy</Link>.
        </p>
      }
    >
      <LegalSection id="about" title="1. About these terms">
        <p>
          MediaPilot is presented under the {SITE.brand} brand and operated by <Owner field="operatorName" /> (“we”,
          “us”). By using this website or MediaPilot, you agree to these terms. If you do not agree, please do not use
          them.
        </p>
      </LegalSection>

      <LegalSection id="availability-of-service" title="2. Who can use MediaPilot">
        <p>
          This website is open to everyone. The MediaPilot application is currently operated privately by its owner for
          channels the owner manages, and it is not open for public sign-up. If access is offered to others in future,
          these terms will be updated first, and additional terms may apply.
        </p>
      </LegalSection>

      <LegalSection id="acceptable-use" title="3. Acceptable use">
        <p>You must not use MediaPilot or this website to:</p>
        <ul>
          <li>break any law or regulation, or YouTube&apos;s or Google&apos;s terms and policies;</li>
          <li>create or publish content that infringes anyone&apos;s copyright, trademark, privacy or other rights;</li>
          <li>
            create misleading, deceptive or harmful content, including impersonating real people or presenting
            synthetic media as real without the disclosures the platform requires;
          </li>
          <li>create spam, artificially inflate engagement, or manipulate YouTube&apos;s systems;</li>
          <li>attempt to gain unauthorised access to any system, or interfere with this website or MediaPilot.</li>
        </ul>
      </LegalSection>

      <LegalSection id="accounts" title="4. Account responsibility">
        <p>
          Whoever connects a YouTube channel to MediaPilot must be authorised to manage that channel. That person is
          responsible for the activity on the channel, for keeping their Google account secure, and for every decision
          to approve or publish content. MediaPilot uploads only as private, and making a video public is always the
          channel owner&apos;s own act in YouTube Studio.
        </p>
      </LegalSection>

      <LegalSection id="your-content" title="5. Your content">
        <p>
          You keep ownership of the content you supply to MediaPilot and the content produced for your channel, subject
          to the rights of others in any third-party material and to the terms of the AI models and tools used. We claim
          no ownership of your content.
        </p>
      </LegalSection>

      <LegalSection id="third-party-rights" title="6. Copyright and third-party rights">
        <p>
          MediaPilot keeps a rights and provenance record for each component of a video and blocks publishing until
          rights are recorded as verified. This record is a tool, not legal advice. The channel owner remains
          responsible for confirming that they have the rights needed for everything they publish, including music,
          images, footage, voices and text.
        </p>
        <p>
          If you believe content produced with MediaPilot infringes your rights, contact us using the details below, and
          use YouTube&apos;s own copyright procedures for content on YouTube.
        </p>
      </LegalSection>

      <LegalSection id="ai-content" title="7. AI-generated content">
        <p>
          MediaPilot uses AI models to draft research, plans, scripts, narration and other material. AI output can be
          wrong, incomplete, biased or unoriginal, and it can resemble existing work. Every AI draft must be reviewed by a
          person before use. The channel owner is responsible for following YouTube&apos;s rules on disclosing altered or
          synthetic content.
        </p>
      </LegalSection>

      <LegalSection id="accuracy" title="8. Accuracy">
        <p>
          We aim to keep this website accurate, but it is provided for general information. Capability statuses can
          change; the <Link href="/features">product page</Link> shows the current status. Nothing on this website is
          legal, financial or professional advice.
        </p>
        <p>
          MediaPilot does not guarantee views, subscribers, watch time, monetisation, revenue or any other result.
          Analytics summaries reflect what YouTube reports, which can be delayed or revised.
        </p>
      </LegalSection>

      <LegalSection id="youtube" title="9. YouTube and Google services">
        <p>
          MediaPilot&apos;s YouTube features use YouTube API Services. By connecting a channel, you agree to be bound by
          the <a href={EXTERNAL.youtubeTerms}>YouTube Terms of Service</a>. Google&apos;s{" "}
          <a href={EXTERNAL.googlePrivacy}>Privacy Policy</a> describes how Google handles your information.
        </p>
        <p>
          These features depend on Google. Google may change, limit or withdraw its APIs, quotas or policies, and that
          may affect what MediaPilot can do. MediaPilot is not affiliated with, endorsed by, certified by or verified by
          Google or YouTube.
        </p>
      </LegalSection>

      <LegalSection id="changes-service" title="10. Availability and changes">
        <p>
          MediaPilot is under active development. We may add, change, pause or remove features at any time, and we do
          not promise that this website or MediaPilot will be available without interruption or errors.
        </p>
      </LegalSection>

      <LegalSection id="termination" title="11. Suspension and termination">
        <p>
          We may suspend or end access to MediaPilot if these terms are broken, if required by law or by Google, or to
          protect the service or others. You can stop using MediaPilot at any time and revoke its access to your Google
          account at <a href={EXTERNAL.googlePermissions}>myaccount.google.com/permissions</a>. Stored data is handled as
          described on the <Link href="/data-deletion">Data Deletion</Link> page.
        </p>
      </LegalSection>

      <LegalSection id="disclaimers" title="12. Disclaimers">
        <p>
          To the extent permitted by law, this website and MediaPilot are provided “as is” and “as available”, without
          warranties of any kind, express or implied, including fitness for a particular purpose and non-infringement.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="13. Limitation of liability">
        <p>
          To the extent permitted by law, we are not liable for any indirect, incidental, special or consequential loss,
          or for loss of profits, revenue, data, audience or goodwill, arising from use of this website or MediaPilot.
          Nothing in these terms limits liability that cannot be limited by law.
        </p>
      </LegalSection>

      <LegalSection id="law" title="14. Governing law">
        <p>
          These terms are governed by the laws of <Owner field="jurisdiction" />, and disputes are subject to the courts
          of that jurisdiction, unless the law where you live requires otherwise.
        </p>
      </LegalSection>

      <LegalSection id="changes-terms" title="15. Changes to these terms">
        <p>
          We may update these terms. The effective date at the top of this page will change, and continued use after an
          update means you accept the updated terms.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="16. Contact">
        <p>
          Operator: <Owner field="operatorName" />
          <br />
          Email: <Owner field="supportEmail" asEmail />
          <br />
          Address: <Owner field="address" />
        </p>
      </LegalSection>
    </LegalPage>
  );
}
