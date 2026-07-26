import { motion } from 'motion/react'
import { Pencil, Trash2 } from 'lucide-react'
import { useDispatch } from 'react-redux'
import CategoryBadge from './CategoryBadge'
import { formatCurrency, formatDate } from '../utils/formatCurrency'
import { selectExpense } from '../redux/slices/expenseSlice'
import { openModal } from '../redux/slices/uiSlice'

export default function ExpenseRow({ expense, onDeleteRequest }) {
  const dispatch = useDispatch()

  const handleEdit = () => {
    // Load this expense into `selectedExpense` so the modal opens in edit mode,
    // pre-filled via React Hook Form's `defaultValues`.
    dispatch(selectExpense(expense))
    dispatch(openModal())
  }

  return (
    <motion.tr
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="border-b border-mist-100 last:border-0 hover:bg-mist-50 dark:border-ink-700 dark:hover:bg-ink-800/60"
    >
      <td className="px-4 py-3.5">
        <div className="font-medium text-ink-900 dark:text-white">{expense.title}</div>
        {expense.notes && (
          <div className="mt-0.5 text-xs text-mist-500 dark:text-mist-400">{expense.notes}</div>
        )}
      </td>
      <td className="px-4 py-3.5">
        <CategoryBadge category={expense.category} />
      </td>
      <td className="px-4 py-3.5 text-sm text-mist-500 dark:text-mist-400">
        {formatDate(expense.date)}
      </td>
      <td className="px-4 py-3.5 text-right font-mono text-sm font-semibold text-ink-900 dark:text-white">
        {formatCurrency(expense.amount)}
      </td>
      <td className="px-4 py-3.5">
        <div className="flex items-center justify-end gap-1">
          <button
            onClick={handleEdit}
            className="rounded-lg p-1.5 text-mist-400 hover:bg-violet-500/10 hover:text-violet-500"
            aria-label={`Edit ${expense.title}`}
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={() => onDeleteRequest(expense)}
            className="rounded-lg p-1.5 text-mist-400 hover:bg-coral-500/10 hover:text-coral-500"
            aria-label={`Delete ${expense.title}`}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </td>
    </motion.tr>
  )
}
