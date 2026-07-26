import { createSlice } from '@reduxjs/toolkit'

// This slice owns pure "UI state" — things that affect how the app looks,
// not the actual expense data. Keeping it separate from expenseSlice is a
// deliberate Redux Toolkit pattern, so that they can scale easily

// Read the user's OS preference once on load so dark mode isn't jarring.

const prefersDark =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-color-scheme: dark)').matches

const initialState = {
  darkMode: prefersDark,
  sidebarOpen: false, // controls the mobile off-canvas sidebar
  modalOpen: false, // controls the Add/Edit Expense modal
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode //it simple just tooglw the current mode 
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    closeSidebar: (state) => {
      state.sidebarOpen = false
    },
    openModal: (state) => {
      state.modalOpen = true
    },
    closeModal: (state) => {
      state.modalOpen = false
    },
  },
})

export const { toggleDarkMode, toggleSidebar, closeSidebar, openModal, closeModal } =
  uiSlice.actions

export default uiSlice.reducer
