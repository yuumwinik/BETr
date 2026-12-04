import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CircleHelp,
  Gamepad2,
  History,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";

const quickLinks = [
  { href: "/games", label: "Play a game", detail: "Two local games are ready", icon: Gamepad2 },
  {
    href: "/friends",
    label: "Find your people",
    detail: "Social features are being built",
    icon: Users,
  },
  {
    href: "/bolito",
    label: "Belize Bolito",
    detail: "Verified results are not connected",
    icon: History,
  },
  {
    href: "/help",
    label: "What works today?",
    detail: "See the current demo limits",
    icon: CircleHelp,
  },
];

export function DashboardView({ name, isGuest }: { name: string; isGuest: boolean }) {
  return (
    <div className="shell-content dashboard-content">
      <section className="dashboard-welcome">
        <div>
          <p className="page-kicker">YOUR BETr SPACE</p>
          <h1>Good to see you, {name}.</h1>
          <p className="page-intro">
            {isGuest
              ? "You’re exploring with a temporary guest session. Try a game; your guest account can’t be recovered after signing out."
              : "Pick a game, explore the hub, and see what is ready to use today."}
          </p>
        </div>
        <span className="dashboard-status">
          <span className="live-dot" /> Demo mode
        </span>
      </section>

      <section className="dashboard-feature-grid" aria-label="Featured games">
        <Link href="/games/tic-tac-toe" className="dashboard-feature feature-lime">
          <span className="feature-icon">
            <Gamepad2 />
          </span>
          <span className="feature-copy">
            <small>QUICK PLAY · LOCAL</small>
            <strong>Tic-Tac-Toe</strong>
            <span>Play against a simple computer opponent.</span>
          </span>
          <ArrowRight className="feature-arrow" />
        </Link>
        <Link href="/games/rock-paper-scissors" className="dashboard-feature feature-mint">
          <span className="feature-icon">✊</span>
          <span className="feature-copy">
            <small>QUICK PLAY · LOCAL</small>
            <strong>Rock Paper Scissors</strong>
            <span>A quick round, just for fun.</span>
          </span>
          <ArrowRight className="feature-arrow" />
        </Link>
      </section>

      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <div>
            <p className="page-kicker">START HERE</p>
            <h2>Your shortcuts</h2>
          </div>
          <Link href="/games" className="text-link">
            All games <ArrowRight size={15} />
          </Link>
        </div>
        <div className="dashboard-shortcuts">
          {quickLinks.map(({ href, label, detail, icon: Icon }) => (
            <Link href={href} className="dashboard-shortcut" key={href}>
              <span className="shortcut-icon">
                <Icon size={18} />
              </span>
              <span>
                <strong>{label}</strong>
                <small>{detail}</small>
              </span>
              <ArrowRight className="shortcut-arrow" size={15} />
            </Link>
          ))}
        </div>
      </section>

      <section className="dashboard-bottom-grid">
        <div className="dashboard-panel">
          <div className="panel-heading">
            <span>
              <Trophy size={17} /> Recent activity
            </span>
          </div>
          <div className="dashboard-empty">
            <span className="empty-icon">
              <Sparkles size={19} />
            </span>
            <strong>Your next match starts here.</strong>
            <p>Local practice rounds are not saved as account history yet.</p>
            <Link href="/games" className="text-link">
              Choose a game <ArrowRight size={14} />
            </Link>
          </div>
        </div>
        <div className="dashboard-panel demo-panel">
          <div className="panel-heading">
            <span>
              <ShieldCheck size={17} /> Demo boundaries
            </span>
          </div>
          <p>
            Games on this screen are local practice only. No bets, credits, prizes, or match results
            are stored.
          </p>
          <Link href="/responsible-play" className="text-link">
            Read the play guidelines <ArrowRight size={14} />
          </Link>
        </div>
      </section>
      <p className="shell-notice">
        <Bell size={15} /> Notifications, friends, sports feeds, and Belize Bolito results will
        appear when their verified integrations are ready.
      </p>
    </div>
  );
}
