import Link from "next/link";
import { StatusBadge } from "@/components/StatusBadge";
import { CAPABILITIES, STATUS_LABEL, type Status } from "@/lib/capabilities";
import { LAST_REVIEWED } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "/features",
  "Product and capabilities",
  "What MediaPilot does today, what is built but not yet activated, what is experimental and what is not offered by design.",
);

const LEGEND: { status: Status; text: string }[] = [
  { status: "in-use", text: "implemented, tested and used in the owner's own operation" },
  { status: "built-off", text: "implemented and tested, but not switched on" },
  { status: "experimental", text: "works in limited tests; not relied on for published output" },
  { status: "planned", text: "intended, not built" },
  { status: "not-offered", text: "deliberately excluded from the current design" },
];

export default function FeaturesPage() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow">Product</p>
          <h1>What MediaPilot does, and what it doesn&apos;t yet</h1>
          <div className="lede">
            <p>
              MediaPilot is an AI-assisted media production and channel-management platform. This page lists each
              capability with an honest status, so nothing planned is presented as available. Status last reviewed{" "}
              {LAST_REVIEWED}.
            </p>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <h2 className="sr-only">Status legend</h2>
          <ul className="legend" aria-label="Status legend">
            {LEGEND.map((l) => (
              <li key={l.status}>
                <StatusBadge status={l.status} />
                <span>
                  <span className="sr-only">{STATUS_LABEL[l.status]}: </span>
                  {l.text}
                </span>
              </li>
            ))}
          </ul>

          {CAPABILITIES.map((group) => (
            <div className="cap-group" key={group.title}>
              <h2>{group.title}</h2>
              <ul className="cap-list">
                {group.items.map((c) => (
                  <li className="cap-item" key={c.name}>
                    <div>
                      <h3>{c.name}</h3>
                      <p>{c.summary}</p>
                      {c.note && <p className="cap-note">{c.note}</p>}
                    </div>
                    <div>
                      <StatusBadge status={c.status} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <aside className="notice notice-info" role="note">
            <strong>What MediaPilot does not promise.</strong> MediaPilot does not guarantee views, subscribers,
            monetisation or revenue. It is not endorsed, certified or verified by YouTube or Google. It is a tool for
            preparing content; responsibility for what is published stays with the channel owner.
          </aside>

          <p>
            <Link href="/how-it-works">See how these capabilities fit together →</Link>
          </p>
        </div>
      </section>
    </>
  );
}
