import Link from "next/link";

export default function HouseLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="house-shell">
      <header className="house-header">
        <Link href="/" className="brand" aria-label="BETr public site">
          <span className="brand-mark">B</span>
          <span>BETr</span>
        </Link>
        <span className="house-wordmark">House · Private administration</span>
      </header>
      {children}
    </div>
  );
}
