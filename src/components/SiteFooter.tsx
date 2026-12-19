import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import { LEGAL_NAV, NAV, SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand brand-light">
            <LogoMark className="brand-mark" />
            <span className="brand-name">{SITE.name}</span>
          </Link>
          <p className="footer-tagline">
            {SITE.tagline}. A product of {SITE.brand}.
          </p>
        </div>

        <nav aria-label="Product">
          <h2 className="footer-heading">Product</h2>
          <ul>
            <li>
              <Link href="/">Overview</Link>
            </li>
            {NAV.filter((n) => n.href === "/features" || n.href === "/how-it-works").map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal and trust">
          <h2 className="footer-heading">Legal &amp; trust</h2>
          <ul>
            {LEGAL_NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container footer-fine">
        <p>
          YouTube and Google are trademarks of Google LLC. MediaPilot uses YouTube API Services but is not
          endorsed, certified or verified by Google or YouTube.
        </p>
        <p>
          © {SITE.brand}. This website sets no cookies and uses no analytics or advertising trackers.
        </p>
      </div>
    </footer>
  );
}
