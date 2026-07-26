import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { AnimatePresence } from 'motion/react'
import SearchBar from './SearchBar'
import CategoryFilter from './CategoryFilter'
import SortSelect from './SortSelect'
import ExpenseRow from './ExpenseRow'
import EmptyState from './EmptyState'
import ConfirmDeleteModal from './ConfirmDeleteModal'
import SkeletonRow from './skeletons/SkeletonRow'
import { useExpenses } from '../hooks/useExpenses'
import { deleteExpense, selectExpense } from '../redux/slices/expenseSlice'
import { openModal } from '../redux/slices/uiSlice'
import { useToast } from '../hooks/useToast.jsx'

export default function ExpenseTable() {
  const dispatch = useDispatch()
  const { showToast } = useToast()

  // View state (search/filter/sort) lives locally in the component — it's
  // presentation concern, not data the rest of the app needs, so it doesn't
  // belong in Redux. The underlying `expenses` array still comes from the store.
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sortBy, setSortBy] = useState('date-desc')
  const [pendingDelete, setPendingDelete] = useState(null)

  const { filteredExpenses, expenses, loading } = useExpenses({ search, category, sortBy })

  const handleConfirmDelete = (expense) => {
    dispatch(deleteExpense(expense.id))
    setPendingDelete(null)
    showToast(`Deleted "${expense.title}"`, 'success')
  }

  const handleAddFirst = () => {
    dispatch(selectExpense(null))
    dispatch(openModal())
  }

  const hasActiveFilters = search.trim() !== '' || category !== 'All'

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-mist-100 p-4 dark:border-ink-700 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar value={search} onChange={setSearch} />
        <div className="flex flex-wrap items-center gap-2">
          <CategoryFilter value={category} onChange={setCategory} />
          <SortSelect value={sortBy} onChange={setSortBy} />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left">
          <thead>
            <tr className="border-b border-mist-100 text-xs uppercase tracking-wide text-mist-400 dark:border-ink-700">
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 text-right font-medium">Amount</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
            ) : (
              <AnimatePresence initial={false}>
                {filteredExpenses.map((expense) => (
                  <ExpenseRow
                    key={expense.id}
                    expense={expense}
                    onDeleteRequest={setPendingDelete}
                  />
                ))}
              </AnimatePresence>
            )}
          </tbody>
        </table>

        {!loading && filteredExpenses.length === 0 && (
          <EmptyState
            title={hasActiveFilters ? 'No matching expenses' : 'No expenses yet'}
            message={
              hasActiveFilters
                ? 'Try a different search term or category filter.'
                : 'Add your first expense to start tracking where your money goes.'
            }
            actionLabel={hasActiveFilters ? undefined : 'Add Expense'}
            onAction={hasActiveFilters ? undefined : handleAddFirst}
          />
        )}
      </div>

      {!loading && expenses.length > 0 && (
        <div className="border-t border-mist-100 px-4 py-3 text-xs text-mist-400 dark:border-ink-700">
          Showing {filteredExpenses.length} of {expenses.length} expenses
        </div>
      )}

      <ConfirmDeleteModal
        expense={pendingDelete}
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
