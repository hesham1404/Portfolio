export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--background)]"
    >
      <div className="relative flex h-20 w-20 items-center justify-center">
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-indigo-500/20 border-t-cyan-400" />
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 font-display text-sm font-bold tracking-wider text-white shadow-[0_0_30px_rgba(99,102,241,0.55)]">
          SH
        </span>
      </div>
      <p className="mt-5 font-mono text-xs uppercase tracking-[0.26em] text-[var(--muted)]">
        Initializing Experience
      </p>
    </div>
  );
}
