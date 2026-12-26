import Link from "next/link";
import BrandLogo from "../components/BrandLogo";

export default function NotFound() {
  return (
    <main className="min-h-screen px-6 py-8">
      <BrandLogo subtitle="Workspace admin" />
      <div className="flex min-h-[calc(100vh-88px)] items-center justify-center">
        <section className="w-full max-w-lg text-center">
          <p className="text-8xl font-black tracking-tighter text-zinc-200 dark:text-zinc-800">
            404
          </p>
          <h1 className="-mt-3 text-3xl font-bold text-zinc-950 dark:text-zinc-50">
            Page not found
          </h1>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link
            href="/"
            className="mt-7 inline-block rounded-lg bg-zinc-950 px-5 py-2.5 font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-300"
          >
            Return home
          </Link>
        </section>
      </div>
    </main>
  );
}
