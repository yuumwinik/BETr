import Link from "next/link";
import { Coins } from "lucide-react";
import { PlayerMobileNav, PlayerSidebarNav } from "@/components/app/player-nav";
import { signOut } from "@/lib/auth/actions";

export function PlayerShell({
  children,
  email,
  isGuest = false,
}: Readonly<{ children: React.ReactNode; email: string; isGuest?: boolean }>) {
  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <Link href="/" className="brand" aria-label="BETr home">
          <span className="brand-mark">B</span>
          <span>BETr</span>
        </Link>
        <p className="sidebar-label">Your space</p>
        <PlayerSidebarNav />
        <div className="sidebar-bottom">
          <strong>DEMONSTRATION MODE</strong>Simulated credits have no cash value or redemption
          rights.
        </div>
      </aside>
      <div className="shell-main">
        <header className="shell-topbar">
          <Link href="/" className="brand mobile-brand" aria-label="BETr home">
            <span className="brand-mark">B</span>
          </Link>
          <div className="breadcrumb">
            {isGuest ? "Guest session" : "Player space"} <span aria-hidden="true">/</span>{" "}
            Demonstration
          </div>
          <div className="shell-top-actions">
            <span className="credit-pill">
              <Coins size={14} /> Demo only
            </span>
            <span
              className="profile-dot"
              aria-label={isGuest ? "Guest session" : `Signed in as ${email}`}
            >
              {isGuest ? "G" : email.slice(0, 1).toUpperCase() || "P"}
            </span>
            <form action={signOut}>
              <button className="text-button" type="submit">
                Sign out
              </button>
            </form>
          </div>
        </header>
        <main>{children}</main>
      </div>
      <PlayerMobileNav />
    </div>
  );
}
