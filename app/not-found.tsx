import Link from "next/link";

export default function NotFound() {
  return (
    <main className="availability-page">
      <div className="availability-card">
        <Link href="/" className="brand" aria-label="BETr home">
          <span className="brand-mark">B</span>
          <span>BETr</span>
        </Link>
        <p className="page-kicker">404 · NOT FOUND</p>
        <h1>That page isn’t here.</h1>
        <p className="page-intro">
          The address may have changed, or this part of BETr is still being built.
        </p>
        <Link href="/" className="availability-back">
          Back to BETr
        </Link>
      </div>
    </main>
  );
}
