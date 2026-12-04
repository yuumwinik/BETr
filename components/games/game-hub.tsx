import Link from "next/link";
import { ArrowRight, Brain, Gamepad2, Hand, ShieldCheck } from "lucide-react";

const games = [
  {
    href: "/games/tic-tac-toe",
    title: "Tic-Tac-Toe",
    description: "Take turns against a simple computer opponent.",
    category: "STRATEGY",
    icon: Brain,
    mark: "× ○",
  },
  {
    href: "/games/rock-paper-scissors",
    title: "Rock Paper Scissors",
    description: "Choose your move and see what the computer picks.",
    category: "QUICK PLAY",
    icon: Hand,
    mark: "✊",
  },
];

export function GameHub() {
  return (
    <div className="shell-content game-hub">
      <p className="page-kicker">PLAY TOGETHER</p>
      <h1>Find your next game.</h1>
      <p className="page-intro">
        Choose a quick local practice game. These rounds run in your browser; multiplayer, saved
        results, and rewards are not connected.
      </p>
      <div className="game-hub-banner">
        <ShieldCheck size={18} />
        <span>
          <strong>Free practice only</strong>
          <small>No credits, wagers, purchases, or prizes are used.</small>
        </span>
      </div>
      <div className="game-card-grid">
        {games.map(({ href, title, description, category, icon: Icon, mark }) => (
          <article className="game-card" key={href}>
            <div className="game-card-art">
              <span className="game-art-icon">
                <Icon size={25} />
              </span>
              <span className="game-art-mark" aria-hidden="true">
                {mark}
              </span>
            </div>
            <div className="game-card-body">
              <span className="game-category">{category} · LOCAL</span>
              <h2>{title}</h2>
              <p>{description}</p>
              <Link className="button button-primary" href={href}>
                Play now <ArrowRight size={15} />
              </Link>
            </div>
          </article>
        ))}
      </div>
      <p className="game-hub-footnote">
        <Gamepad2 size={15} /> More games will be added with server-validated rules and saved
        matches.
      </p>
    </div>
  );
}
