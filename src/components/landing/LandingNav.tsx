import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { List, X } from '@phosphor-icons/react'
import { useAuth } from '../../auth/AuthContext'
import Logo from '../Logo'
import ThemeToggle from '../ThemeToggle'

const links = [
  { href: '#fitur', label: 'Fitur' },
  { href: '#cara-kerja', label: 'Cara kerja' },
  { href: '#faq', label: 'FAQ' },
]

export default function LandingNav() {
  const { token } = useAuth()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" aria-label="Dompet - beranda">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Landing">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-sm text-fg-secondary transition-colors hover:bg-hover hover:text-fg-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {token ? (
            <Link
              to="/dashboard"
              className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-onbrand transition-colors hover:bg-brand-bright"
            >
              Buka Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden rounded-full px-3 py-2 text-sm font-medium text-fg-secondary transition-colors hover:text-fg-primary sm:inline-flex"
              >
                Masuk
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-onbrand transition-colors hover:bg-brand-bright"
              >
                Daftar
              </Link>
            </>
          )}
          <button
            type="button"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="rounded-lg border border-line p-2 text-fg-secondary transition-colors hover:text-fg-primary md:hidden"
          >
            {open ? <X size={17} /> : <List size={17} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line px-4 py-3 md:hidden" aria-label="Landing">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-fg-secondary hover:bg-hover hover:text-fg-primary"
                >
                  {l.label}
                </a>
              </li>
            ))}
            {!token && (
              <li>
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-fg-secondary hover:bg-hover hover:text-fg-primary"
                >
                  Masuk
                </Link>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  )
}
