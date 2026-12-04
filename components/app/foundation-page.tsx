import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { playerNavigation, playerPages } from "@/lib/site-routes";

export function FoundationPage({ section }: { section: string }) {
  const page = playerPages[section];
  if (!page)
    return (
      <div className="shell-content">
        <h1>Page not found</h1>
        <p className="page-intro">That BETr page does not exist yet.</p>
        <Link href="/dashboard" className="button button-outline">
          Back to your space
        </Link>
      </div>
    );
  const shortcuts = playerNavigation.filter((item) => item.href !== `/${section}`).slice(0, 4);
  return (
    <div className="shell-content">
      <p className="page-kicker">{page.kicker}</p>
      <h1>{page.title}</h1>
      <p className="page-intro">{page.description}</p>
      <section className="status-card" aria-labelledby="foundation-title">
        <span className="status-tag">
          <ShieldCheck />
          Foundation in progress
        </span>
        <h2 id="foundation-title">A clear starting point</h2>
        <p>
          This section is still being built. Sign-in is available, but this page has no connected
          player data, multiplayer service, verified live feed, or saved activity yet. Local
          practice games are available from the Games section.
        </p>
      </section>
      <div className="route-grid" aria-label="Explore BETr sections">
        {shortcuts.map(({ href, label, icon: Icon }) => (
          <Link className="route-card" href={href} key={href}>
            <Icon />
            <span>{label}</span>
            <ArrowRight size={14} />
          </Link>
        ))}
      </div>
      <p className="shell-notice">
        BETr is currently a non-monetary demonstration. No deposits, wagers, purchases, withdrawals,
        or redeemable rewards are enabled.
      </p>
    </div>
  );
}
