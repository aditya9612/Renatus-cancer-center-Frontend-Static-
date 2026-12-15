export function PageLoader() {
  return (
    <div
      className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-soft-white px-4 py-20"
      role="status"
      aria-live="polite"
    >
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-navy/15 border-t-teal" />
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
        Loading Renatus Cancer Centre...
      </p>
    </div>
  );
}
