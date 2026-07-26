import { motion } from 'motion/react'

// A single stat card — pure presentation, receives everything as props.
export default function StatCard({ icon: Icon, label, value, accent, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      className="card cursor-pointer flex items-center gap-4 p-5"
    >
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${accent}1A`, color: accent }}
      >
        <Icon size={20} />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm text-mist-500 dark:text-mist-400">{label}</p>
        <p className="font-mono text-xl font-semibold text-ink-900 dark:text-white">
          {value}
        </p>
      </div>
    </motion.div>
  )
}
