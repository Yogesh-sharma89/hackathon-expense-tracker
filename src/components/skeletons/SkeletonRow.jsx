export default function SkeletonRow() {
  return (
    <tr className="border-b border-mist-100 last:border-0 dark:border-ink-700">
      <td className="px-4 py-4">
        <div className="h-4 w-32 animate-pulse rounded bg-mist-200 dark:bg-ink-700" />
      </td>
      <td className="px-4 py-4">
        <div className="h-5 w-20 animate-pulse rounded-full bg-mist-200 dark:bg-ink-700" />
      </td>
      <td className="px-4 py-4">
        <div className="h-4 w-16 animate-pulse rounded bg-mist-200 dark:bg-ink-700" />
      </td>
      <td className="px-4 py-4">
        <div className="h-4 w-14 animate-pulse rounded bg-mist-200 dark:bg-ink-700" />
      </td>
      <td className="px-4 py-4">
        <div className="h-4 w-12 animate-pulse rounded bg-mist-200 dark:bg-ink-700" />
      </td>
    </tr>
  )
}
