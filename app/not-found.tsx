import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-indigo-600/20 blur-[130px]"
      />

      <div className="relative z-10 max-w-lg rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 backdrop-blur-2xl sm:p-12">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/40 bg-indigo-500/15 text-cyan-400">
          <Compass className="h-6 w-6" />
        </div>

        <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-cyan-400">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
          Route Not Found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
          The page you are looking for doesn&apos;t exist or has moved. Head
          back to the main portfolio to explore projects, experience, and
          contact details.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(99,102,241,0.6)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Return Home
        </Link>
      </div>
    </main>
  );
}
