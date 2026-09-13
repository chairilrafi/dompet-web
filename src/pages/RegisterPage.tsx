import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../api/auth'
import { useAuth } from '../auth/AuthContext'
import AuthLayout from '../components/auth/AuthLayout'
import PasswordInput from '../components/auth/PasswordInput'
import ErrorBanner from '../components/ErrorBanner'

export default function RegisterPage() {
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { setAuth } = useAuth()
  const navigate = useNavigate()

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    if (password.length < 6) {
      setError('Password minimal 6 karakter')
      return
    }
    setBusy(true)
    try {
      const auth = await register(email, password, displayName)
      setAuth(auth)
      navigate('/dashboard')
    } catch {
      setError('Pendaftaran gagal. Periksa input Anda.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthLayout
      title="Daftar"
      subtitle="Buat akun gratis dalam satu menit"
      footer={
        <>
          Sudah punya akun?{' '}
          <Link className="font-medium text-brand-bright hover:underline" to="/login">
            Masuk
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        {error && <ErrorBanner message={error} />}
        <div>
          <label htmlFor="register-name" className="mb-1 block text-sm text-fg-secondary">
            Nama
          </label>
          <input
            id="register-name"
            autoComplete="name"
            placeholder="Nama kamu"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            required
            autoFocus
            className={`field ${error ? 'border-danger focus:border-danger' : ''}`}
          />
        </div>
        <div>
          <label htmlFor="register-email" className="mb-1 block text-sm text-fg-secondary">
            Email
          </label>
          <input
            id="register-email"
            type="email"
            autoComplete="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={`field ${error ? 'border-danger focus:border-danger' : ''}`}
          />
        </div>
        <div>
          <label htmlFor="register-password" className="mb-1 block text-sm text-fg-secondary">
            Password
          </label>
          <PasswordInput
            id="register-password"
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
            invalid={Boolean(error)}
            describedBy="register-password-hint"
          />
          <p id="register-password-hint" className="mt-1 text-xs text-fg-muted">
            Minimal 6 karakter.
          </p>
        </div>
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-brand py-2.5 font-semibold text-onbrand transition-colors hover:bg-brand-bright active:scale-[0.99] disabled:opacity-60"
        >
          {busy ? 'Memproses…' : 'Daftar'}
        </button>
      </form>
    </AuthLayout>
  )
}
