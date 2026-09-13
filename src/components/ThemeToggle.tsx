import { useReducedMotion } from 'framer-motion'
import { Moon, Sun } from '@phosphor-icons/react'
import { useTheme } from '../theme/ThemeContext'

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useTheme()
  const reduce = useReducedMotion()
  const next = theme === 'dark' ? 'terang' : 'gelap'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Ganti ke tema ${next}`}
      title={`Ganti ke tema ${next}`}
      className={`relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-line text-fg-secondary transition-colors hover:border-line-strong hover:text-fg-primary ${className}`}
    >
      <Sun
        size={17}
        weight={theme === 'light' ? 'fill' : 'regular'}
        className={`absolute transition-all duration-300 ${
          reduce ? '' : theme === 'light' ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'
        }`}
      />
      <Moon
        size={17}
        weight={theme === 'dark' ? 'fill' : 'regular'}
        className={`absolute transition-all duration-300 ${
          reduce ? '' : theme === 'dark' ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0'
        }`}
      />
    </button>
  )
}
