import { NextResponse } from "next/server";
import { createSession, verifyPassword, type Role } from "@/lib/auth";
import { sql } from "@/lib/db";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const limited = rateLimit(clientKey(request, "login"), 10, 15 * 60 * 1000);
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many sign-in attempts. Try again shortly." },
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

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 },
      );
    }

    const rows = await sql<{
      id: string;
      email: string;
      password_hash: string;
      role: Role;
    }>("select id, email, password_hash, role from users where email = $1", [
      email,
    ]);
    const user = rows[0];
    if (!user || !(await verifyPassword(password, user.password_hash))) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 },
      );
    }

    await createSession({ id: user.id, email: user.email, role: user.role });
    return NextResponse.json({ ok: true, role: user.role });
  } catch (error) {
    console.error("login failed", error);
    return NextResponse.json({ error: "Could not sign in." }, { status: 500 });
  }
}
