"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export function UploadForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setOk("");
    setBusy(true);
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const res = await fetch("/api/materials", { method: "POST", body: form });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      setError(data.error || "Upload failed.");
      return;
    }
    setOk("Uploaded. Others can download it from Materials.");
    formEl.reset();
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="panel space-y-4">
      <div>
        <h2 className="font-display text-2xl text-ink">Upload a lesson file</h2>
        <p className="mt-1 text-sm text-moss">
          PDF, images, or Word (.doc / .docx), up to 5MB.
        </p>
      </div>
      <label className="field">
        <span>Title</span>
        <input name="title" required placeholder="e.g. Trial balance worksheet" />
      </label>
      <label className="field">
        <span>Short description</span>
        <textarea name="description" rows={3} placeholder="What does this cover?" />
      </label>
      <label className="field">
        <span>File</span>
        <input
          name="file"
          type="file"
          required
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif,.webp,application/pdf,image/*,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        />
      </label>
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {ok ? <p className="text-sm text-leaf">{ok}</p> : null}
      <button type="submit" className="btn-primary" disabled={busy}>
        {busy ? "Uploading…" : "Upload material"}
      </button>
    </form>
  );
}
