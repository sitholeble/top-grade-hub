import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { createSession, hashPassword, type Role } from "@/lib/auth";
import { sql } from "@/lib/db";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const limited = rateLimit(clientKey(request, "signup"), 5, 15 * 60 * 1000);
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many sign-up attempts. Try again shortly." },
      {
        status: 429,
        headers: { "Retry-After": String(limited.retryAfterSec) },
      },
    );
  }

  try {
    const body = await request.json();
    const email = String(body.email ?? "")
      .trim()
      .toLowerCase();
    const password = String(body.password ?? "");
    const fullName = String(body.fullName ?? "").trim();
    const role = String(body.role ?? "") as Role;

    if (!email || !password || !fullName) {
      return NextResponse.json(
        { error: "Name, email, and password are required." },
        { status: 400 },
      );
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters." },
        { status: 400 },
      );
    }
    if (role !== "tutor" && role !== "student") {
      return NextResponse.json(
        { error: "Choose tutor or student." },
        { status: 400 },
      );
    }

    const existing = await sql<{ id: string }>(
      "select id from users where email = $1",
      [email],
    );
    if (existing.length) {
      return NextResponse.json(
        { error: "An account with that email already exists." },
        { status: 409 },
      );
    }

    const id = randomUUID();
    const passwordHash = await hashPassword(password);
    await sql(
      `insert into users (id, email, password_hash, full_name, role)
       values ($1, $2, $3, $4, $5)`,
      [id, email, passwordHash, fullName, role],
    );

    await createSession({ id, email, role });
    return NextResponse.json({ ok: true, role });
  } catch (error) {
    console.error("signup failed", error);
    return NextResponse.json(
      { error: "Could not create account." },
      { status: 500 },
    );
  }
}
