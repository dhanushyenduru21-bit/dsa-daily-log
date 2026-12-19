// Theme hook: light / dark, persisted in localStorage, default = system preference.
// data-theme is set on <html> so the CSS switches themes.

import { useState, useEffect } from 'react'

const KEY = 'dsa-theme'

export function useTheme() {
  // start from localStorage, fall back to system preference
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(KEY)
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem(KEY, theme)
  }, [theme])

  const toggleTheme = () =>
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))

  return { theme, toggleTheme }
}
