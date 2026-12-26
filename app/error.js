"use client";

import Link from "next/link";
import BrandLogo from "../components/BrandLogo";
import { useEffect } from "react";

export default function Error({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen px-6 py-8">
      <BrandLogo subtitle="Workspace admin" />
      <div className="flex min-h-[calc(100vh-88px)] items-center justify-center">
        <section className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-red-50 text-2xl text-red-600 dark:bg-red-950/40">
            !
          </div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-red-600">
            Error
          </p>
          <h1 className="text-3xl font-bold text-zinc-950 dark:text-zinc-50">
            Something went wrong
          </h1>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            We could not complete your request. Please try again.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => retry()}
              className="rounded-lg bg-zinc-950 px-5 py-2.5 font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-300"
            >
              Try again
            </button>
            <Link
              href="/"
              className="rounded-lg border border-zinc-300 px-5 py-2.5 font-medium text-zinc-900 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900"
            >
              Go home
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
