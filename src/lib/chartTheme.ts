import { useMemo } from 'react'
import { useTheme } from '../theme/ThemeContext'

export interface ChartTheme {
  income: string
  expense: string
  neutral: string
  axis: string
  axisMuted: string
  grid: string
  cursor: string
  tooltip: {
    background: string
    border: string
    borderRadius: string
    color: string
  }
  pie: string[]
  pieExpense: string[]
}

function readVar(name: string): string {
  if (typeof document === 'undefined') return ''
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

function rgb(triplet: string, alpha = 1): string {
  if (!triplet) return 'transparent'
  return alpha === 1 ? `rgb(${triplet})` : `rgb(${triplet} / ${alpha})`
}

export function useChartTheme(): ChartTheme {
  const { theme } = useTheme()

  return useMemo(() => {
    const brand = readVar('--c-brand')
    const brandBright = readVar('--c-brand-bright')
    const danger = readVar('--c-danger')
    const fg = readVar('--c-fg')
    const fgSecondary = readVar('--c-fg-secondary')
    const fgMuted = readVar('--c-fg-muted')
    const elevated = readVar('--c-elevated')
    const line = readVar('--c-line')
    const lineStrongA = readVar('--c-line-strong-a') || '0.14'
    const hover = readVar('--c-hover')

    const income = rgb(brandBright || brand)
    const expense = rgb(danger)

    return {
      income,
      expense,
      neutral: rgb(fgMuted),
      axis: rgb(fgSecondary),
      axisMuted: rgb(fgMuted),
      grid: rgb(line, 0.12),
      cursor: rgb(hover, 0.04),
      tooltip: {
        background: rgb(elevated),
        border: `1px solid ${rgb(line, Number(lineStrongA))}`,
        borderRadius: '12px',
        color: rgb(fg),
      },
      pie: [
        income,
        '#38bdf8',
        '#a78bfa',
        '#fbbf24',
        '#fb7185',
        '#2dd4bf',
        '#f472b6',
        '#818cf8',
      ],
      pieExpense: [
        expense,
        '#fb7185',
        '#f59e0b',
        '#e11d48',
        '#f43f5e',
        '#fda4af',
        '#ef4444',
        '#fbbf24',
      ],
    }
    // Recompute whenever the theme changes so CSS vars are re-read.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme])
}
