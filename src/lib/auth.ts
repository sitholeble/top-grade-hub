import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { sql } from "./db";

export type Role = "tutor" | "student";

export type User = {
  id: string;
  email: string;
  full_name: string;
  role: Role;
  whatsapp: string | null;
  bio: string | null;
  created_at: string;
};

const COOKIE = "tgh_session";

function sessionSecret() {
  const value = process.env.AUTH_SECRET?.trim();
  if (!value) {
    throw new Error(
      "AUTH_SECRET is required. Set it in the environment (or Cursor app secrets) before signing sessions.",
    );
  }
  return new TextEncoder().encode(value);
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function createSession(user: Pick<User, "id" | "role" | "email">) {
  const token = await new SignJWT({
    sub: user.id,
    role: user.role,
    email: user.email,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(sessionSecret());

  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearSession() {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export async function getSessionUser(): Promise<User | null> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, sessionSecret());
    const id = String(payload.sub ?? "");
    if (!id) return null;
    const rows = await sql<User>(
      `select id, email, full_name, role, whatsapp, bio, created_at::text
       from users where id = $1`,
      [id],
    );
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

export function whatsappLink(number: string | null | undefined) {
  if (!number) return null;
  const digits = number.replace(/\D/g, "");
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}`;
}
