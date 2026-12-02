import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { sql } from "@/lib/db";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  const { id } = await context.params;
  const rows = await sql<{
    file_name: string;
    mime_type: string;
    file_data: Buffer | Uint8Array | string;
  }>("select file_name, mime_type, file_data from materials where id = $1", [
    id,
  ]);
  const row = rows[0];
  if (!row) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  let bytes: Buffer;
  if (Buffer.isBuffer(row.file_data)) {
    bytes = row.file_data;
  } else if (row.file_data instanceof Uint8Array) {
    bytes = Buffer.from(row.file_data);
  } else if (typeof row.file_data === "string") {
    bytes = Buffer.from(row.file_data, "base64");
  } else {
    bytes = Buffer.from(row.file_data as ArrayBuffer);
  }

  return new NextResponse(new Uint8Array(bytes), {
    headers: {
      "Content-Type": row.mime_type,
      "Content-Disposition": `attachment; filename="${row.file_name.replace(/"/g, "")}"`,
      "Content-Length": String(bytes.length),
    },
  });
}
