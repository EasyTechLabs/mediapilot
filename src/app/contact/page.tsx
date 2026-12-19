import Link from "next/link";
import { Owner } from "@/components/Placeholder";
import { pageMeta } from "@/lib/meta";
import { RELEASE_READY, SITE } from "@/lib/site";

export const metadata = pageMeta(
  "/contact",
  "Contact",
  "How to contact the MediaPilot operator about the product, privacy, data deletion or security.",
);

export default function ContactPage() {
  return (
    <>
      <header className="page-hero">
        <div className="container narrow">
          <p className="eyebrow">Contact</p>
          <h1>Get in touch</h1>
          <div className="lede">
            <p>
              Questions about MediaPilot, privacy, data deletion or security are answered by the operator. There is no
              contact form on this website, so nothing you send passes through it.
            </p>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container narrow">
          {!RELEASE_READY && (
            <aside className="notice notice-draft" role="note" aria-label="Draft notice">
              <strong>Contact details awaiting owner confirmation.</strong> Items marked “Owner to confirm” will be
              published before this site goes live.
            </aside>
          )}

          <div className="grid grid-2">
            <div className="card">
              <h2 className="contact-label">General and support</h2>
              <p>
                <Owner field="supportEmail" asEmail />
              </p>
              <p>Product questions, feedback and security reports.</p>
            </div>
            <div className="card">
              <h2 className="contact-label">Privacy and data deletion</h2>
              <p>
                <Owner field="privacyEmail" asEmail />
              </p>
              <p>
                Data requests. See <Link href="/data-deletion">Data Deletion</Link> for what to include.
              </p>
            </div>
          </div>

          <div className="prose" style={{ marginTop: "2.5rem" }}>
            <section aria-labelledby="operator-h">
              <h2 id="operator-h">Operator</h2>
              <ul className="contact-list">
                <li>
                  <span className="contact-label">Product</span>
                  {SITE.name}, a product of {SITE.brand}
                </li>
                <li>
                  <span className="contact-label">Operated by</span>
                  <Owner field="operatorName" />
                </li>
                <li>
                  <span className="contact-label">Legal status of {SITE.brand}</span>
                  <Owner field="brandStatus" />
                </li>
                <li>
                  <span className="contact-label">Address</span>
                  <Owner field="address" />
                </li>
                <li>
                  <span className="contact-label">Jurisdiction</span>
                  <Owner field="jurisdiction" />
                </li>
              </ul>
            </section>

            <section aria-labelledby="website-issues-h">
              <h2 id="website-issues-h">Problems with this website</h2>
              <p>
                The source code of this website is public. You can report a broken link or display problem on its{" "}
                <a href={`${SITE.sourceRepository}/issues`}>GitHub issue tracker</a>. GitHub issues are public, so
                please never include personal information, account details or privacy requests there.
              </p>
            </section>

            <section aria-labelledby="never-h">
              <h2 id="never-h">We will never ask for</h2>
              <p>
                Your Google password, two-step verification codes or OAuth tokens. Anyone asking for these in our name is
                not us.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
