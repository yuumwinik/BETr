import { PlayerShell } from "@/components/app/player-shell";

export default function PlayerLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <PlayerShell>{children}</PlayerShell>;
}
