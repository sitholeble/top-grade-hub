import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { getSessionUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { mimeFromFileName } from "@/lib/mime";

const MAX_BYTES = 5 * 1024 * 1024;
const MAX_FILES_PER_USER = 50;
const MAX_TOTAL_BYTES_PER_USER = 100 * 1024 * 1024;

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  const rows = await sql<{
    id: string;
    title: string;
    description: string | null;
    file_name: string;
    mime_type: string;
    file_size: number;
    created_at: string;
    uploader_name: string;
    uploader_role: string;
    uploader_id: string;
  }>(
    `select m.id, m.title, m.description, m.file_name, m.mime_type, m.file_size,
            m.created_at::text, u.full_name as uploader_name, u.role as uploader_role,
            m.uploader_id
     from materials m
     join users u on u.id = m.uploader_id
     order by m.created_at desc
     limit 100`,
  );

  return NextResponse.json({ materials: rows });
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  try {
    const form = await request.formData();
    const title = String(form.get("title") ?? "").trim();
    const description = String(form.get("description") ?? "").trim();
    const file = form.get("file");

    if (!title) {
      return NextResponse.json(
        { error: "Give the material a title." },
        { status: 400 },
      );
    }
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Choose a PDF, image, or Word file." },
        { status: 400 },
      );
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "File must be 5MB or smaller." },
        { status: 400 },
      );
    }

    const mime = mimeFromFileName(file.name);
    if (!mime) {
      return NextResponse.json(
        { error: "Only PDF, images, and Word (.doc/.docx) are allowed." },
        { status: 400 },
      );
    }

    const usage = await sql<{ count: string; total: string }>(
      `select count(*)::text as count, coalesce(sum(file_size), 0)::text as total
       from materials where uploader_id = $1`,
      [user.id],
    );
    const fileCount = Number(usage[0]?.count ?? 0);
    const totalBytes = Number(usage[0]?.total ?? 0);
    if (fileCount >= MAX_FILES_PER_USER) {
      return NextResponse.json(
        { error: "Upload limit reached (50 files per account)." },
        { status: 400 },
      );
    }
    if (totalBytes + file.size > MAX_TOTAL_BYTES_PER_USER) {
      return NextResponse.json(
        { error: "Storage quota reached (100MB per account)." },
        { status: 400 },
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const id = randomUUID();
    await sql(
      `insert into materials
         (id, uploader_id, title, description, file_name, mime_type, file_size, file_data)
       values ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [
        id,
        user.id,
        title,
        description || null,
        file.name,
        mime,
        file.size,
        buffer,
      ],
    );

    return NextResponse.json({ ok: true, id });
  } catch (error) {
    console.error("upload failed", error);
    return NextResponse.json(
      { error: "Could not upload file." },
      { status: 500 },
    );
  }
}
