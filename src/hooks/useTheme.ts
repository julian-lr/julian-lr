import { useCallback, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

const getSystemTheme = (): Theme =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'

export default function useTheme() {
  const getInitial = (): Theme => {
    if (typeof window === 'undefined') return 'light'
    let saved: string | null = null
    try {
      saved = localStorage.getItem('theme')
    } catch {
      // storage unavailable
    }
    return saved === 'light' || saved === 'dark' ? saved : getSystemTheme()
  }

  const [theme, setThemeState] = useState<Theme>(getInitial)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (e: MediaQueryListEvent) => {
      // only follow system changes when the user hasn't set an explicit preference
      if (!localStorage.getItem('theme')) setThemeState(e.matches ? 'dark' : 'light')
    }
    if (mq.addEventListener) mq.addEventListener('change', handler)
    else mq.addListener(handler)
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', handler)
      else mq.removeListener(handler)
    }
  }, [])

  // Only an explicit toggle is saved, so the site keeps following the system until then
  const setTheme = useCallback((t: Theme) => {
    setThemeState(t)
    try {
      localStorage.setItem('theme', t)
    } catch {
      // ignore storage errors
    }
  }, [])

  return { theme, setTheme }
}
