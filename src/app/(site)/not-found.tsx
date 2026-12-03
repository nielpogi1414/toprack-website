import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found page-gutter">
      <p className="eyebrow">404 / Page not found</p>
      <h1>That page<br /><em>isn’t on this shelf.</em></h1>
      <p>It may have moved. Try the services page or return to the homepage.</p>
      <div><Link className="button button--primary" href="/services">Browse services</Link><Link className="text-link" href="/">Back to home</Link></div>
    </main>
  );
}
