import { createContext, useCallback, useContext, useState } from 'react'
import { nanoid } from '@reduxjs/toolkit'

// Toasts are transient, view-only feedback (not app data), so they live in
// a small React Context rather than in Redux — this keeps the store focused
// on the two slices the app actually needs to persist/derive data from.

const ToastContext = createContext(null)

export function ToastProvider({ children }) {

  const [toasts, setToasts] = useState([])

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const showToast = useCallback(
    (message, type = 'success') => {
      const id = nanoid()
      setToasts((prev) => [...prev, { id, message, type }])
      setTimeout(() => removeToast(id), 3000) //it simply means toast will remove in 3 seconds 
    },
    [removeToast]
  )

  return (
    <ToastContext.Provider value={{ toasts, showToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within a ToastProvider')
  return ctx
}
