import { ArrowSquareOut, Heart, User } from '@phosphor-icons/react'
import { useAuth } from '../auth/AuthContext'
import PageHeader from '../components/PageHeader'
import SpotlightCard from '../components/SpotlightCard'
import { DONATE_MESSAGE_SHORT, DONATE_PLATFORMS } from '../lib/donate'

export default function ProfilePage() {
  const { displayName, email } = useAuth()

  const initials = (displayName ?? '?')
    .split(' ')
    .filter(Boolean)
    .map((s) => s[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  const platforms = DONATE_PLATFORMS.filter((p) => p.url.trim() !== '')

  return (
    <div className="space-y-6">
      <PageHeader title="Profil" subtitle="Info akun dan dukungan" />

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
      <SpotlightCard className="p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-dim text-xl font-semibold text-brand-bright">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="flex items-center gap-2 truncate text-lg font-semibold text-fg-primary">
              <User size={18} className="shrink-0 text-fg-secondary" />
              {displayName ?? '—'}
            </p>
            <p className="truncate text-sm text-fg-secondary">{email ?? '—'}</p>
          </div>
        </div>
      </SpotlightCard>

      <SpotlightCard className="overflow-hidden p-0">
        <div className="p-6 pb-5">
          <h3 className="flex items-center gap-2 font-semibold text-fg-primary">
            <Heart size={18} className="text-brand-bright" weight="fill" /> Dukung Pengembangan
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-fg-secondary">{DONATE_MESSAGE_SHORT}</p>
        </div>
        {platforms.length === 0 ? (
          <p className="mx-6 mb-6 rounded-xl border border-dashed border-line px-4 py-3 text-sm text-fg-muted">
            Link donasi lagi disiapkan — cek lagi nanti ya.
          </p>
        ) : (
          <ul className="divide-y divide-line border-t border-line">
            {platforms.map((p) => (
              <li key={p.key}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex w-full items-center gap-4 px-6 py-4 transition-colors hover:bg-brand-dim/40"
                >
                  <span
                    aria-hidden
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-lg font-bold text-white shadow-sm"
                    style={{ background: `linear-gradient(135deg, ${p.accent}, ${p.accent}cc)` }}
                  >
                    {p.name.charAt(0)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-fg-primary">{p.name}</span>
                    <span className="block truncate text-xs tabular-nums text-fg-muted">
                      {p.handle}
                    </span>
                  </span>
                  <ArrowSquareOut
                    size={16}
                    className="shrink-0 text-fg-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-bright"
                  />
                </a>
              </li>
            ))}
          </ul>
        )}
      </SpotlightCard>
      </div>
    </div>
  )
}
