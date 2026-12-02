import Link from "next/link";
import { redirect } from "next/navigation";
import { HeroVisual } from "@/components/HeroVisual";
import { SiteHeader } from "@/components/SiteHeader";
import { getSessionUser } from "@/lib/auth";

export default async function LandingPage() {
  const user = await getSessionUser();
  if (user) redirect("/home");

  return (
    <div className="min-h-screen">
      <SiteHeader user={null} />
      <main className="relative min-h-[calc(100vh-5.5rem)] overflow-hidden">
        <HeroVisual />
        <section className="relative z-10 flex min-h-[calc(100vh-5.5rem)] max-w-3xl flex-col justify-center px-5 pb-20 pt-6 sm:px-8 lg:px-12">
          <p className="animate-fade-up font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Top Grade Hub
          </p>
          <h1 className="animate-fade-up-delay mt-5 max-w-xl font-display text-2xl font-medium leading-snug text-ink/90 sm:text-3xl">
            Accounting lessons, shared simply.
          </h1>
          <p className="animate-fade-up-late mt-4 max-w-md text-base leading-relaxed text-moss sm:text-lg">
            Tutors and students upload notes, worksheets, and past papers — then
            continue on WhatsApp when help is needed.
          </p>
          <div className="animate-fade-up-late mt-8 flex flex-wrap gap-3">
            <Link href="/signup" className="btn-primary">
              Join as tutor or student
            </Link>
            <Link href="/login" className="btn-secondary">
              Sign in
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
