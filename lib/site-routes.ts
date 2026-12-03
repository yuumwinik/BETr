import {
  Activity,
  Bell,
  CircleHelp,
  Compass,
  Gamepad2,
  HeartHandshake,
  History,
  Settings,
  Sparkles,
  Trophy,
  UserRound,
  Users,
  Wallet,
} from "lucide-react";

export const playerNavigation = [
  { label: "Dashboard", href: "/dashboard", icon: Compass },
  { label: "Games", href: "/games", icon: Gamepad2 },
  { label: "Friends", href: "/friends", icon: Users },
  { label: "Matches", href: "/matches", icon: Trophy },
  { label: "Sports", href: "/sports", icon: Activity },
  { label: "Predictions", href: "/predictions", icon: Sparkles },
  { label: "Belize Bolito", href: "/bolito", icon: History },
  { label: "Wallet", href: "/wallet", icon: Wallet },
  { label: "Notifications", href: "/notifications", icon: Bell },
  { label: "Profile", href: "/profile", icon: UserRound },
  { label: "Settings", href: "/settings", icon: Settings },
  { label: "Responsible play", href: "/responsible-play", icon: HeartHandshake },
  { label: "Help", href: "/help", icon: CircleHelp },
];

export const playerPages: Record<string, { title: string; description: string; kicker: string }> = {
  dashboard: {
    title: "A better kind of game night.",
    description:
      "Your BETr home is taking shape. Soon, this is where your games, friends, and favourite moments come together.",
    kicker: "YOUR SPACE",
  },
  games: {
    title: "Find your next game.",
    description:
      "Explore quick games and friendly challenges. The first playable games will arrive in a future development phase.",
    kicker: "PLAY TOGETHER",
  },
  friends: {
    title: "Your circle, all here.",
    description:
      "Friend discovery, requests, and invitations are planned for a future phase. No player accounts or personal information are available in this demo.",
    kicker: "YOUR PEOPLE",
  },
  matches: {
    title: "Every match has a story.",
    description:
      "Matchmaking and match history will be added after player accounts and server-validated game sessions are ready.",
    kicker: "FRIENDLY COMPETITION",
  },
  sports: {
    title: "Stay close to the action.",
    description:
      "Live events and results are not connected yet. BETr will only display sports information from a documented, approved source.",
    kicker: "SPORTS INFORMATION",
  },
  predictions: {
    title: "Make it a friendly prediction.",
    description:
      "Prediction experiences are planned as entertainment-only. No cash wagering, purchasable credits, or redeemable rewards are enabled.",
    kicker: "FOR FUN ONLY",
  },
  bolito: {
    title: "Belize Bolito, thoughtfully.",
    description:
      "Verified draw results and history will appear here when an authorized, reliable source is established. No results are shown or invented in this demo.",
    kicker: "BELIZE BOLITO",
  },
  wallet: {
    title: "A demo wallet, clearly labelled.",
    description:
      "Only simulated demonstration credits may be introduced in a later phase. They will have no cash value and cannot be bought, transferred, or redeemed.",
    kicker: "DEMONSTRATION ONLY",
  },
  notifications: {
    title: "A place for the things that matter.",
    description:
      "In-app notifications will be added alongside player accounts and social features.",
    kicker: "YOUR UPDATES",
  },
  profile: {
    title: "Make BETr yours.",
    description:
      "Profiles and account settings will be available after secure authentication is implemented. This foundation does not collect profile information.",
    kicker: "YOUR PROFILE",
  },
  settings: {
    title: "Your account, your preferences.",
    description:
      "Account controls will be introduced with secure authentication, privacy settings, and session management.",
    kicker: "PREFERENCES",
  },
  "responsible-play": {
    title: "Good play starts with good boundaries.",
    description:
      "BETr is a non-monetary demonstration. Real-money deposits, wagers, purchases, cash withdrawals, and redeemable rewards are disabled.",
    kicker: "PLAY RESPONSIBLY",
  },
  help: {
    title: "We’re building a better way to play.",
    description:
      "This early foundation has no live accounts, payments, game outcomes, or external data feeds. More support options will be added as features arrive.",
    kicker: "HELP & SUPPORT",
  },
};

export const houseNavigation = [
  "Overview",
  "Players",
  "Staff & permissions",
  "Audit logs",
  "Integrations",
  "Security",
];
