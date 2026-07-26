import { NavLink } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'motion/react'
import { LayoutDashboard, Receipt, Wallet, X } from 'lucide-react'
import { closeSidebar } from '../redux/slices/uiSlice'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/expenses', label: 'Expenses', icon: Receipt },
]

function SidebarContent({ onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-6 py-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500 text-white shadow-glow">
          <Wallet size={18} />
        </div>
        <span className="font-display text-lg font-bold tracking-tight text-ink-900 dark:text-white">
          Pocketwise
        </span>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${isActive
                ? 'bg-violet-500/10 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300'
                : 'text-mist-500 hover:bg-mist-100 hover:text-ink-900 dark:text-mist-400 dark:hover:bg-ink-800 dark:hover:text-white'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mx-3 mb-6 rounded-xl2 bg-linear-to-brrom-violet-500 to-violet-600 p-4 text-white">
        <p className="text-xs font-medium uppercase tracking-wide text-white/70">Tip</p>
        <p className="mt-1 text-sm leading-snug">
          Track daily spending to catch trends before the month ends.
        </p>
      </div>
    </div>
  )
}

export default function Sidebar() {

  const sidebarOpen = useSelector((state) => state.ui.sidebarOpen)
  const dispatch = useDispatch()

  return (
    <>
      {/* Desktop sidebar — always visible on lg+ screens */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-mist-200 lg:bg-white dark:lg:border-ink-700 dark:lg:bg-ink-900">
        <SidebarContent />
      </aside>

      {/* Mobile off-canvas sidebar, driven by ui.sidebarOpen in Redux */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-ink-950/50 lg:hidden"
              onClick={() => dispatch(closeSidebar())}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-xl dark:bg-ink-900 lg:hidden"
            >
              <button
                onClick={() => dispatch(closeSidebar())}
                className="absolute right-4 top-5 rounded-lg p-1.5 text-mist-500 hover:bg-mist-100 dark:hover:bg-ink-800"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
              <SidebarContent onNavigate={() => dispatch(closeSidebar())} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
