"use client";

import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import BrandLogo from "./BrandLogo";

const links = [
  { href: "/", label: "Home" },
  { href: "/aboutus", label: "About" },
  { href: "/contactus", label: "Contact" },
];

export default function PublicNav() {
  const { isLoaded, isSignedIn } = useAuth();

  return (
    <header className="border-b border-zinc-200/80 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <BrandLogo subtitle="Workspace admin" />
        <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-2 py-2 text-sm text-zinc-600 transition hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          {isLoaded && !isSignedIn && (
            <>
              <Link
                href="/login"
                className="ml-1 rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-lg bg-orange-600 px-3 py-2 text-sm font-medium text-white hover:bg-orange-700"
              >
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
