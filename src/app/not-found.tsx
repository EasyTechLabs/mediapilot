import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container narrow">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist or has moved.</p>
        <div className="actions" style={{ justifyContent: "center" }}>
          <Link className="btn btn-dark" href="/">
            Go to the homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
