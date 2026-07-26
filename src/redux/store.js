import { configureStore } from '@reduxjs/toolkit'
import expenseReducer from './slices/expenseSlice'
import uiReducer from './slices/uiSlice'

// `configureStore` wires our slice reducers together into one root reducer,
// and sets up the Redux DevTools + sensible middleware this is the "properly configured"

export const store = configureStore({
  reducer: {
    expenses: expenseReducer, // state.expenses -> { expenses, selectedExpense, loading }
    ui: uiReducer, // state.ui -> { darkMode, sidebarOpen, modalOpen }
  },
})

export default store
