import type { Metadata } from "next";
import Link from "next/link";
import { WorkflowRail } from "@/components/Workflow";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const FAQ = [
  {
    q: "Is MediaPilot fully autonomous?",
    a: (
      <p>
        No. MediaPilot automates preparation work: research, drafting and assembly. Every significant step waits for
        an explicit decision by the channel owner. Nothing becomes public without the owner making it public
        themselves in YouTube Studio.
      </p>
    ),
  },
  {
    q: "Can I sign up and use MediaPilot?",
    a: (
      <p>
        Not at present. MediaPilot is operated privately by its owner for channels the owner manages, and it is not
        open for public sign-up. This website explains how it works and how it handles data.
      </p>
    ),
  },
  {
    q: "What does MediaPilot do with my YouTube account?",
    a: (
      <p>
        When the owner connects a channel, MediaPilot asks Google for three narrowly scoped permissions: upload
        videos, read basic channel information and read YouTube Analytics reports. It refuses broader permissions
        that would allow it to edit, re-publish or delete existing videos. The full details are in the{" "}
        <Link href="/privacy#google-data">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    q: "Does MediaPilot publish videos publicly?",
    a: (
      <p>
        No. When uploads are switched on, every upload is sent to YouTube as <strong>private</strong>. The owner
        reviews the video and, if they choose, makes it public manually in YouTube Studio. MediaPilot does not
        schedule public releases.
      </p>
    ),
  },
  {
    q: "Is my YouTube data sent to AI providers?",
    a: (
      <p>
        No. Data obtained from Google and YouTube is not sent to any AI provider. A remote AI service is used only
        for research on public information; scripts and other internal content are processed by models running on
        the owner&apos;s own computer.
      </p>
    ),
  },
  {
    q: "Does MediaPilot guarantee views, subscribers or revenue?",
    a: (
      <p>
        No. MediaPilot is a production and workflow tool. It makes no promise about audience growth, monetisation or
        income, and it is not endorsed by YouTube or Google.
      </p>
    ),
  },
  {
    q: "How do I remove MediaPilot's access to my Google account?",
    a: (
      <p>
        You can revoke access at any time from your Google Account&apos;s third-party connections page, and you can
        ask for stored data to be deleted. See <Link href="/data-deletion">Data Deletion</Link> for the steps.
      </p>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div className="hero-fade">
            <p className="eyebrow">MediaPilot by {SITE.brand}</p>
            <h1 id="hero-title">
              AI does the groundwork. <span className="accent">You make every call.</span>
            </h1>
            <p className="lede">
              MediaPilot is an owner-controlled AI media production platform. It helps research, plan and prepare
              videos for a YouTube channel, and it keeps every approval, and every decision to publish, with the
              channel owner.
            </p>
            <div className="actions">
              <Link className="btn btn-primary" href="/how-it-works">
                See how it works
              </Link>
              <Link className="btn btn-ghost" href="/privacy">
                How we handle data
              </Link>
            </div>
          </div>

          <div className="hero-fade-2 hero-console" aria-hidden="true">
            <div className="console">
              <div className="console-bar">
                <span className="console-dots">
                  <span />
                  <span />
                  <span />
                </span>
                <span>example workflow</span>
              </div>
              <ul>
                <li>
                  <span className="tick">✓</span>
                  <span>Research brief with sources</span>
                  <span className="tag">AI-assisted</span>
                </li>
                <li>
                  <span className="tick">✓</span>
                  <span>Script reviewed by owner</span>
                  <span className="tag">owner</span>
                </li>
                <li>
                  <span className="tick">✓</span>
                  <span>Rights verified per component</span>
                  <span className="tag">register</span>
                </li>
                <li>
                  <span className="wait">◷</span>
                  <span>Awaiting owner approval</span>
                  <span className="tag">owner</span>
                </li>
                <li>
                  <span className="lock">⊘</span>
                  <span>Upload as private</span>
                  <span className="tag">blocked</span>
                </li>
              </ul>
              <div className="console-foot">Illustration only. Nothing moves forward without an owner decision.</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product overview */}
      <section className="section" aria-labelledby="overview-title">
        <div className="container split">
          <div>
            <p className="eyebrow">What it is</p>
            <h2 id="overview-title">A production workflow, not an autopilot</h2>
          </div>
          <div>
            <p>
              Making a good video involves research, writing, narration, editing, rights checks and publishing, and
              each needs care. MediaPilot breaks this into clear, reviewable stages. AI models do the preparation; the
              channel owner reviews it, approves it and decides what reaches the audience.
            </p>
            <p>
              Each channel has its own profile, its own rules and its own YouTube connection. A record of approvals,
              sources and rights is kept for every video.
            </p>
            <p>
              <Link href="/features">See every capability and its current status →</Link>
            </p>
          </div>
        </div>
      </section>

      {/* 3. Workflow */}
      <section className="section section-alt" aria-labelledby="workflow-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How it works</p>
            <h2 id="workflow-title">Research → Plan → Create → Review → Approve → Publish → Analyse</h2>
            <p>
              Steps marked with a teal edge are decisions only the owner can make. AI-assisted steps prepare material
              for those decisions; they never take them.
            </p>
          </div>
          <WorkflowRail />
        </div>
      </section>

      {/* 4. Features */}
      <section className="section" aria-labelledby="features-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Capabilities</p>
            <h2 id="features-title">Built for careful, channel-specific production</h2>
            <p>
              MediaPilot is under active development. Some capabilities are in use, and others are built but not yet
              switched on. The <Link href="/features">product page</Link> shows the current status of each.
            </p>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <div className="card-icon">01</div>
              <h3>Sourced research</h3>
              <p>Research briefs are built from public sources and keep their references, so claims can be checked.</p>
            </div>
            <div className="card">
              <div className="card-icon">02</div>
              <h3>Script preparation</h3>
              <p>Scripts are drafted from approved sources on local models, and every one is reviewed by a person.</p>
            </div>
            <div className="card">
              <div className="card-icon">03</div>
              <h3>Narration &amp; assembly</h3>
              <p>Narration and draft video assembly run on the owner&apos;s computer. Both are experimental today.</p>
            </div>
            <div className="card">
              <div className="card-icon">04</div>
              <h3>Rights &amp; provenance</h3>
              <p>Every component of a video is logged with its source, licence and evidence before it can be used.</p>
            </div>
            <div className="card">
              <div className="card-icon">05</div>
              <h3>Approval workflow</h3>
              <p>Approvals are recorded and tied to the exact content they cover. A changed item needs a new approval.</p>
            </div>
            <div className="card">
              <div className="card-icon">06</div>
              <h3>Performance summaries</h3>
              <p>YouTube Analytics for the owner&apos;s channel is summarised in plain language, once a channel is connected.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Approval & publishing controls */}
      <section className="section dark" aria-labelledby="controls-title">
        <div className="container split">
          <div>
            <p className="eyebrow">Publishing safeguards</p>
            <h2 id="controls-title">Only the owner can make a video public</h2>
            <p>
              MediaPilot is designed so that publishing to an audience is always a human act. The safeguards are
              enforced in software, not left to good intentions.
            </p>
          </div>
          <ul className="checklist">
            <li>
              <strong>Private uploads only</strong>
              <span>
                Every upload is sent to YouTube as private. The permissions MediaPilot holds do not allow it to change
                a video&apos;s visibility afterwards.
              </span>
            </li>
            <li>
              <strong>Public release is manual</strong>
              <span>The owner makes a video public themselves in YouTube Studio, after watching it.</span>
            </li>
            <li>
              <strong>Uploads switched off by default</strong>
              <span>A master upload switch is off unless the owner deliberately turns it on.</span>
            </li>
            <li>
              <strong>Approval bound to content</strong>
              <span>An approval covers one exact version. Any change requires a fresh approval.</span>
            </li>
            <li>
              <strong>Rights gate</strong>
              <span>A video cannot proceed until the rights for each of its components are verified.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 6. YouTube integration */}
      <section className="section" aria-labelledby="youtube-title">
        <div className="container split">
          <div>
            <p className="eyebrow">YouTube integration</p>
            <h2 id="youtube-title">Three narrow permissions, and nothing broader</h2>
            <p>
              MediaPilot connects to YouTube through Google&apos;s official OAuth sign-in. The owner chooses the
              account, and Google shows exactly what is being requested. MediaPilot is not affiliated with, endorsed
              by or verified by Google or YouTube.
            </p>
            <p>
              <Link href="/privacy#google-data">Read exactly how each permission is used →</Link>
            </p>
          </div>
          <div className="table-wrap" style={{ margin: 0 }}>
            <table>
              <caption className="sr-only">Google permissions requested by MediaPilot</caption>
              <thead>
                <tr>
                  <th scope="col">Permission</th>
                  <th scope="col">Used to</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    <code>youtube.upload</code>
                  </th>
                  <td>Upload an approved video to the owner&apos;s channel, as private.</td>
                </tr>
                <tr>
                  <th scope="row">
                    <code>youtube.readonly</code>
                  </th>
                  <td>Confirm which channel is connected and check upload status.</td>
                </tr>
                <tr>
                  <th scope="row">
                    <code>yt-analytics.readonly</code>
                  </th>
                  <td>Read performance reports for the owner&apos;s own channel.</td>
                </tr>
                <tr>
                  <th scope="row">Refused</th>
                  <td>
                    Broad scopes such as <code>youtube</code>, <code>youtube.force-ssl</code> and{" "}
                    <code>youtubepartner</code> are rejected. A sign-in that includes them is discarded.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. Channel-specific architecture */}
      <section className="section section-alt" aria-labelledby="channels-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Channel-specific by design</p>
            <h2 id="channels-title">Each channel is kept separate</h2>
            <p>
              Channels differ in language, audience and rules. MediaPilot treats each channel as its own profile, not
              as a setting on a shared account.
            </p>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <h3>Separate connection per channel</h3>
              <p>Each channel has its own Google sign-in, stored in its own owner-only folder.</p>
            </div>
            <div className="card">
              <h3>Identity check before every action</h3>
              <p>
                MediaPilot confirms that a sign-in belongs to the channel it is meant for. A sign-in for the wrong
                channel is discarded.
              </p>
            </div>
            <div className="card">
              <h3>Channel-specific rules</h3>
              <p>Language, tone, categories and review requirements are set per channel, not globally.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Security & privacy */}
      <section className="section" aria-labelledby="privacy-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Security &amp; privacy</p>
            <h2 id="privacy-title">Data stays with the owner</h2>
          </div>
          <div className="grid grid-2">
            <div className="card">
              <h3>Stored locally, owner-only</h3>
              <p>
                Google sign-in tokens and YouTube records are kept on the owner&apos;s own computer, in files only the
                owner&apos;s account can read, on an encrypted disk.
              </p>
            </div>
            <div className="card">
              <h3>Google data is not sold or sent to AI providers</h3>
              <p>
                Data from Google APIs is used only to provide MediaPilot&apos;s features to the owner. It is never
                sold, never used for advertising and never sent to an AI provider.
              </p>
            </div>
            <div className="card">
              <h3>Local models for internal content</h3>
              <p>
                Scripts and other internal content are processed on local models. A remote AI service is used only
                for research on public information.
              </p>
            </div>
            <div className="card">
              <h3>No tracking on this website</h3>
              <p>This website has no cookies, no analytics, no advertising trackers and no forms.</p>
            </div>
          </div>
          <div className="actions">
            <Link className="btn btn-dark" href="/privacy">
              Privacy Policy
            </Link>
            <Link className="btn btn-outline" href="/security">
              Security practices
            </Link>
            <Link className="btn btn-outline" href="/data-deletion">
              Data deletion
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Product status */}
      <section className="section section-alt" aria-labelledby="status-title">
        <div className="container split">
          <div>
            <p className="eyebrow">Product status</p>
            <h2 id="status-title">Developed and validated in stages</h2>
          </div>
          <div>
            <p>
              MediaPilot is being built and tested step by step. Each capability is switched on only after it has been
              tested and the owner has approved it. Today, no YouTube channel is connected and uploads are switched
              off.
            </p>
            <p>
              We describe capabilities as <em>in use</em>, <em>built but not activated</em>, <em>experimental</em>,{" "}
              <em>planned</em> or <em>not offered</em>, and we do not present planned work as available.
            </p>
            <p>
              <Link href="/features">View the capability status list →</Link>
            </p>
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container narrow">
          <div className="section-head">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title">Common questions</h2>
          </div>
          <div className="faq">
            {FAQ.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <div>{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Contact CTA */}
      <section className="section" aria-labelledby="cta-title" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta">
            <div>
              <h2 id="cta-title">Questions about MediaPilot or your data?</h2>
              <p>Get in touch about the product, privacy, data deletion or security.</p>
            </div>
            <div className="actions">
              <Link className="btn btn-primary" href="/contact">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
