// src/components/DarkModeProvider.tsx
'use client'

import { useEffect } from 'react'

export default function DarkModeProvider() {
  useEffect(() => {
    const applyDarkMode = () => {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      if (isDark) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }

    applyDarkMode()  // применить сразу

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    media.addEventListener('change', applyDarkMode)
    return () => media.removeEventListener('change', applyDarkMode)
  }, [])

  return null
}
