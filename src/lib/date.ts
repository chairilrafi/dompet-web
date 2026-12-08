import { format } from 'date-fns'

/**
 * Tanggal transaksi disimpan pada tengah malam waktu lokal (WITA) dan API membaca
 * tanggal tanpa offset sebagai waktu lokal. Karena itu tanggal ke API harus dikirim
 * sebagai "yyyy-MM-dd" — JANGAN pakai toISOString(), yang menggeser ke UTC dan bisa
 * membuang transaksi awal bulan.
 */
export function toDateParam(d: Date): string {
  return format(d, 'yyyy-MM-dd')
}

/** Parse "2026-09-01" atau ISO ke Date lokal (bukan UTC) agar tidak bergeser sehari. */
export function fromDateParam(value: string): Date {
  if (value.length === 10) {
    const [y, m, d] = value.split('-').map(Number)
    return new Date(y, m - 1, d)
  }
  return new Date(value)
}
