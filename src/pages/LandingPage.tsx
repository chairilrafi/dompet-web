import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ChartDonut,
  CheckCircle,
  CreditCard,
  Funnel,
  Heart,
  Lock,
  Plus,
  ShieldCheck,
  Sparkle,
  Tag,
  TrendUp,
  Wallet,
} from '@phosphor-icons/react'
import { useAuth } from '../auth/AuthContext'
import { DONATE_MESSAGE_SHORT, DONATE_PLATFORMS } from '../lib/donate'
import Logo from '../components/Logo'
import AppPreviewMock, { AppPreviewWindow } from '../components/landing/AppPreviewMock'
import FaqItem from '../components/landing/FaqItem'
import LandingNav from '../components/landing/LandingNav'
import { Reveal, StaggerGroup, StaggerItem } from '../components/landing/Reveal'

const ease = [0.22, 1, 0.36, 1] as const

const facts = [
  { icon: Sparkle, label: '100% gratis', detail: 'Tanpa langganan, tanpa iklan.' },
  { icon: Lock, label: 'Data milikmu', detail: 'Saldo & transaksi hanya untuk akunmu.' },
  { icon: CreditCard, label: 'Rupiah (IDR)', detail: 'Format angka Indonesia otomatis.' },
  { icon: ShieldCheck, label: 'Aman & privat', detail: 'Data tidak diperjualbelikan.' },
]

const steps = [
  {
    icon: Plus,
    title: 'Catat transaksi',
    body: 'Pemasukan dan pengeluaran masuk dalam hitungan detik — pilih dompet, kategori, jumlah, tanggal.',
  },
  {
    icon: Wallet,
    title: 'Atur dompet & kategori',
    body: 'Pisahkan uang tunai, rekening, dan e-wallet. Kelompokkan pengeluaran dengan label yang masuk akal.',
  },
  {
    icon: TrendUp,
    title: 'Lihat analitik',
    body: 'Tren enam bulan, rincian per kategori, dan rekap per dompet — supaya keputusanmu berbasis data.',
  },
]

const features = [
  {
    icon: Wallet,
    title: 'Multi-dompet',
    body: 'Pantau saldo tunai, bank, dan dompet digital sekaligus. Saldo dihitung dari saldo awal plus mutasi.',
  },
  {
    icon: Tag,
    title: 'Kategori fleksibel',
    body: 'Kelompokkan pemasukan dan pengeluaran sesuai kebiasaanmu, bukan template orang lain.',
  },
  {
    icon: Funnel,
    title: 'Filter & pencarian',
    body: 'Saring transaksi per tanggal, kategori, dompet, dan tipe. Cari catatan spesifik dengan cepat.',
  },
  {
    icon: ChartDonut,
    title: 'Analitik visual',
    body: 'Grafik tren, donut per kategori, dan perbandingan antar periode dalam satu halaman.',
  },
  {
    icon: CreditCard,
    title: 'Native Rupiah',
    body: 'Semua angka terformat Rupiah dengan pemisah ribuan. Tidak perlu hitung manual.',
  },
  {
    icon: CheckCircle,
    title: 'Ringan & fokus',
    body: 'Tanpa iklan dan fitur yang tak perlu. Aplikasi dimuat cepat dan fokus pada pencatatan.',
  },
]

// CONTOH ILUSTRATIF — ganti dengan kutipan & angka nyata bila sudah ada pengguna.
const testimonials = [
  {
    quote:
      'Catatan contoh: “Baru sadar pengeluaran makan sebulan bisa segitu. Sekarang lebih sadar sebelum checkout.”',
    name: 'Contoh pengguna',
    role: 'Ilustrasi tampilan',
  },
  {
    quote:
      'Catatan contoh: “Semua dompet kelihatan di satu layar. Gak perlu buka tiga aplikasi beda.”',
    name: 'Contoh pengguna',
    role: 'Ilustrasi tampilan',
  },
  {
    quote:
      'Catatan contoh: “Laporannya cukup detail buat aku yang suka angka, tapi tetap gampang dibaca.”',
    name: 'Contoh pengguna',
    role: 'Ilustrasi tampilan',
  },
]

