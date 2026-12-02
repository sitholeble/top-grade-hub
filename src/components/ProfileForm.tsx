"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@/lib/auth";

export function ProfileForm({ user }: { user: User }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setOk("");
    const form = new FormData(event.currentTarget);
    const res = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: form.get("fullName"),
        whatsapp: form.get("whatsapp"),
        bio: form.get("bio"),
      }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      setError(data.error || "Could not save.");
      return;
    }
    setOk("Profile saved.");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="panel mx-auto max-w-lg space-y-4">
      <div>
        <h1 className="font-display text-3xl text-ink">Your profile</h1>
        <p className="mt-1 text-sm text-moss">
          Add a WhatsApp number so {user.role === "tutor" ? "students" : "tutors"} can
          message you on WhatsApp. There is no in-app chat.
        </p>
      </div>
      <label className="field">
        <span>Full name</span>
        <input name="fullName" defaultValue={user.full_name} required />
      </label>
      <label className="field">
        <span>WhatsApp number (with country code)</span>
        <input
          name="whatsapp"
          defaultValue={user.whatsapp ?? ""}
          placeholder="e.g. 27821234567"
          inputMode="tel"
        />
      </label>
      <label className="field">
        <span>Bio</span>
        <textarea
          name="bio"
          rows={4}
          defaultValue={user.bio ?? ""}
          placeholder={
            user.role === "tutor"
              ? "Subjects, grades, and availability"
              : "What you want help with"
          }
        />
      </label>
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {ok ? <p className="text-sm text-leaf">{ok}</p> : null}
      <button type="submit" className="btn-primary" disabled={busy}>
        {busy ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}
