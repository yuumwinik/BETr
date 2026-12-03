import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Gamepad2,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";

const highlights = [
  {
    icon: Gamepad2,
    title: "Play your way",
    text: "Quick games, friendly challenges, and fresh ways to play together.",
    href: "/games",
  },
  {
    icon: Users,
    title: "Bring your people",
    text: "Find friends, send a challenge, and make every match social.",
    href: "/friends",
  },
  {
    icon: Trophy,
    title: "Follow the action",
    text: "Explore sports and Belize Bolito information in one place.",
    href: "/sports",
  },
];

export default function Home() {
  return (
    <main className="landing-page">
      <div className="landing-glow landing-glow-one" aria-hidden="true" />
      <div className="landing-glow landing-glow-two" aria-hidden="true" />
      <header className="landing-header container">
        <Link href="/" className="brand" aria-label="BETr home">
          <span className="brand-mark">B</span>
          <span>BETr</span>
        </Link>
        <nav className="landing-nav" aria-label="Main navigation">
          <Link href="#experience">The experience</Link>
          <Link href="/responsible-play">Play responsibly</Link>
        </nav>
        <div className="landing-actions">
          <Link className="button button-quiet" href="/login">
            Log in
          </Link>
          <Link className="button button-primary" href="/register">
            Get started <ArrowRight size={16} />
          </Link>
        </div>
      </header>

      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" /> MADE FOR THE WAY WE PLAY
          </div>
          <h1>
            Your people.
            <br />
            <span>Your next play.</span>
          </h1>
          <p className="hero-description">
            A new home for games, friendly competition, and the moments that bring us together.
            Built in Belize, made to play anywhere.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary button-large" href="/dashboard">
              Explore BETr <ArrowRight size={17} />
            </Link>
            <Link className="button button-outline button-large" href="/games">
              <span className="play-symbol">▶</span> Browse games
            </Link>
          </div>
          <div className="hero-note">
            <ShieldCheck size={16} /> Demo experience · no real-money play
          </div>
        </div>

        <div className="hero-art" aria-label="Illustration of the BETr game hub" role="img">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="art-star star-one">✦</div>
          <div className="art-star star-two">✧</div>
          <div className="art-star star-three">·</div>
          <div className="game-tile tile-back">
            <span className="tile-kicker">QUICK MATCH</span>
            <span className="tile-symbol tile-symbol-paper">✋</span>
            <span className="tile-caption">Rock · Paper · Scissors</span>
          </div>
          <div className="game-tile tile-front">
            <div className="tile-top">
              <span className="live-dot" /> FRIENDLY MATCH
            </div>
            <div className="tic-board">
              <span>×</span>
              <span />
              <span>○</span>
              <span />
              <span>×</span>
              <span />
              <span>○</span>
              <span />
              <span>×</span>
            </div>
            <div className="tile-bottom">
              <span>YOUR TURN</span>
              <span className="turn-arrow">↗</span>
            </div>
          </div>
          <div className="floating-chip chip-score">
            <Trophy size={15} />
            <span>PLAY FOR FUN</span>
          </div>
          <div className="floating-chip chip-people">
            <span className="avatar-stack">
              <i>J</i>
              <i>M</i>
              <i>A</i>
            </span>
            <span>Better together</span>
          </div>
        </div>
      </section>

      <section className="trust-row container" aria-label="BETr principles">
        <span>
          <Sparkles size={15} /> A little friendly competition
        </span>
        <i />
        <span>
          <Users size={15} /> Made for your circle
        </span>
        <i />
        <span>
          <ShieldCheck size={15} /> Play with peace of mind
        </span>
      </section>

      <section className="experience-section container" id="experience">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ONE PLACE, MORE WAYS TO CONNECT</span>
            <h2>
              Good times, <span>all together.</span>
            </h2>
          </div>
          <Link className="text-link" href="/dashboard">
            Explore the hub <ChevronRight size={16} />
          </Link>
        </div>
        <div className="highlight-grid">
          {highlights.map(({ icon: Icon, title, text, href }, index) => (
            <Link href={href} className="highlight-card" key={title}>
              <span className={`highlight-icon icon-${index}`}>
                <Icon size={20} strokeWidth={1.8} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="card-arrow">
                <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="demo-banner container">
        <div className="demo-badge">
          <ShieldCheck size={16} /> DEMONSTRATION MODE
        </div>
        <div>
          <h2>Built for fun. Clear about the limits.</h2>
          <p>
            BETr is currently a non-monetary demonstration. Simulated credits have no cash value and
            cannot be bought, transferred, or redeemed.
          </p>
        </div>
        <Link className="button button-outline" href="/responsible-play">
          Our approach <ArrowRight size={16} />
        </Link>
      </section>

      <footer className="landing-footer container">
        <Link href="/" className="brand brand-small">
          <span className="brand-mark">B</span>
          <span>BETr</span>
        </Link>
        <span>Belize, together.</span>
        <Link href="/house/login" className="house-link">
          BETr House <ArrowRight size={13} />
        </Link>
      </footer>
    </main>
  );
}
