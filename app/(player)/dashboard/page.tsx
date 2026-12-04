import { DashboardView } from "@/components/app/dashboard-view";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Dashboard" };
export const instant = false;

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const isGuest = Boolean(user?.is_anonymous);
  const name = isGuest
    ? "Guest"
    : String(user?.user_metadata?.display_name ?? user?.email?.split("@")[0] ?? "Player");
  return <DashboardView name={name} isGuest={isGuest} />;
}
