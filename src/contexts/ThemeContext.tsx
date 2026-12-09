import { createContext, useState, useEffect, type ReactNode } from 'react'
export const ThemeContext = createContext({ light: false, toggle: () => {} })
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [light, setLight] = useState(() => { try { return localStorage.getItem('portfolio-theme') === 'light' } catch { return false } })
  useEffect(() => { try { localStorage.setItem('portfolio-theme', light ? 'light' : 'dark') } catch { /* Storage unavailable */ } }, [light])
  return <ThemeContext.Provider value={{ light, toggle: () => setLight(v => !v) }}>{children}</ThemeContext.Provider>
}