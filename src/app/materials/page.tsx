import { redirect } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { UploadForm } from "@/components/UploadForm";
import { getSessionUser } from "@/lib/auth";
import { sql } from "@/lib/db";

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function MaterialsPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const materials = await sql<{
    id: string;
    title: string;
    description: string | null;
    file_name: string;
    mime_type: string;
    file_size: number;
    created_at: string;
    uploader_name: string;
    uploader_role: string;
  }>(
    `select m.id, m.title, m.description, m.file_name, m.mime_type, m.file_size,
            m.created_at::text, u.full_name as uploader_name, u.role as uploader_role
     from materials m
     join users u on u.id = m.uploader_id
     order by m.created_at desc
     limit 100`,
  );

  return (
    <div className="min-h-screen">
      <SiteHeader user={user} />
      <main className="page-shell grid gap-8 lg:grid-cols-[minmax(0,22rem)_1fr]">
        <UploadForm />
        <section className="space-y-4">
          <div>
            <h1 className="font-display text-3xl text-ink">Shared materials</h1>
            <p className="mt-1 text-sm text-moss">
              Accounting notes and worksheets from tutors and students.
            </p>
          </div>
          {materials.length === 0 ? (
            <div className="panel text-sm text-moss">
              No uploads yet. Be the first to share a lesson file.
            </div>
          ) : (
            <ul className="space-y-3">
              {materials.map((item) => (
                <li key={item.id} className="panel">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="font-display text-xl text-ink">{item.title}</h2>
                      {item.description ? (
                        <p className="mt-1 text-sm text-moss">{item.description}</p>
                      ) : null}
                      <p className="mt-2 text-xs text-moss/80">
                        {item.file_name} · {formatSize(item.file_size)} · by{" "}
                        {item.uploader_name} ({item.uploader_role})
                      </p>
                    </div>
                    <a
                      href={`/api/materials/${item.id}`}
                      className="btn-secondary shrink-0"
                    >
                      Download
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
