import { updateProfile } from "@/lib/auth/actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ProfileForm } from "@/components/auth/profile-form";
export const metadata = { title: "Profile" };
export const instant = false;
export default async function ProfilePage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name")
    .eq("id", user!.id)
    .maybeSingle();
  return (
    <ProfileForm
      email={user?.email ?? ""}
      displayName={profile?.display_name ?? String(user?.user_metadata?.display_name ?? "")}
      isGuest={Boolean(user?.is_anonymous)}
      action={updateProfile}
    />
  );
}