const faqs = [
  {
    q: 'Apakah Dompet gratis?',
    a: 'Ya. Dompet dibuat untuk penggunaan pribadi dan tidak memungut biaya, tidak memasang iklan, serta tidak menjual data.',
  },
  {
    q: 'Di mana data saya disimpan?',
    a: 'Data transaksi tersimpan di database milik aplikasi ini dan dikaitkan ke akunmu. Semua endpoint di-scope ke user yang login, jadi kamu hanya bisa melihat datamu sendiri.',
  },
  {
    q: 'Apakah bisa menyimpan beberapa dompet?',
    a: 'Bisa. Kamu dapat menambahkan beberapa dompet (tunai, rekening, e-wallet) dan memindahkan pencatatan transaksi ke dompet yang sesuai.',
  },
  {
    q: 'Apakah data bisa diekspor?',
    a: 'Belum. Ekspor data masih di luar cakupan versi saat ini, tapi terbuka untuk ditambahkan nanti.',
  },
  {
    q: 'Apakah data saya aman?',
    a: 'Ya. Kata sandimu disimpan dalam bentuk hash (tidak bisa dibaca balik), koneksi ke server terenkripsi (HTTPS), dan setiap endpoint hanya mengembalikan data milik akunmu. Data tidak diperjualbelikan ke pihak mana pun.',
  },
]

