# dompet-web

Frontend untuk aplikasi manajemen dompet. React + Vite + TypeScript + Tailwind (tema terang/gelap) + TanStack Query + Recharts + Framer Motion.

## Prasyarat

- Node.js 18+
- `dompet-api` berjalan di port 8020

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:8021 (proxy /api -> http://localhost:8020)
```

## Build

```bash
npm run build      # output ke dist/
npm run preview    # preview hasil build
```

## Test

```bash
npm test           # vitest run
npm run lint       # oxlint
```

## Struktur

```
src/
  api/              # axios client + interceptor JWT, endpoint calls
  auth/             # AuthContext, ProtectedRoute
  theme/            # ThemeContext (terang/gelap, persist di localStorage)
  components/       # komponen UI bersama (Layout, SlideOver, dll)
    landing/        # LandingNav, AppPreviewMock, Reveal, FaqItem
    auth/           # AuthLayout, PasswordInput
  lib/              # format.ts, chartTheme.ts
  pages/            # Landing, Login, Register, Dashboard, dst
  test/             # test setup
  App.tsx           # routing
  main.tsx          # providers (QueryClient, Router, Theme, Auth)
```

## Halaman

- `/` — Landing page publik (hero, cara kerja, fitur, FAQ, CTA). Kalau sudah login, CTA berubah jadi "Buka Dashboard".
- `/login`, `/register` — autentikasi (JWT disimpan di localStorage)
- `/dashboard` — Dashboard (saldo + pie chart pengeluaran per kategori)
- `/transactions` — catat & hapus transaksi
- `/wallets` — kelola dompet
- `/categories` — kelola kategori
- `/analytics` — tren 6 bulan terakhir
- `*` — halaman 404

## Tema

Aplikasi mendukung tema terang dan gelap. Preferensi disimpan di `localStorage` dan default mengikuti `prefers-color-scheme`. Toggle tersedia di landing page, halaman auth, dan top nav aplikasi. Token warna didefinisikan sebagai CSS variables di `src/index.css` dan dipakai lewat Tailwind (`bg-bg`, `text-fg-primary`, `border-line`, `bg-brand`, dst). Grafik Recharts membaca warna lewat `src/lib/chartTheme.ts`.
