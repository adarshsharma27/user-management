"use client";

import { useState } from "react";
import PublicNav from "../../../components/PublicNav";

export default function ContactUsPage() {
  const [sent, setSent] = useState(false);

  function submit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <div className="min-h-screen bg-[#f7f7f5] text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
      <PublicNav />
      <main className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <section>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">Contact</p>
            <h1 className="mt-4 text-5xl font-semibold tracking-tight">Let&apos;s talk.</h1>
            <p className="mt-5 max-w-md leading-7 text-zinc-600 dark:text-zinc-400">
              Have a question about UserManager or need help planning a workspace? Send us a message.
            </p>
            <div className="mt-10 space-y-5 text-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Email</p>
                <p className="mt-1 font-medium">hello@usermanager.app</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Support hours</p>
                <p className="mt-1 font-medium">Monday-Friday, 9:00-18:00</p>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
            {sent ? (
              <div className="grid min-h-96 place-items-center text-center">
                <div>
                  <div className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-100 text-2xl text-emerald-700">✓</div>
                  <h2 className="mt-5 text-2xl font-semibold">Message sent</h2>
                  <p className="mt-2 text-zinc-500">Thanks. Our team will be in touch shortly.</p>
                  <button type="button" onClick={() => setSent(false)} className="mt-6 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium dark:border-zinc-700">
                    Send another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-medium">
                    Name
                    <input required name="name" className="mt-2 h-11 w-full rounded-lg border border-zinc-200 bg-white px-3 outline-none focus:border-orange-500 dark:border-zinc-700 dark:bg-zinc-950" placeholder="Your name" />
                  </label>
                  <label className="text-sm font-medium">
                    Email
                    <input required type="email" name="email" className="mt-2 h-11 w-full rounded-lg border border-zinc-200 bg-white px-3 outline-none focus:border-orange-500 dark:border-zinc-700 dark:bg-zinc-950" placeholder="you@example.com" />
                  </label>
                </div>
                <label className="block text-sm font-medium">
                  Subject
                  <input required name="subject" className="mt-2 h-11 w-full rounded-lg border border-zinc-200 bg-white px-3 outline-none focus:border-orange-500 dark:border-zinc-700 dark:bg-zinc-950" placeholder="How can we help?" />
                </label>
                <label className="block text-sm font-medium">
                  Message
                  <textarea required name="message" rows="6" className="mt-2 w-full resize-y rounded-lg border border-zinc-200 bg-white px-3 py-3 outline-none focus:border-orange-500 dark:border-zinc-700 dark:bg-zinc-950" placeholder="Tell us a little about your question..." />
                </label>
                <button type="submit" className="w-full rounded-lg bg-orange-600 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700 sm:w-auto">
                  Send message
                </button>
              </form>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}