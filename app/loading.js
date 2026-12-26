import BrandLogo from "../components/BrandLogo";

export default function Loading() {
  return (
    <main className="min-h-screen px-6 py-8">
      <div className="flex min-h-[calc(100vh-88px)] items-center justify-center">
        <div
          className="flex flex-col items-center text-center"
          role="status"
          aria-live="polite"
        >
          <div className="size-12 animate-spin rounded-full border-4 border-zinc-200 border-t-zinc-950 dark:border-zinc-800 dark:border-t-zinc-50" />
          <p className="mt-4 font-medium text-zinc-700 dark:text-zinc-300">
            Loading...
          </p>
          <span className="sr-only">Loading page content</span>
        </div>
      </div>
    </main>
  );
}
