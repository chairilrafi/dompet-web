import {
  ArrowDownRight,
  ArrowUpRight,
  ChartDonut,
  Plus,
  Wallet,
} from '@phosphor-icons/react'
import { formatRupiah } from '../../lib/format'

const wallets = [
  { name: 'Dompet Utama', pct: 62 },
  { name: 'Tabungan', pct: 28 },
  { name: 'Dompet Digital', pct: 10 },
]

const categories = [
  { name: 'Makan & minum', amount: 1_240_000, pct: 41 },
  { name: 'Transportasi', amount: 720_000, pct: 24 },
  { name: 'Belanja', amount: 540_000, pct: 18 },
  { name: 'Hiburan', amount: 320_000, pct: 11 },
]

const bars = [42, 68, 54, 88, 61, 96]

export default function AppPreviewMock({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden rounded-2xl border border-line bg-surface-card shadow-card backdrop-blur-sm ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand/70" />
        <span className="ml-2 text-xs text-fg-muted">dompet — dashboard</span>
      </div>

      <div className="space-y-4 p-5">
        <div className="rounded-xl border border-line bg-hover p-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs text-fg-secondary">
              <Wallet size={14} /> Saldo total
            </span>
            <span className="rounded-full bg-brand-dim px-2 py-0.5 text-[10px] font-medium text-brand-bright">
              Feb 2026
            </span>
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-fg-primary">
            {formatRupiah(12_480_000)}
          </p>
          <div className="mt-3 flex gap-4 text-xs">
            <span className="flex items-center gap-1 text-brand-bright">
              <ArrowUpRight size={13} weight="bold" /> +{formatRupiah(7_200_000)}
            </span>
            <span className="flex items-center gap-1 text-danger">
              <ArrowDownRight size={13} weight="bold" /> -{formatRupiah(3_100_000)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-line bg-hover p-3">
            <p className="text-[11px] text-fg-secondary">Tren 6 bulan</p>
            <div className="mt-3 flex h-16 items-end gap-1.5">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-brand/70"
                  style={{ height: `${h}%`, opacity: 0.45 + (i / bars.length) * 0.55 }}
                />
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-line bg-hover p-3">
            <p className="flex items-center gap-1 text-[11px] text-fg-secondary">
              <ChartDonut size={12} /> Per kategori
            </p>
            <ul className="mt-2 space-y-1.5">
              {categories.slice(0, 3).map((c) => (
                <li key={c.name} className="flex items-center justify-between text-[10px]">
                  <span className="truncate text-fg-secondary">{c.name}</span>
                  <span className="tabular-nums text-fg-muted">{c.pct}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-line bg-hover p-3">
          <p className="text-[11px] text-fg-secondary">Distribusi dompet</p>
          <ul className="mt-2 space-y-2">
            {wallets.map((w) => (
              <li key={w.name}>
                <div className="mb-1 flex justify-between text-[10px] text-fg-secondary">
                  <span>{w.name}</span>
                  <span className="tabular-nums">{w.pct}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-hover-strong">
                  <div className="h-full rounded-full bg-brand" style={{ width: `${w.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export function AppPreviewWindow({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`grid gap-4 rounded-2xl border border-line bg-surface-card p-4 shadow-card backdrop-blur-sm sm:grid-cols-2 sm:p-5 ${className}`}
    >
      <div className="space-y-3">
        <p className="text-xs font-medium text-fg-secondary">Pemasukan vs pengeluaran</p>
        <div className="flex h-40 items-end gap-3">
          {[55, 72, 48, 90, 66, 100].map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
              <div className="flex h-32 w-full items-end justify-center gap-1">
                <div className="w-1/2 rounded-t bg-brand/45" style={{ height: `${h * 0.7}%` }} />
                <div className="w-1/2 rounded-t bg-danger/70" style={{ height: `${h}%` }} />
              </div>
              <span className="text-[9px] text-fg-muted">
                {['Sep', 'Okt', 'Nov', 'Des', 'Jan', 'Feb'][i]}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <p className="text-xs font-medium text-fg-secondary">Pengeluaran per kategori</p>
        <ul className="space-y-3">
          {categories.map((c, i) => (
            <li key={c.name}>
              <div className="mb-1 flex items-center justify-between text-[11px]">
                <span className="text-fg-primary">{c.name}</span>
                <span className="tabular-nums text-fg-secondary">{formatRupiah(c.amount)}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-hover-strong">
                <div
                  className="h-full rounded-full bg-brand"
                  style={{ width: `${100 - i * 18}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 rounded-xl border border-line bg-hover px-3 py-2 text-[11px] text-fg-secondary">
          <Plus size={12} weight="bold" /> Catat transaksi baru
        </div>
      </div>
    </div>
  )
}
