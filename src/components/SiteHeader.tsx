import Link from "next/link";
import type { User } from "@/lib/auth";
import { LogoutButton } from "./LogoutButton";

export function SiteHeader({ user }: { user: User | null }) {
  return (
    <header className="relative z-20 flex items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
      <Link href={user ? "/home" : "/"} className="group flex items-baseline gap-2">
        <span className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          Top Grade Hub
        </span>
        <span className="hidden text-xs uppercase tracking-[0.18em] text-moss/70 sm:inline">
          Accounting
        </span>
      </Link>
      <nav className="flex items-center gap-2 sm:gap-3">
        {user ? (
          <>
            <Link href="/home" className="nav-link">
              Home
            </Link>
            <Link href="/materials" className="nav-link">
              Materials
            </Link>
            <Link href="/people" className="nav-link">
              People
            </Link>
            <Link href="/profile" className="nav-link">
              Profile
            </Link>
            <LogoutButton />
          </>
        ) : (
          <>
            <Link href="/login" className="nav-link">
              Sign in
            </Link>
            <Link href="/signup" className="btn-primary">
              Join free
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
