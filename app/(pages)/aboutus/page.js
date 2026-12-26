
import PublicNav from "../../../components/PublicNav";

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
      <PublicNav />
      <main>
        <section className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">About us</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Built for teams that value clarity.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            UserManager gives growing teams a focused place to manage people, permissions, and account status without unnecessary complexity.
          </p>
        </section>

        <section className="border-y border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto grid max-w-6xl gap-px bg-zinc-200 px-6 py-px dark:bg-zinc-800 md:grid-cols-3 md:px-0">
            {[
              ["One source of truth", "Keep profiles, roles, and access status together in a single workspace."],
              ["Designed for action", "Create, update, search, and manage users with fewer clicks."],
              ["Ready to scale", "Start small and organize more people and permissions as your team grows."],
            ].map(([title, text]) => (
              <article key={title} className="bg-white p-8 dark:bg-zinc-950">
                <h2 className="text-xl font-semibold">{title}</h2>
                <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-400">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-3xl rounded-3xl bg-orange-600 p-8 text-white sm:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-200">Our approach</p>
            <h2 className="mt-3 text-3xl font-semibold">Useful software should feel obvious.</h2>
            <p className="mt-4 leading-7 text-orange-100">
              We focus on clear workflows, thoughtful defaults, and interfaces that help administrators move quickly.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