export default function LandingPage() {
  const { token } = useAuth()
  const reduce = useReducedMotion()
  const primaryTo = token ? '/dashboard' : '/register'
  const primaryLabel = token ? 'Buka Dashboard' : 'Mulai gratis'

  return (
    <div className="min-h-screen bg-bg text-fg-primary">
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-3 focus:py-2 focus:font-medium focus:text-onbrand"
      >
        Lewati ke konten
      </a>
      <LandingNav />

      <main id="konten">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease }}
            >
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-bright">
                Keuangan pribadi
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
                Catat uang, baca polanya,
                <br />
                <span className="text-brand-bright">tenang.</span>
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-fg-secondary">
                Kelola semua dompet, transaksi, dan analitik dalam satu tempat. Gratis, tanpa iklan,
                dan data tetap milikmu.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to={primaryTo}
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-onbrand transition-colors hover:bg-brand-bright"
                >
                  {primaryLabel} <ArrowRight size={16} weight="bold" />
                </Link>
                {!token && (
                  <Link
                    to="/login"
                    className="inline-flex items-center rounded-full border border-line px-5 py-2.5 text-sm font-medium text-fg-primary transition-colors hover:border-line-strong hover:bg-hover"
                  >
                    Masuk
                  </Link>
                )}
              </div>
              <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs text-fg-secondary">
                <li className="flex items-center gap-1.5">
                  <CheckCircle size={14} className="text-brand-bright" /> Tanpa kartu kredit
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle size={14} className="text-brand-bright" /> Setup &lt; 1 menit
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle size={14} className="text-brand-bright" /> Rupiah native
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease }}
            >
              <AppPreviewMock />
            </motion.div>
          </div>
        </section>

        {/* Trust bar */}
        <section className="border-y border-line bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <StaggerGroup className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {facts.map((f) => (
                <StaggerItem key={f.label} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-dim text-brand-bright">
                    <f.icon size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-fg-primary">{f.label}</p>
                    <p className="text-xs text-fg-secondary">{f.detail}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* Cara kerja */}
        <section id="cara-kerja" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <Reveal className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-bright">
              Cara kerja
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Tiga langkah, lalu kebiasaanmu terbentuk.
            </h2>
          </Reveal>
          <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <StaggerItem key={s.title}>
                <div className="h-full rounded-2xl border border-line bg-surface-card p-6 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-dim text-brand-bright">
                      <s.icon size={19} />
                    </span>
                    <span className="text-2xl font-bold tabular-nums text-fg-muted/50">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-semibold text-fg-primary">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-secondary">{s.body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* Fitur */}
        <section id="fitur" className="border-y border-line bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
            <Reveal className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-bright">
                Fitur
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Yang benar-benar kamu pakai tiap hari.
              </h2>
              <p className="mt-3 text-sm text-fg-secondary">
                Bukan daftar fitur yang mengesankan di brosur, tapi yang membuat pencatatan tetap
                jalan.
              </p>
            </Reveal>
            <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <StaggerItem key={f.title}>
                  <div className="h-full rounded-2xl border border-line bg-bg p-5 transition-colors hover:border-line-strong">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-dim text-brand-bright">
                      <f.icon size={18} />
                    </span>
                    <h3 className="mt-4 font-semibold text-fg-primary">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">{f.body}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* Screenshot produk */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <Reveal className="mx-auto max-w-xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-bright">
              Tampilan
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Semua yang penting, satu layar.
            </h2>
            <p className="mt-3 text-sm text-fg-secondary">
              Ilustrasi tampilan dashboard dan halaman analitik.
            </p>
          </Reveal>
          <Reveal className="mt-10" delay={0.1}>
            <AppPreviewWindow />
          </Reveal>
        </section>

        {/* Testimoni (contoh ilustratif) */}
        <section className="border-y border-line bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
            <Reveal className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-bright">
                Komentar
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Contoh reaksi pengguna.
              </h2>
              <p className="mt-3 text-sm text-fg-secondary">
                Kutipan di bawah adalah contoh ilustratif untuk tampilan, bukan testimoni pengguna
                nyata.
              </p>
            </Reveal>
            <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-3">
              {testimonials.map((t) => (
                <StaggerItem key={t.quote}>
                  <figure className="flex h-full flex-col justify-between rounded-2xl border border-line bg-bg p-6">
                    <blockquote className="text-sm leading-relaxed text-fg-primary">
                      {t.quote}
                    </blockquote>
                    <figcaption className="mt-5 border-t border-line pt-4 text-xs">
                      <span className="block font-medium text-fg-primary">{t.name}</span>
                      <span className="text-fg-muted">{t.role}</span>
                    </figcaption>
                  </figure>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <Reveal className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-bright">FAQ</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Pertanyaan yang sering muncul.
            </h2>
          </Reveal>
          <Reveal className="mt-8 space-y-3" delay={0.1}>
            {faqs.map((f) => (
              <FaqItem key={f.q} question={f.q} answer={f.a} />
            ))}
          </Reveal>
        </section>

        {/* CTA penutup */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:pb-20">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-brand/25 bg-brand-dim px-6 py-12 text-center sm:px-12">
              <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="relative">
                <h2 className="text-2xl font-bold tracking-tight text-fg-primary sm:text-3xl">
                  Mulai catat keuanganmu hari ini.
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm text-fg-secondary">
                  Buat akun gratis dan catat transaksi pertamamu dalam satu menit.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Link
                    to={primaryTo}
                    className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-onbrand transition-colors hover:bg-brand-bright"
                  >
                    {primaryLabel} <ArrowRight size={16} weight="bold" />
                  </Link>
                  {!token && (
                    <Link
                      to="/login"
                      className="inline-flex items-center rounded-full border border-line px-5 py-2.5 text-sm font-medium text-fg-primary transition-colors hover:border-line-strong hover:bg-hover"
                    >
                      Masuk
                    </Link>
                  )}
                </div>
              </div>
            </div>
            </Reveal>
          </section>

          {/* Donasi */}
          <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:pb-24">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-dim text-brand-bright">
                  <Heart size={22} weight="fill" />
                </span>
                <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
                  Dukung aplikasi gratis.
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-fg-secondary">
                  {DONATE_MESSAGE_SHORT}
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  {DONATE_PLATFORMS.filter((p) => p.url.trim() !== '').map((p) => (
                    <a
                      key={p.key}
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-surface-card py-2 pl-2 pr-4 text-sm font-medium text-fg-primary transition-colors hover:border-brand/40"
                    >
                      <span
                        aria-hidden
                        className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white"
                        style={{ background: p.accent }}
                      >
                        {p.name.charAt(0)}
                      </span>
                      {p.name}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>
        </main>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
          <div>
            <Logo size={26} />
            <p className="mt-3 max-w-xs text-sm text-fg-secondary">
              Pencatatan keuangan pribadi yang sederhana dan jujur.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-fg-muted">Navigasi</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#fitur" className="text-fg-secondary hover:text-fg-primary">
                  Fitur
                </a>
              </li>
              <li>
                <a href="#cara-kerja" className="text-fg-secondary hover:text-fg-primary">
                  Cara kerja
                </a>
              </li>
              <li>
                <a href="#faq" className="text-fg-secondary hover:text-fg-primary">
                  FAQ
                </a>
              </li>
              <li>
                <Link to="/login" className="text-fg-secondary hover:text-fg-primary">
                  Masuk
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-fg-muted">Dukungan</p>
            <ul className="mt-3 space-y-2 text-sm">
              {DONATE_PLATFORMS.filter((p) => p.url.trim() !== '').map((p) => (
                <li key={p.key}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-fg-secondary hover:text-fg-primary"
                  >
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-line">
          <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-fg-muted sm:px-6">
            © {new Date().getFullYear()} Dompet · Made by{' '}
            <a
              href="https://chairil.net"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-fg-secondary hover:text-fg-primary"
            >
              Chairil Raffi Purnama
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
