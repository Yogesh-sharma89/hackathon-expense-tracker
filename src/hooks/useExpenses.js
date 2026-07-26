import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { createSelector } from '@reduxjs/toolkit'

// Base selectors — just pull the raw slice values out of the store.
const selectExpensesState = (state) => state.expenses

// `createSelector` memoizes derived data: it only recomputes when
// `expenses` actually changes, 

const selectAllExpenses = createSelector(selectExpensesState, (s) => s.expenses)
const selectLoading = createSelector(selectExpensesState, (s) => s.loading)
const selectSelectedExpense = createSelector(selectExpensesState, (s) => s.selectedExpense)

// Total spend across every expense currently in the store.
const selectTotalSpend = createSelector(selectAllExpenses, (expenses) =>
  expenses.reduce((sum, exp) => sum + Number(exp.amount), 0)
)

// This month's total — used by the "This Month" stat card.

const selectThisMonthTotal = createSelector(selectAllExpenses, (expenses) => {
  const now = new Date();

  return expenses
    .filter((exp) => {
      const d = new Date(exp.date)
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()
    })
    .reduce((sum, exp) => sum + Number(exp.amount), 0)
})

/**
 * Central hook for any component that needs expense data.
 * Handles search + category filter + sort entirely client-side via useMemo,
 * so the Redux store itself stays the single, un-filtered source of truth —
 * filters are "view state" the table asks for, not something we mutate the
 * store with.
 */


export function useExpenses({ search = '', category = 'All', sortBy = 'date-desc' } = {}) {
  const expenses = useSelector(selectAllExpenses)
  const loading = useSelector(selectLoading)
  const selectedExpense = useSelector(selectSelectedExpense)
  const totalSpend = useSelector(selectTotalSpend)
  const thisMonthTotal = useSelector(selectThisMonthTotal)

  const filteredExpenses = useMemo(() => {
    
    let result = [...expenses]

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      result = result.filter(
        (exp) =>
          exp.title.toLowerCase().includes(q) || exp.category.toLowerCase().includes(q)
      )
    }

    if (category !== 'All') {
      result = result.filter((exp) => exp.category === category)
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case 'date-asc':
          return new Date(a.date) - new Date(b.date)
        case 'date-desc':
          return new Date(b.date) - new Date(a.date)
        case 'amount-asc':
          return Number(a.amount) - Number(b.amount)
        case 'amount-desc':
          return Number(b.amount) - Number(a.amount)
        default:
          return 0
      }
    })

    return result
  }, [expenses, search, category, sortBy])

  return {
    expenses,
    filteredExpenses,
    loading,
    selectedExpense,
    totalSpend,
    thisMonthTotal,
  }
}
