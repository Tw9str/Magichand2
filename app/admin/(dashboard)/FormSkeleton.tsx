/** Shared card skeleton shown while a tab's form or list loads. */
export function FormSkeleton({ fields = 6 }: { fields?: number }) {
  return (
    <div
      aria-label="Loading"
      role="status"
      className="max-w-190 rounded-3xl border border-white/90 bg-white/92 p-6 shadow-card"
    >
      <div className="grid gap-4">
        <div className="h-6 w-40 animate-pulse rounded-lg bg-surface-strong" />
        <div className="h-4 w-72 max-w-full animate-pulse rounded-lg bg-surface-strong" />
        <div className="mt-2 grid grid-cols-2 gap-4 max-[800px]:grid-cols-1">
          {Array.from({ length: fields }, (_, index) => (
            <div key={index} className="grid gap-2">
              <div className="h-3.5 w-28 animate-pulse rounded bg-surface-strong" />
              <div className="h-11 animate-pulse rounded-xl bg-surface-strong" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
