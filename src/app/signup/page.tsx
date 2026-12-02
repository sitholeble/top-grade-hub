import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { SiteHeader } from "@/components/SiteHeader";
import { getSessionUser } from "@/lib/auth";

export default async function SignupPage() {
  const user = await getSessionUser();
  if (user) redirect("/home");

  return (
    <div className="min-h-screen">
      <SiteHeader user={null} />
      <main className="page-shell pt-8">
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl text-ink sm:text-4xl">Create your account</h1>
          <p className="mt-2 text-moss">Pick a role at signup — tutor or student.</p>
        </div>
        <div className="panel">
          <AuthForm mode="signup" />
        </div>
      </main>
    </div>
  );
}
