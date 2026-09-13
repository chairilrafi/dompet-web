import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle } from '@phosphor-icons/react'
import ThemeToggle from '../ThemeToggle'

const bullets = [
  'Semua dompet & transaksi di satu tempat',
  'Analitik pengeluaran per kategori',
  'Gratis, tanpa iklan, data milikmu',
]

export default function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string
  subtitle: string
  children: ReactNode
  footer: ReactNode
}) {
  return (
    <div className="min-h-screen bg-bg text-fg-primary">
      <div className="fixed right-4 top-4 z-20">
        <ThemeToggle />
      </div>
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-16">
        {/* Brand panel */}
        <section className="hidden lg:block">
          <Link to="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <span className="text-brand-bright">◆</span>dompet
          </Link>
          <h2 className="mt-8 max-w-sm text-3xl font-bold leading-tight tracking-tight">
            Uangmu, dalam <span className="text-brand-bright">kendali.</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg-secondary">
            Catat pemasukan dan pengeluaran, pantau saldo tiap dompet, dan lihat ke mana uangmu
            pergi setiap bulan.
          </p>
          <ul className="mt-8 space-y-3">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm text-fg-secondary">
                <CheckCircle size={18} className="mt-0.5 shrink-0 text-brand-bright" />
                {b}
              </li>
            ))}
          </ul>
        </section>

        {/* Form panel */}
        <section className="w-full">
          <div className="mx-auto w-full max-w-sm">
            <Link
              to="/"
              className="mb-8 flex items-center gap-2 text-lg font-semibold tracking-tight lg:hidden"
            >
              <span className="text-brand-bright">◆</span>dompet
            </Link>
            <div className="rounded-2xl border border-line bg-surface-card p-8 backdrop-blur-sm">
              <h1 className="text-xl font-semibold tracking-tight text-fg-primary">{title}</h1>
              <p className="mt-1 text-sm text-fg-secondary">{subtitle}</p>
              <div className="mt-6">{children}</div>
            </div>
            <div className="mt-5 text-center text-sm text-fg-secondary">{footer}</div>
          </div>
        </section>
      </div>
    </div>
  )
}
