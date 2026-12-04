import { redirect } from "next/navigation";
import { PlayerShell } from "@/components/app/player-shell";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const instant = false;

export default async function PlayerLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return (
    <PlayerShell email={user.email ?? ""} isGuest={user.is_anonymous}>
      {children}
    </PlayerShell>
  );
}
