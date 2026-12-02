import { redirect } from "next/navigation";
import { ProfileForm } from "@/components/ProfileForm";
import { SiteHeader } from "@/components/SiteHeader";
import { getSessionUser } from "@/lib/auth";

export default async function ProfilePage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  return (
    <div className="min-h-screen">
      <SiteHeader user={user} />
      <main className="page-shell">
        <ProfileForm user={user} />
      </main>
    </div>
  );
}
