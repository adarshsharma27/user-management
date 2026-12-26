import Link from "next/link";
import PublicNav from "../components/PublicNav";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
      <PublicNav />
      <main>
        <section className="mx-auto grid min-h-[calc(100vh-64px)] max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-orange-700 dark:border-orange-900 dark:bg-orange-950 dark:text-orange-300">
              Simple. Secure. Organized.
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl">
              User management,
              <span className="block text-orange-600">without the clutter.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Invite teammates, manage roles, and keep account access clear from one focused workspace.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/users" className="rounded-lg bg-zinc-950 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200">
                Open dashboard
              </Link>
              <Link href="/aboutus" className="rounded-lg border border-zinc-300 px-5 py-3 text-sm font-semibold hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900">
                Learn more
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-orange-100 blur-2xl dark:bg-orange-950/40" />
            <div className="rounded-[2rem] border border-zinc-200 bg-zinc-50 p-3 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
              <div className="rounded-[1.4rem] border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-zinc-500">Workspace</p>
                    <p className="font-semibold">People directory</p>
                  </div>
                  <span className="rounded-md bg-orange-600 px-3 py-2 text-xs text-white">+ Add user</span>
                </div>
                {[
                  ["Olivia Martin", "Admin", "OM"],
                  ["Noah Williams", "Editor", "NW"],
                  ["Emma Thompson", "Viewer", "ET"],
                ].map(([name, role, initials], index) => (
                  <div key={name} className="flex items-center gap-3 border-t border-zinc-100 py-4 dark:border-zinc-900">
                    <div className={`grid size-9 place-items-center rounded-full text-xs font-semibold ${index === 0 ? "bg-orange-100 text-orange-700" : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"}`}>{initials}</div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{name}</p>
                      <p className="text-xs text-zinc-500">{role}</p>
                    </div>
                    <span className="size-2 rounded-full bg-emerald-500" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
