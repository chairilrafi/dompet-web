import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import ThemeToggle from '../components/ThemeToggle'

export default function NotFoundPage() {
  const { token } = useAuth()

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center gap-4 bg-bg px-4 text-center text-fg-primary">
      <div className="fixed right-4 top-4">
        <ThemeToggle />
      </div>
      <p className="text-7xl font-bold text-brand-bright">404</p>
      <h1 className="text-xl font-semibold text-fg-primary">Halaman tidak ditemukan</h1>
      <p className="max-w-sm text-sm text-fg-secondary">
        Halaman yang kamu cari tidak ada atau sudah dipindah.
      </p>
      <div className="mt-2 flex gap-3">
        {token ? (
          <Link
            to="/dashboard"
            className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-onbrand transition-colors hover:bg-brand-bright"
          >
            Kembali ke Dashboard
          </Link>
        ) : (
          <>
            <Link
              to="/"
              className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-onbrand transition-colors hover:bg-brand-bright"
            >
              Kembali ke Beranda
            </Link>
            <Link
              to="/login"
              className="rounded-full border border-line px-5 py-2 text-sm font-medium text-fg-primary transition-colors hover:border-line-strong hover:bg-hover"
            >
              Masuk
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
