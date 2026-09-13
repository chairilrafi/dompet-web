import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../api/auth'
import { useAuth } from '../auth/AuthContext'
import AuthLayout from '../components/auth/AuthLayout'
import PasswordInput from '../components/auth/PasswordInput'
import ErrorBanner from '../components/ErrorBanner'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { setAuth } = useAuth()
  const navigate = useNavigate()

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const auth = await login(email, password)
      setAuth(auth)
      navigate('/dashboard')
    } catch {
      setError('Email atau password salah')
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthLayout
      title="Masuk"
      subtitle="Selamat datang kembali"
      footer={
        <>
          Belum punya akun?{' '}
          <Link className="font-medium text-brand-bright hover:underline" to="/register">
            Daftar
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        {error && <ErrorBanner message={error} />}
        <div>
          <label htmlFor="login-email" className="mb-1 block text-sm text-fg-secondary">
            Email
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
            className={`field ${error ? 'border-danger focus:border-danger' : ''}`}
          />
        </div>
        <div>
          <label htmlFor="login-password" className="mb-1 block text-sm text-fg-secondary">
            Password
          </label>
          <PasswordInput
            id="login-password"
            value={password}
            onChange={setPassword}
            invalid={Boolean(error)}
          />
        </div>
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-brand py-2.5 font-semibold text-onbrand transition-colors hover:bg-brand-bright active:scale-[0.99] disabled:opacity-60"
        >
          {busy ? 'Memproses…' : 'Masuk'}
        </button>
      </form>
    </AuthLayout>
  )
}
