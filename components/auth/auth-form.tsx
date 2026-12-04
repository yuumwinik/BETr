"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  requestPasswordReset,
  signInAsGuest,
  signIn,
  signInWithGoogle,
  signUp,
  updatePassword,
} from "@/lib/auth/actions";
import { emptyAuthActionState } from "@/lib/auth/action-state";

type AuthMode = "login" | "register" | "forgot" | "reset";

export function AuthForm({ mode }: { mode: AuthMode }) {
  const action =
    mode === "login"
      ? signIn
      : mode === "register"
        ? signUp
        : mode === "forgot"
          ? requestPasswordReset
          : updatePassword;
  const [state, formAction, pending] = useActionState(action, emptyAuthActionState);
  const [guestState, guestAction, guestPending] = useActionState(
    signInAsGuest,
    emptyAuthActionState,
  );
  const title = {
    login: "Welcome back.",
    register: "Create your BETr account.",
    forgot: "Reset your password.",
    reset: "Choose a new password.",
  }[mode];

  return (
    <section className="foundation-card auth-card">
      <p className="eyebrow">PLAYER ACCOUNT</p>
      <h1>{title}</h1>
      <p>Your account keeps your BETr profile and settings together.</p>
      {mode === "login" && (
        <form action={signInWithGoogle}>
          <button className="button button-secondary auth-button" type="submit">
            Continue with Google
          </button>
        </form>
      )}
      {(mode === "login" || mode === "register") && (
        <div className="guest-access">
          <form action={guestAction}>
            <input type="hidden" name="intent" value="guest" />
            <button
              className="button button-secondary auth-button"
              type="submit"
              disabled={guestPending}
            >
              {guestPending ? "Starting guest session…" : "Continue as guest"}
            </button>
          </form>
          {guestState.message && (
            <p className="auth-message" role="status">
              {guestState.message}
            </p>
          )}
          <p>
            Guest sessions are temporary and can’t be recovered after signing out or clearing
            browser data.
          </p>
        </div>
      )}
      <form action={formAction} className="auth-fields">
        {mode === "register" && (
          <label>
            Display name
            <input name="displayName" autoComplete="name" minLength={2} maxLength={60} required />
          </label>
        )}
        {(mode === "login" || mode === "register" || mode === "forgot") && (
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
        )}
        {(mode === "login" || mode === "register") && (
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              minLength={12}
              maxLength={128}
              required
            />
          </label>
        )}
        {mode === "reset" && (
          <>
            <label>
              New password
              <input
                name="password"
                type="password"
                autoComplete="new-password"
                minLength={12}
                maxLength={128}
                required
              />
            </label>
            <label>
              Confirm new password
              <input
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                minLength={12}
                maxLength={128}
                required
              />
            </label>
          </>
        )}
        {state.message && (
          <p className={state.success ? "auth-message success" : "auth-message"} role="status">
            {state.message}
          </p>
        )}
        <button className="button button-primary auth-button" type="submit" disabled={pending}>
          {pending
            ? "Please wait…"
            : mode === "login"
              ? "Sign in"
              : mode === "register"
                ? "Create account"
                : mode === "forgot"
                  ? "Send recovery email"
                  : "Update password"}
        </button>
      </form>
      <nav className="auth-links" aria-label="Account links">
        {mode === "login" && (
          <>
            <Link href="/forgot-password">Forgot password?</Link>
            <span>
              New to BETr? <Link href="/register">Create an account</Link>
            </span>
          </>
        )}
        {mode === "register" && (
          <span>
            Already have an account? <Link href="/login">Sign in</Link>
          </span>
        )}
        {mode === "forgot" && (
          <span>
            Remembered it? <Link href="/login">Sign in</Link>
          </span>
        )}
        {mode === "reset" && (
          <span>
            <Link href="/login">Return to sign in</Link>
          </span>
        )}
      </nav>
    </section>
  );
}
