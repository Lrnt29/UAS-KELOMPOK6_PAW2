import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

const THEME_KEY = 'resep-theme'

const ThemeSwap = () => {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem(THEME_KEY) === 'dark'
  )

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'sunset' : 'winter'
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <button
      type="button"
      className="btn btn-circle btn-ghost btn-sm"
      onClick={() => setIsDark(!isDark)}
      aria-label={isDark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}

export default ThemeSwap
