"use client";

import { useActionState } from "react";
import type { AuthActionState } from "@/lib/auth/action-state";
import { emptyAuthActionState } from "@/lib/auth/action-state";

export function ProfileForm({
  email,
  displayName,
  isGuest = false,
  action,
}: {
  email: string;
  displayName: string;
  isGuest?: boolean;
  action: (state: AuthActionState, formData: FormData) => Promise<AuthActionState>;
}) {
  const [state, formAction, pending] = useActionState(action, emptyAuthActionState);
  return (
    <section className="foundation-card auth-card">
      <p className="eyebrow">PLAYER ACCOUNT</p>
      <h1>Your profile</h1>
      <p>{isGuest ? "You’re using a temporary guest session." : `Signed in as ${email}`}</p>
      {isGuest && (
        <p className="auth-message">
          This guest session can’t be recovered after sign-out or clearing browser data.
        </p>
      )}
      <form action={formAction} className="auth-fields">
        <label>
          Display name
          <input
            name="displayName"
            defaultValue={displayName}
            minLength={2}
            maxLength={60}
            required
          />
        </label>
        {state.message && (
          <p className={state.success ? "auth-message success" : "auth-message"} role="status">
            {state.message}
          </p>
        )}
        <button className="button button-primary auth-button" type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save profile"}
        </button>
      </form>
    </section>
  );
}
