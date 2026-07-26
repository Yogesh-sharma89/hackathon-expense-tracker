export default function SkeletonCard() {
  return (
    <div className="card flex items-center gap-4 p-5">
      <div className="h-11 w-11 shrink-0 animate-pulse rounded-xl bg-mist-200 dark:bg-ink-700" />
      <div className="flex-1 space-y-2">
        <div className="h-3 w-20 animate-pulse rounded bg-mist-200 dark:bg-ink-700" />
        <div className="h-5 w-24 animate-pulse rounded bg-mist-200 dark:bg-ink-700" />
      </div>
    </div>
  )
}
