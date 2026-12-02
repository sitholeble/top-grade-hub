import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { sql } from "@/lib/db";

export async function PATCH(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const whatsapp =
      body.whatsapp === undefined
        ? user.whatsapp
        : String(body.whatsapp ?? "").trim() || null;
    const bio =
      body.bio === undefined
        ? user.bio
        : String(body.bio ?? "").trim() || null;
    const fullName =
      body.fullName === undefined
        ? user.full_name
        : String(body.fullName ?? "").trim();

    if (!fullName) {
      return NextResponse.json(
        { error: "Name cannot be empty." },
        { status: 400 },
      );
    }

    await sql(
      `update users set whatsapp = $1, bio = $2, full_name = $3 where id = $4`,
      [whatsapp, bio, fullName, user.id],
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("profile update failed", error);
    return NextResponse.json(
      { error: "Could not update profile." },
      { status: 500 },
    );
  }
}
