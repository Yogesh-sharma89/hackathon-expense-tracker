import { useDispatch, useSelector } from 'react-redux'
import { Menu, Moon, Sun, Plus } from 'lucide-react'
import { toggleSidebar, toggleDarkMode, openModal } from '../redux/slices/uiSlice'
import { selectExpense } from '../redux/slices/expenseSlice'
import { NavLink } from 'react-router'

export default function Navbar({ title = 'Dashboard', subtitle }) {
  
  const dispatch = useDispatch()
  const darkMode = useSelector((state) => state.ui.darkMode)

  const handleAddExpense = () => {
    dispatch(selectExpense(null)) // null = "add" mode, not editing anything
    dispatch(openModal())
  }

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-mist-200 bg-mist-50/80 px-4 py-4 backdrop-blur dark:border-ink-700 dark:bg-ink-950/80 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="rounded-lg p-2 cursor-pointer text-mist-500 hover:bg-mist-100 dark:hover:bg-ink-800 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        <NavLink to={'/'} className='cursor-pointer' >
          <h1 className="font-display text-xl font-bold text-ink-900 dark:text-white sm:text-2xl">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-mist-500 dark:text-mist-400">{subtitle}</p>
          )}
        </NavLink>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => dispatch(toggleDarkMode())}
          className="rounded-lg cursor-pointer border border-mist-200 p-2 text-mist-500 transition-colors hover:bg-mist-100 dark:border-ink-700 dark:text-mist-400 dark:hover:bg-ink-800"
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          onClick={handleAddExpense}
          className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-violet-500 px-3 py-2 text-sm font-semibold text-white shadow-glow transition-transform hover:bg-violet-600 active:scale-95 sm:px-4"
        >
          <Plus size={16} />
          <span className="hidden sm:inline">Add Expense</span>
        </button>
      </div>
    </header>
  )
}
