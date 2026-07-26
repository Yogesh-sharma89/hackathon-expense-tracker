import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { addExpense, updateExpense, selectExpense } from '../redux/slices/expenseSlice'
import { closeModal } from '../redux/slices/uiSlice'
import { CATEGORIES } from '../data/dummyExpenses'
import { useToast } from '../hooks/useToast.jsx'

const emptyDefaults = {
  title: '',
  category: CATEGORIES[0],
  amount: '',
  date: new Date().toISOString().slice(0, 10),
  notes: '',
}

export default function ExpenseModal() {

  const dispatch = useDispatch()

  const { showToast } = useToast()
  const modalOpen = useSelector((state) => state.ui.modalOpen)

  const selectedExpense = useSelector((state) => state.expenses.selectedExpense)

  const isEditMode = Boolean(selectedExpense)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: emptyDefaults })

  // Whenever the modal opens (or the selected expense changes), reset the
  // form — either with the expense being edited, or blank defaults for "add".
  useEffect(() => {
    if (modalOpen) {
      reset(selectedExpense ? { ...selectedExpense } : emptyDefaults)
    }
  }, [modalOpen, selectedExpense, reset])



  const handleClose = () => {
    dispatch(closeModal())
    dispatch(selectExpense(null))
  }

  const onSubmit = (data) => {
    const payload = { ...data, amount: Number(data.amount) }

    if (isEditMode) {
      dispatch(updateExpense({ id: selectedExpense.id, ...payload }))
      showToast(`Updated "${payload.title}"`, 'success')
    } else {
      dispatch(addExpense(payload))
      showToast(`Added "${payload.title}"`, 'success')
    }

    handleClose()
  }

  return (
    <AnimatePresence>
      {modalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/50 p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="card w-full max-w-md p-6"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-ink-900 dark:text-white">
                {isEditMode ? 'Edit Expense' : 'Add Expense'}
              </h2>
              <button
                onClick={handleClose}
                className="rounded-lg p-1.5 text-mist-400 hover:bg-mist-100 dark:hover:bg-ink-800"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>


            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-ink-700 dark:text-mist-200">
                  Title
                </label>
                <input
                  {...register('title', { required: 'A title is required' })}
                  placeholder="e.g. Grocery shopping"
                  className="w-full rounded-lg border border-mist-200 bg-white px-3 py-2 text-sm text-ink-900 focus:border-violet-400 focus:outline-none dark:border-ink-700 dark:bg-ink-800 dark:text-white"
                />
                {errors.title && (
                  <p className="mt-1 text-xs text-coral-500">{errors.title.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-ink-700 dark:text-mist-200">
                    Amount
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('amount', {
                      required: 'Amount is required',
                      min: { value: 0.01, message: 'Must be greater than 0' },
                    })}
                    placeholder="0.00"
                    className="w-full rounded-lg border border-mist-200 bg-white px-3 py-2 text-sm text-ink-900 focus:border-violet-400 focus:outline-none dark:border-ink-700 dark:bg-ink-800 dark:text-white"
                  />
                  {errors.amount && (
                    <p className="mt-1 text-xs text-coral-500">{errors.amount.message}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-ink-700 dark:text-mist-200">
                    Date
                  </label>
                  <input
                    type="date"
                    {...register('date', { required: 'Date is required' })}
                    className="w-full rounded-lg border border-mist-200 bg-white px-3 py-2 text-sm text-ink-900 focus:border-violet-400 focus:outline-none dark:border-ink-700 dark:bg-ink-800 dark:text-white"
                  />
                  {errors.date && (
                    <p className="mt-1 text-xs text-coral-500">{errors.date.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-ink-700 dark:text-mist-200">
                  Category
                </label>
                <select
                  {...register('category', { required: true })}
                  className="w-full rounded-lg border border-mist-200 bg-white px-3 py-2 text-sm text-ink-900 focus:border-violet-400 focus:outline-none dark:border-ink-700 dark:bg-ink-800 dark:text-white"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-ink-700 dark:text-mist-200">
                  Notes <span className="text-mist-400">(optional)</span>
                </label>
                <textarea
                  {...register('notes')}
                  rows={2}
                  placeholder="Any extra detail..."
                  className="w-full resize-none rounded-lg border border-mist-200 bg-white px-3 py-2 text-sm text-ink-900 focus:border-violet-400 focus:outline-none dark:border-ink-700 dark:bg-ink-800 dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-lg border border-mist-200 px-4 py-2 text-sm font-medium text-mist-600 hover:bg-mist-100 dark:border-ink-700 dark:text-mist-300 dark:hover:bg-ink-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-violet-500 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-600"
                >
                  {isEditMode ? 'Save Changes' : 'Add Expense'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
