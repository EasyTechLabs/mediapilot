import Link from "next/link";
import { STEPS } from "@/components/Workflow";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "/how-it-works",
  "How it works",
  "The MediaPilot workflow step by step: what the AI prepares, what the owner decides, and how private uploads and manual publishing work.",
);

const DETAIL: Record<(typeof STEPS)[number]["key"], { does: string[]; owner: string[] }> = {
  research: {
    does: [
      "Collects public sources on a chosen topic, such as official advisories and public reporting.",
      "Drafts a research brief that keeps a reference for each claim.",
      "May use a remote AI service for this step. Only public information is involved.",
    ],
    owner: ["Chooses the topic and decides whether the research is good enough to build on."],
  },
  plan: {
    does: ["Proposes a content plan that fits the channel's language, audience and rules.", "Runs on local models."],
    owner: ["Accepts, edits or rejects the plan."],
  },
  create: {
    does: [
      "Drafts a script from approved sources on local models.",
      "Prepares narration, visuals and text overlays on the owner's computer (experimental).",
      "Assembles a draft video for review.",
    ],
    owner: ["Reviews language and facts. AI drafts are never treated as final."],
  },
  review: {
    does: [
      "Shows the draft with its sources and its rights record.",
      "Blocks progress if any component's rights are not verified.",
    ],
    owner: ["Watches the draft, checks facts and confirms rights evidence for every component."],
  },
  approve: {
    does: ["Records the approval and binds it to the exact version reviewed.", "Invalidates the approval if anything changes."],
    owner: ["Gives an explicit approval, or sends the item back."],
  },
  publish: {
    does: [
      "If uploads are switched on, uploads the approved video to the connected channel as private.",
      "Records the upload in a local history.",
    ],
    owner: [
      "Watches the private video on YouTube.",
      "Makes it public manually in YouTube Studio, or leaves it private or deletes it.",
    ],
  },
  analyse: {
    does: ["Reads YouTube Analytics for the owner's channel and returns a short summary to the owner."],
    owner: ["Decides what, if anything, to change in future content."],
  },
};

export default function HowItWorksPage() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow">How it works</p>
          <h1>Seven steps, three of them decided only by the owner</h1>
          <div className="lede">
            <p>
              MediaPilot is a chain of reviewable steps. Automated steps prepare material; owner steps are decisions
              that software cannot take on the owner&apos;s behalf.
            </p>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container narrow">
          <ol className="prose" style={{ listStyle: "none", padding: 0 }}>
            {STEPS.map((s, i) => {
              const d = DETAIL[s.key];
              return (
                <li key={s.key} id={s.key}>
                  <section aria-labelledby={`${s.key}-h`}>
                    <p className="eyebrow" style={{ marginBottom: "0.4rem" }}>
                      Step {i + 1} · {s.who === "Owner" ? "Owner decision" : "AI-assisted"}
                    </p>
                    <h2 id={`${s.key}-h`}>{s.title}</h2>
                    <div className="grid grid-2">
                      <div className="card">
                        <h3>What MediaPilot does</h3>
                        <ul>
                          {d.does.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="card">
                        <h3>What the owner does</h3>
                        <ul>
                          {d.owner.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </section>
                </li>
              );
            })}
          </ol>

          <aside className="notice notice-info" role="note">
            <strong>Why uploads are private.</strong> An upload that does not state its visibility can become public on
            YouTube. MediaPilot always states <em>private</em> explicitly, and the permissions it holds do not allow it to change a
            video&apos;s visibility after upload. Public release is always a separate, manual act by the owner.
          </aside>

          <p>
            <Link href="/features">Current status of each capability →</Link>
          </p>
        </div>
      </section>
    </>
  );
}
