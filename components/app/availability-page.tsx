import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export function AvailabilityPage({ title, area }: { title: string; area: string }) {
  return (
    <main className="availability-page">
      <div className="availability-card">
        <Link href="/" className="brand" aria-label="BETr home">
          <span className="brand-mark">B</span>
          <span>BETr</span>
        </Link>
        <p className="page-kicker">{area}</p>
        <h1>{title}</h1>
        <p className="page-intro">
          This part of BETr is not connected yet. No account will be created, and no information
          will be submitted from this screen.
        </p>
        <div className="status-card">
          <span className="status-tag">
            <ShieldCheck />
            Not enabled yet
          </span>
          <h2>Still in the foundation stage</h2>
          <p>
            Secure account services will be connected in a later phase. This demonstration does not
            collect passwords or personal details.
          </p>
        </div>
        <Link href="/" className="availability-back">
          <ArrowLeft size={15} /> Back to BETr
        </Link>
      </div>
    </main>
  );
}
