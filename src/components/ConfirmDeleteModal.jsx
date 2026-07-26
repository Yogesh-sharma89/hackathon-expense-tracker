import { AnimatePresence, motion } from 'motion/react'
import { AlertTriangle } from 'lucide-react'

export default function ConfirmDeleteModal({ expense, onCancel, onConfirm }) {
  return (
    <AnimatePresence>
      {expense && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/50 p-4"
          onClick={onCancel}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="card w-full max-w-sm p-6"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-coral-500/10 text-coral-500">
              <AlertTriangle size={20} />
            </div>
            <h3 className="mt-4 font-display text-base font-semibold text-ink-900 dark:text-white">
              Delete this expense?
            </h3>
            <p className="mt-1 text-sm text-mist-500 dark:text-mist-400">
              "{expense.title}" ({expense.amount ? `$${Number(expense.amount).toFixed(2)}` : ''})
              will be permanently removed. This can't be undone.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={onCancel}
                className="rounded-lg border border-mist-200 px-4 py-2 text-sm font-medium text-mist-600 hover:bg-mist-100 dark:border-ink-700 dark:text-mist-300 dark:hover:bg-ink-800"
              >
                Cancel
              </button>
              <button
                onClick={() => onConfirm(expense)}
                className="rounded-lg bg-coral-500 px-4 py-2 text-sm font-semibold text-white hover:bg-coral-500/90"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
