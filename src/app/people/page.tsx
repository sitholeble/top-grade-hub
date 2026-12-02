import { redirect } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { getSessionUser, whatsappLink } from "@/lib/auth";
import { sql } from "@/lib/db";

export default async function PeoplePage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const peerRole = user.role === "tutor" ? "student" : "tutor";
  const people = await sql<{
    id: string;
    full_name: string;
    bio: string | null;
    whatsapp: string | null;
    role: string;
  }>(
    `select id, full_name, bio, whatsapp, role
     from users
     where role = $1
     order by full_name asc`,
    [peerRole],
  );

  return (
    <div className="min-h-screen">
      <SiteHeader user={user} />
      <main className="page-shell space-y-6">
        <div>
          <h1 className="font-display text-3xl text-ink sm:text-4xl">
            {user.role === "tutor" ? "Students" : "Tutors"}
          </h1>
          <p className="mt-2 max-w-xl text-moss">
            Chat happens on WhatsApp only. Open a wa.me link when someone has
            shared their number.
          </p>
        </div>

        {people.length === 0 ? (
          <div className="panel text-sm text-moss">
            No {peerRole}s registered yet.
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {people.map((person) => {
              const link = whatsappLink(person.whatsapp);
              return (
                <li key={person.id} className="panel flex flex-col gap-3">
                  <div>
                    <h2 className="font-display text-2xl text-ink">
                      {person.full_name}
                    </h2>
                    <p className="mt-1 text-xs uppercase tracking-[0.14em] text-moss">
                      {person.role}
                    </p>
                    {person.bio ? (
                      <p className="mt-3 text-sm text-moss">{person.bio}</p>
                    ) : (
                      <p className="mt-3 text-sm text-moss/70">No bio yet.</p>
                    )}
                  </div>
                  {link ? (
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary mt-auto w-fit"
                    >
                      Message on WhatsApp
                    </a>
                  ) : (
                    <p className="mt-auto text-sm text-moss">
                      WhatsApp number not set yet.
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </div>
  );
}
