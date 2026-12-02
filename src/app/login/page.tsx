import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { SiteHeader } from "@/components/SiteHeader";
import { getSessionUser } from "@/lib/auth";

export default async function LoginPage() {
  const user = await getSessionUser();
  if (user) redirect("/home");

  return (
    <div className="min-h-screen">
      <SiteHeader user={null} />
      <main className="page-shell pt-8">
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl text-ink sm:text-4xl">Welcome back</h1>
          <p className="mt-2 text-moss">Sign in to your Top Grade Hub account.</p>
        </div>
        <div className="panel">
          <AuthForm mode="login" />
        </div>
      </main>
    </div>
  );
}
