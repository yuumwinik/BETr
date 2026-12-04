"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { AuthActionState } from "@/lib/auth/action-state";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSiteUrl } from "@/lib/supabase/env";

function readString(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function callbackUrl(nextPath: string) {
  return `${getSiteUrl()}/auth/callback?next=${encodeURIComponent(nextPath)}`;
}

export async function signUp(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const displayName = readString(formData, "displayName").trim();
  const email = normalizeEmail(readString(formData, "email"));
  const password = readString(formData, "password");

  if (displayName.length < 2 || displayName.length > 60) {
    return { message: "Enter a display name between 2 and 60 characters." };
  }
  if (!validEmail(email)) return { message: "Enter a valid email address." };
  if (password.length < 12 || password.length > 128) {
    return { message: "Use a password between 12 and 128 characters." };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { display_name: displayName },
      emailRedirectTo: callbackUrl("/dashboard"),
    },
  });

  if (error) {
    return { message: "We couldn’t complete sign-up. Check your details or try signing in." };
  }

  return {
    success: true,
    message: "If sign-up is available for this address, check your inbox for a confirmation link.",
  };
}

export async function signIn(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = normalizeEmail(readString(formData, "email"));
  const password = readString(formData, "password");
  if (!validEmail(email) || !password) return { message: "Email or password was not accepted." };

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error)
    return {
      message: "Email or password was not accepted. Confirm your email if you just registered.",
    };

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signInWithGoogle(): Promise<void> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: callbackUrl("/dashboard") },
  });

  if (error || !data.url) redirect("/login?oauth=unavailable");
  redirect(data.url);
}

export async function signInAsGuest(
  previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  void previousState;
  if (formData.get("intent") !== "guest") {
    return { message: "Guest sign-in could not be started. Please try again." };
  }

  const supabase = await createSupabaseServerClient();
  const { data: current } = await supabase.auth.getUser();
  if (current.user) redirect("/dashboard");

  const { error } = await supabase.auth.signInAnonymously({
    options: { data: { display_name: "Guest" } },
  });
  if (error) {
    return {
      message:
        "Guest access is not enabled yet. Enable anonymous sign-ins in Supabase Auth, then try again.",
    };
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function requestPasswordReset(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = normalizeEmail(readString(formData, "email"));
  if (!validEmail(email)) return { message: "Enter a valid email address." };

  const supabase = await createSupabaseServerClient();
  await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: callbackUrl("/reset-password"),
  });

  return {
    success: true,
    message: "If an account matches that address, password recovery instructions will be sent.",
  };
}

export async function updatePassword(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const password = readString(formData, "password");
  const confirmPassword = readString(formData, "confirmPassword");
  if (password.length < 12 || password.length > 128) {
    return { message: "Use a password between 12 and 128 characters." };
  }
  if (password !== confirmPassword) return { message: "The passwords do not match." };

  const supabase = await createSupabaseServerClient();
  const { data, error: userError } = await supabase.auth.getUser();
  if (userError || !data.user) redirect("/login?recovery=expired");

  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { message: "We couldn’t update your password. Request a new recovery link." };

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signOut(): Promise<void> {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}

export async function updateProfile(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const displayName = readString(formData, "displayName").trim();
  if (displayName.length < 2 || displayName.length > 60) {
    return { message: "Enter a display name between 2 and 60 characters." };
  }

  const supabase = await createSupabaseServerClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) redirect("/login");

  const { error } = await supabase
    .from("profiles")
    .update({ display_name: displayName })
    .eq("id", authData.user.id);

  if (error)
    return { message: "Profile saving is unavailable until the profile migration is applied." };
  revalidatePath("/profile");
  return { success: true, message: "Your profile was saved." };
}
