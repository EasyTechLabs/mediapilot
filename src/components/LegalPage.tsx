import type { ReactNode } from "react";
import { Owner } from "@/components/Placeholder";
import { LAST_REVIEWED, RELEASE_READY } from "@/lib/site";

type Section = { id: string; title: string };

type Props = {
  title: string;
  intro: ReactNode;
  sections: Section[];
  children: ReactNode;
};

/** Shared layout for policy pages: title, status notice, contents list, body. */
export function LegalPage({ title, intro, sections, children }: Props) {
  return (
    <article className="legal">
      <header className="page-hero page-hero-compact">
        <div className="container narrow">
          <p className="eyebrow">Legal &amp; trust</p>
          <h1>{title}</h1>
          <div className="lede">{intro}</div>
          <dl className="legal-meta">
            <div>
              <dt>Effective date</dt>
              <dd>
                <Owner field="effectiveDate" />
              </dd>
            </div>
            <div>
              <dt>Last reviewed</dt>
              <dd>{LAST_REVIEWED}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="container narrow legal-body">
        {!RELEASE_READY && (
          <aside className="notice notice-draft" role="note" aria-label="Draft notice">
            <strong>Draft awaiting owner confirmation.</strong> Details marked “Owner to confirm” have not yet
            been supplied. This document is published for review and is not yet in force.
          </aside>
        )}

        <nav className="toc" aria-label="On this page">
          <h2 className="toc-title">On this page</h2>
          <ol>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="prose">{children}</div>
      </div>
    </article>
  );
}

export function LegalSection({ id, title, children }: Section & { children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{title}</h2>
      {children}
    </section>
  );
}
