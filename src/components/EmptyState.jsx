import { motion } from 'motion/react'
import { Inbox, Plus } from 'lucide-react'

// Shown when there are zero expenses to display — whether that's because
// the store is genuinely empty, or a search/filter combo matched nothing.
export default function EmptyState({
  title = 'No expenses yet',
  message = 'Add your first expense to start tracking where your money goes.',
  actionLabel,
  onAction,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-mist-100 text-mist-400 dark:bg-ink-800 dark:text-mist-500">
        <Inbox size={24} />
      </div>
      <h3 className="font-display text-base font-semibold text-ink-900 dark:text-white">
        {title}
      </h3>
      <p className="max-w-xs text-sm text-mist-500 dark:text-mist-400">{message}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-2 flex items-center gap-1.5 rounded-lg bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-600"
        >
          <Plus size={16} />
          {actionLabel}
        </button>
      )}
    </motion.div>
  )
}
