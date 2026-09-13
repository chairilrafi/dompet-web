// Konfigurasi section donasi di halaman Profil.
// Cara pakai: isi `url` dengan link halaman donasimu di tiap platform.
// Platform yang `url`-nya kosong otomatis tidak ditampilkan.

export interface DonatePlatform {
  key: string
  name: string
  /** Teks kecil di bawah nama, mis. "saweria.co/chairilraffi" */
  handle: string
  url: string
  /** Warna monogram (brand platform), format hex */
  accent: string
}

export const DONATE_MESSAGE_SHORT =
  'Suka aplikasi-aplikasi gratis ini? Traktir saya kopi biar tetap semangat ngoding!'

export const DONATE_MESSAGE_FULL = `Halo, terima kasih sudah mampir! Saya membangun aplikasi-aplikasi gratis — tanpa iklan, tanpa biaya langganan.

Kalau aplikasi-aplikasi ini berguna buatmu, traktir saya kopi biar tetap semangat ngoding dan bantu bayar biaya server/domain. Nggak ada paksaan — memakai aplikasinya saja sudah sangat membantu. Terima kasih banyak atas support-nya!`

export const DONATE_PLATFORMS: DonatePlatform[] = [
  {
    key: 'saweria',
    name: 'Saweria',
    handle: 'saweria.co/chairilraffi',
    url: 'https://saweria.co/chairilraffi',
    accent: '#f59e0b',
  },
  {
    key: 'sociabuzz',
    name: 'Sociabuzz',
    handle: 'sociabuzz.com/chairilraffi',
    url: 'https://sociabuzz.com/chairilraffi/tribe',
    accent: '#10b981',
  },
  {
    key: 'trakteer',
    name: 'Trakteer',
    handle: 'trakteer.id/chairil_rafi_purnama',
    url: 'https://trakteer.id/chairil_rafi_purnama/gift',
    accent: '#ef4444',
  },
  { key: 'bmc', name: 'Buy Me a Coffee', handle: '', url: '', accent: '#eab308' },
]
