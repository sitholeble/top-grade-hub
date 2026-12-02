import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { getSessionUser } from "@/lib/auth";
import { sql } from "@/lib/db";

export default async function HomePage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const [materialCount] = await sql<{ count: string }>(
    "select count(*)::text as count from materials",
  );
  const peerRole = user.role === "tutor" ? "student" : "tutor";
  const [peerCount] = await sql<{ count: string }>(
    "select count(*)::text as count from users where role = $1",
    [peerRole],
  );

  return (
    <div className="min-h-screen">
      <SiteHeader user={user} />
      <main className="page-shell space-y-8">
        <section className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.16em] text-moss">
            {user.role === "tutor" ? "Tutor home" : "Student home"}
          </p>
          <h1 className="mt-2 font-display text-4xl text-ink">
            Hi {user.full_name.split(" ")[0]}
          </h1>
          <p className="mt-3 text-lg text-moss">
            {user.role === "tutor"
              ? "Share worksheets and notes, then let students reach you on WhatsApp."
              : "Browse accounting materials and message tutors on WhatsApp when you need help."}
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <Link href="/materials" className="panel transition hover:-translate-y-0.5">
            <h2 className="font-display text-2xl text-ink">Materials</h2>
            <p className="mt-2 text-sm text-moss">
              {materialCount?.count ?? "0"} shared files · upload PDF, images, or Word
            </p>
          </Link>
          <Link href="/people" className="panel transition hover:-translate-y-0.5">
            <h2 className="font-display text-2xl text-ink">
              {user.role === "tutor" ? "Students" : "Tutors"}
            </h2>
            <p className="mt-2 text-sm text-moss">
              {peerCount?.count ?? "0"} {peerRole}s · open WhatsApp from their profile
            </p>
          </Link>
          <Link href="/profile" className="panel transition hover:-translate-y-0.5 sm:col-span-2">
            <h2 className="font-display text-2xl text-ink">WhatsApp number</h2>
            <p className="mt-2 text-sm text-moss">
              {user.whatsapp
                ? `Saved: ${user.whatsapp}`
                : "Add your number so others can message you on WhatsApp."}
            </p>
          </Link>
        </section>
      </main>
    </div>
  );
}
