import { createSlice, nanoid } from '@reduxjs/toolkit'
import { dummyExpenses } from '../../data/dummyExpenses'

// ─────────────────────────────────────────────────────────────────────────
// REDUX FLOW EXPLAINED (for the hackathon walkthrough):
//
// 1. `initialState` is the single source of truth for everything expense-related.
// 2. `createSlice` auto-generates action creators + a reducer from the
//    `reducers` object below — e.g. writing `addExpense` here gives us
//    `expenseActions.addExpense(payload)` to dispatch AND a case in the
//    reducer that handles it. No switch statements, no manually written
//    action types.
// 3. Components never mutate state directly — they call `dispatch(addExpense(data))`.
//    Under the hood, Redux Toolkit uses Immer, so the "mutating" code below
//    (e.g. `state.expenses.push(...)`) is actually producing a new
//    immutable state tree safely.
// 4. Components read state back out with `useSelector`, usually through the
//    memoized selectors at the bottom of this file (built with `createSelector`
//    so they don't recompute unless their inputs actually change).
// ─────────────────────────────────────────────────────────────────────────

const initialState = {
  expenses: dummyExpenses, // seeded with realistic dummy data on first load
  selectedExpense: null, // the expense currently open in the edit modal (null = "add" mode)
  loading: false, // drives the loading skeletons on the dashboard/table
}

const expenseSlice = createSlice({
  name: 'expenses',
  initialState,
  reducers: {
    // Simulates an initial fetch — flips `loading` on, the component below
    // flips it off again after a short delay to demonstrate the skeleton UI.
    setLoading: (state, action) => {
      state.loading = action.payload
    },

    // Adds a brand-new expense. `nanoid()` (bundled with Redux Toolkit) gives
    // us a collision-safe unique id without another dependency.
    addExpense: (state, action) => {
      const newExpense = {
        id: nanoid(),
        ...action.payload,
      }
      state.expenses.unshift(newExpense) // newest first
    },

    // Updates an existing expense in place, matched by id.
    updateExpense: (state, action) => {
      const { id, ...changes } = action.payload
      const existing = state.expenses.find((exp) => exp.id === id)
      if (existing) {
        Object.assign(existing, changes)
      }
    },

    // Removes an expense by id.
    deleteExpense: (state, action) => {
      state.expenses = state.expenses.filter((exp) => exp.id !== action.payload)
    },

    // Sets which expense is "selected" — used to pre-fill the edit modal.
    // Passing `null` clears the selection (i.e. "add new" mode).
    selectExpense: (state, action) => {
      state.selectedExpense = action.payload
    },
  },
})

export const { setLoading, addExpense, updateExpense, deleteExpense, selectExpense } =
  expenseSlice.actions

export default expenseSlice.reducer
