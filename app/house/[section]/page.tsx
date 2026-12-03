import Link from "next/link";
import { notFound } from "next/navigation";
import { LockKeyhole, ArrowLeft, ShieldCheck } from "lucide-react";

const sections: Record<string, string> = {
  login: "Private access",
  dashboard: "House overview",
  players: "Player administration",
  staff: "Staff administration",
  permissions: "Permissions",
  payments: "Payment workflows",
  withdrawals: "Withdrawal workflows",
  wallets: "Wallet administration",
  "financial-ledger": "Financial ledger",
  reconciliation: "Reconciliation",
  reports: "Operational reports",
  games: "Game configuration",
  sports: "Sports information",
  bolito: "Bolito information",
  notifications: "Notifications",
  "audit-logs": "Audit logs",
  settings: "House settings",
  integrations: "Integrations",
  security: "Security controls",
};

export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

export default async function HousePage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const title = sections[section];
  if (!title) notFound();
  return (
    <main className="house-body">
      <span className="house-lock">
        <LockKeyhole size={21} />
      </span>
      <p className="page-kicker">BETr HOUSE · PRIVATE ADMINISTRATION</p>
      <h1>{title}</h1>
      <p className="page-intro">
        The House portal is reserved for authorized staff. Its sign-in and server-side access
        controls have not been connected yet, so this shell contains no player or operational
        information.
      </p>
      <section className="status-card">
        <span className="status-tag">
          <ShieldCheck />
          Access controls not configured
        </span>
        <h2>This private area is not available in the demo</h2>
        <p>
          House authorization will be enforced on the server before any staff tools or confidential
          data are added. Visiting this page does not grant access.
        </p>
      </section>
      <Link className="availability-back" href="/">
        <ArrowLeft size={15} /> Back to BETr
      </Link>
    </main>
  );
}
