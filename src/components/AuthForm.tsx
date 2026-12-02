"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

type Mode = "login" | "signup";

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [role, setRole] = useState<"student" | "tutor">("student");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const payload = {
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      fullName: String(form.get("fullName") ?? ""),
      role,
    };

    const res = await fetch(
      mode === "signup" ? "/api/auth/signup" : "/api/auth/login",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      setError(data.error || "Something went wrong.");
      return;
    }
    router.push("/home");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto w-full max-w-md space-y-5">
      {mode === "signup" && (
        <>
          <label className="field">
            <span>Full name</span>
            <input name="fullName" required autoComplete="name" />
          </label>
          <fieldset className="space-y-3">
            <legend className="text-sm font-medium text-ink">I am joining as</legend>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("student")}
                className={`role-pick ${role === "student" ? "role-pick-active" : ""}`}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => setRole("tutor")}
                className={`role-pick ${role === "tutor" ? "role-pick-active" : ""}`}
              >
                Tutor
              </button>
            </div>
          </fieldset>
        </>
      )}
      <label className="field">
        <span>Email</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
        />
      </label>
      <label className="field">
        <span>Password</span>
        <input
          name="password"
          type="password"
          required
          minLength={6}
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
        />
      </label>
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      <button type="submit" className="btn-primary w-full" disabled={busy}>
        {busy
          ? "Please wait…"
          : mode === "signup"
            ? "Create account"
            : "Sign in"}
      </button>
      <p className="text-center text-sm text-moss">
        {mode === "signup" ? (
          <>
            Already have an account?{" "}
            <Link href="/login" className="underline decoration-leaf/40 underline-offset-4">
              Sign in
            </Link>
          </>
        ) : (
          <>
            New here?{" "}
            <Link href="/signup" className="underline decoration-leaf/40 underline-offset-4">
              Join free
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
