import { useEffect } from 'react'
import { useSelector } from 'react-redux'

// Keeps the <html> element's "dark" class in sync with Redux state
// (state.ui.darkMode). Tailwind's darkMode: 'class' strategy reads that
// class to decide which color tokens to apply.

export function useTheme() {
  const darkMode = useSelector((state) => state.ui.darkMode)

  useEffect(() => {
    const root = document.documentElement
    if (darkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [darkMode])

  return darkMode
}
