import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2, XCircle, X } from 'lucide-react'
import { useToast } from '../hooks/useToast.jsx'

const ICONS = {
  success: CheckCircle2,
  error: XCircle,
}

const ACCENTS = {
  success: 'text-mint-500 bg-mint-500/10',
  error: 'text-coral-500 bg-coral-500/10',
}

export default function ToastContainer() {
  
  const { toasts, removeToast } = useToast()

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-60 flex w-full max-w-sm flex-col gap-2 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon = ICONS[toast.type] || CheckCircle2
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40 }}
              className="card pointer-events-auto flex items-center gap-3 px-4 py-3"
            >
              <div className={`flex h-8 w-8 items-center justify-center rounded-full ${ACCENTS[toast.type]}`}>
                <Icon size={16} />
              </div>
              <p className="flex-1 text-sm font-medium text-ink-900 dark:text-white">
                {toast.message}
              </p>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-mist-400 cursor-pointer hover:text-mist-600 dark:hover:text-mist-200"
                aria-label="Dismiss notification"
              >
                <X size={15} />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
