import { useEffect, useState, type FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  ArrowDownLeft,
  ArrowUpRight,
  Funnel,
  MagnifyingGlass,
  PencilSimple,
  Plus,
  Trash,
} from '@phosphor-icons/react'
import {
  createTransaction,
  deleteTransaction,
  getTransactions,
  updateTransaction,
} from '../api/transactions'
import { getWallets } from '../api/wallets'
import { getCategories } from '../api/categories'
import type { CategoryType, Transaction } from '../api/types'
import { formatRupiah } from '../lib/format'
import { toDateParam } from '../lib/date'
import ConfirmButton from '../components/ConfirmButton'
import EmptyState from '../components/EmptyState'
import ErrorBanner from '../components/ErrorBanner'
import PageHeader from '../components/PageHeader'
import Pagination from '../components/Pagination'
import RupiahInput from '../components/RupiahInput'
import Select from '../components/Select'
import DatePicker from '../components/DatePicker'
import DateRangePicker from '../components/DateRangePicker'
import SlideOver from '../components/SlideOver'
import SpotlightCard from '../components/SpotlightCard'
import TableSkeleton from '../components/TableSkeleton'
import { useToast } from '../components/toast-context'

const inputClass = 'field'

type TypeFilter = '' | '0' | '1'

const PAGE_SIZE = 20

interface FormState {
  walletId: string
  categoryId: string
  amount: string
  note: string
  date: Date
}

const emptyForm = (): FormState => ({
  walletId: '',
  categoryId: '',
  amount: '',
  note: '',
  date: new Date(),
})

export default function TransactionsPage() {
  const queryClient = useQueryClient()
  const { toast } = useToast()
  const { data: wallets = [] } = useQuery({ queryKey: ['wallets'], queryFn: getWallets })
  const { data: categories = [] } = useQuery({ queryKey: ['categories'], queryFn: () => getCategories() })
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [walletFilter, setWalletFilter] = useState('')
  const [search, setSearch] = useState('')
  const [dateFrom, setDateFrom] = useState<Date>()
  const [dateTo, setDateTo] = useState<Date>()
  const [page, setPage] = useState(1)
  const transactionsQ = useQuery({
    queryKey: ['transactions', typeFilter, categoryFilter, walletFilter, dateFrom, dateTo, page],
    queryFn: () =>
      getTransactions(
        {
          ...(typeFilter === '' ? {} : { type: Number(typeFilter) as CategoryType }),
          ...(categoryFilter === '' ? {} : { categoryId: Number(categoryFilter) }),
          ...(walletFilter === '' ? {} : { walletId: Number(walletFilter) }),
          ...(dateFrom ? { dateFrom: toDateParam(dateFrom) } : {}),
          ...(dateTo ? { dateTo: toDateParam(dateTo) } : {}),
        },
        page,
        PAGE_SIZE,
      ),
  })

  const [createOpen, setCreateOpen] = useState(false)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [error, setError] = useState('')

  // Sidepanel: detail transaksi terpilih + mode edit.
  const [selected, setSelected] = useState<Transaction | null>(null)
  const [editing, setEditing] = useState(false)
  const [editForm, setEditForm] = useState<FormState>(emptyForm)

  useEffect(() => {
    setEditing(false)
    setError('')
  }, [selected?.id])

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['transactions'] })
    queryClient.invalidateQueries({ queryKey: ['wallets'] })
    queryClient.invalidateQueries({ queryKey: ['summary'] })
    queryClient.invalidateQueries({ queryKey: ['by-category'] })
    queryClient.invalidateQueries({ queryKey: ['trend'] })
    queryClient.invalidateQueries({ queryKey: ['wallet-recap'] })
  }

  const create = useMutation({
    mutationFn: () => {
      const category = categories.find((c) => c.id === Number(form.categoryId))
      if (!category) throw new Error('Kategori belum dipilih')
      return createTransaction({
        walletId: Number(form.walletId),
        categoryId: Number(form.categoryId),
        amount: Number(form.amount),
        type: category.type,
        note: form.note || null,
        date: toDateParam(form.date),
      })
    },
    onSuccess: () => {
      setForm(emptyForm())
      setCreateOpen(false)
      toast('Transaksi dicatat')
      invalidate()
    },
    onError: () => setError('Gagal menyimpan transaksi. Coba lagi.'),
  })

  const update = useMutation({
    mutationFn: () => {
      const category = categories.find((c) => c.id === Number(editForm.categoryId))
      if (!category || !selected) throw new Error('Data tidak lengkap')
      return updateTransaction(selected.id, {
        walletId: Number(editForm.walletId),
        categoryId: Number(editForm.categoryId),
        amount: Number(editForm.amount),
        type: category.type,
        note: editForm.note || null,
        date: toDateParam(editForm.date),
      })
    },
    onSuccess: (data) => {
      setSelected(data)
      setEditing(false)
      toast('Transaksi diperbarui')
      invalidate()
    },
    onError: () => setError('Gagal menyimpan perubahan. Coba lagi.'),
  })

  const remove = useMutation({
    mutationFn: (id: number) => deleteTransaction(id),
    onSuccess: () => {
      setSelected(null)
      toast('Transaksi dihapus')
      invalidate()
    },
    onError: () => setError('Gagal menghapus transaksi.'),
  })

  function onCreateSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    create.mutate()
  }

  function onEditSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    update.mutate()
  }

  function openDetail(t: Transaction) {
    setSelected(t)
    setEditing(false)
  }

  function startEdit(t: Transaction) {
    setEditForm({
      walletId: String(t.walletId),
      categoryId: String(t.categoryId),
      amount: String(t.amount),
      note: t.note ?? '',
      date: new Date(t.date),
    })
    setEditing(true)
  }

  const all = transactionsQ.data?.items ?? []
  const totalCount = transactionsQ.data?.totalCount ?? 0
  const totalPages = transactionsQ.data?.totalPages ?? 0
  const q = search.trim().toLowerCase()
  const filtered = q
    ? all.filter((t) =>
        [t.categoryName, t.walletName, t.note ?? ''].some((s) => s.toLowerCase().includes(q)),
      )
    : all

  const editingCategory = categories.find((c) => c.id === Number(editForm.categoryId))

  return (
    <div className="space-y-6">
      <PageHeader
        title="Transaksi"
        subtitle={totalCount > 0 ? `${totalCount} catatan` : 'Catat dan kelola transaksi'}
        action={
          <button
            onClick={() => setCreateOpen(true)}
            className="flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-onbrand transition-colors hover:bg-brand-bright active:scale-[0.98]"
          >
            <Plus size={16} weight="bold" /> Catat
          </button>
        }
      />

      {transactionsQ.isError && (
        <ErrorBanner message="Gagal memuat transaksi." onRetry={() => transactionsQ.refetch()} />
      )}

      {transactionsQ.isLoading ? (
        <SpotlightCard className="p-0">
          <TableSkeleton />
        </SpotlightCard>
      ) : totalCount === 0 ? (
        <EmptyState
          title="Belum ada transaksi"
          description="Catat pengeluaran atau pemasukan pertamamu."
          action={
            <button
              onClick={() => setCreateOpen(true)}
              className="flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-onbrand transition-colors hover:bg-brand-bright"
            >
              <Plus size={16} weight="bold" /> Catat pertama
            </button>
          }
        />
      ) : (
        <SpotlightCard className="p-0">
          <div className="flex flex-wrap items-center gap-3 border-b border-line p-4">
            <div className="relative min-w-52 flex-1">
              <MagnifyingGlass
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-muted"
              />
              <input
                className="w-full rounded-xl border border-line bg-hover py-2 pl-9 pr-3 text-sm text-fg-primary placeholder:text-fg-muted focus:border-brand focus:outline-none"
                placeholder="Cari kategori, dompet, catatan…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Funnel size={16} className="text-fg-muted" />
              <div className="w-40">
                <Select
                  ariaLabel="Filter tipe"
                  value={typeFilter}
                  onChange={(v) => {
                    setTypeFilter(v as TypeFilter)
                    setPage(1)
                  }}
                  options={[
                    { value: '', label: 'Semua tipe' },
                    { value: '0', label: 'Pemasukan' },
                    { value: '1', label: 'Pengeluaran' },
                  ]}
                />
              </div>
              <div className="w-44">
                <Select
                  ariaLabel="Filter kategori"
                  value={categoryFilter}
                  onChange={(v) => {
                    setCategoryFilter(v)
                    setPage(1)
                  }}
                  options={[
                    { value: '', label: 'Semua kategori' },
                    ...categories.map((c) => ({
                      value: String(c.id),
                      label: `${c.name} (${c.type === 0 ? 'Masuk' : 'Keluar'})`,
                    })),
                  ]}
                />
              </div>
              <div className="w-40">
                <Select
                  ariaLabel="Filter dompet"
                  value={walletFilter}
                  onChange={(v) => {
                    setWalletFilter(v)
                    setPage(1)
                  }}
                  options={[
                    { value: '', label: 'Semua dompet' },
                    ...wallets.map((w) => ({ value: String(w.id), label: w.name })),
                  ]}
                />
              </div>
              <DateRangePicker
                from={dateFrom}
                to={dateTo}
                onChange={(f, t) => {
                  setDateFrom(f)
                  setDateTo(t)
                  setPage(1)
                }}
                onClear={() => {
                  setDateFrom(undefined)
                  setDateTo(undefined)
                  setPage(1)
                }}
              />
            </div>
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-fg-muted">
                  <th className="px-4 py-3 font-medium">No</th>
                  <th className="px-4 py-3 font-medium">Kategori</th>
                  <th className="hidden px-4 py-3 font-medium md:table-cell">Dompet</th>
                  <th className="hidden px-4 py-3 font-medium lg:table-cell">Catatan</th>
                  <th className="hidden px-4 py-3 font-medium sm:table-cell">Tanggal</th>
                  <th className="px-4 py-3 text-right font-medium">Jumlah</th>
                  <th className="px-4 py-3 text-right font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t, i) => (
                  <tr
                    key={t.id}
                    onClick={() => openDetail(t)}
                    className="cursor-pointer border-b border-line/60 transition-colors last:border-b-0 hover:bg-hover"
                  >
                    <td className="px-4 py-3 text-sm tabular-nums text-fg-muted">
                      {(page - 1) * PAGE_SIZE + i + 1}
                    </td>
                    <td className="px-4 py-3 font-medium text-fg-primary">{t.categoryName}</td>
                    <td className="hidden px-4 py-3 text-fg-secondary md:table-cell">{t.walletName}</td>
                    <td className="hidden px-4 py-3 text-fg-secondary lg:table-cell">
                      {t.note || <span className="text-fg-muted">—</span>}
                    </td>
                    <td className="hidden px-4 py-3 text-fg-secondary sm:table-cell">
                      {new Date(t.date).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td
                      className={`whitespace-nowrap px-4 py-3 text-right font-semibold tabular-nums ${
                        t.type === 0 ? 'text-brand-bright' : 'text-danger'
                      }`}
                    >
                      {t.type === 0 ? '+' : '-'}
                      {formatRupiah(t.amount)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        aria-label={`Detail transaksi ${t.categoryName}`}
                        onClick={(e) => {
                          e.stopPropagation()
                          openDetail(t)
                        }}
                        className="rounded-lg border border-line p-2 text-fg-secondary transition-colors hover:border-brand/40 hover:text-brand-bright"
                      >
                        <PencilSimple size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="divide-y divide-line/60 md:hidden">
            {filtered.map((t, i) => (
              <li key={t.id}>
                <button
                  onClick={() => openDetail(t)}
                  className="flex w-full items-start gap-3 p-4 text-left transition-colors active:bg-hover"
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                      t.type === 0 ? 'bg-brand-dim text-brand-bright' : 'bg-danger/10 text-danger'
                    }`}
                  >
                    {t.type === 0 ? '+' : '-'}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="truncate font-medium text-fg-primary">{t.categoryName}</p>
                      <p
                        className={`whitespace-nowrap font-semibold tabular-nums ${
                          t.type === 0 ? 'text-brand-bright' : 'text-danger'
                        }`}
                      >
                        {t.type === 0 ? '+' : '-'}
                        {formatRupiah(t.amount)}
                      </p>
                    </div>
                    <p className="truncate text-sm text-fg-secondary">
                      {t.note || t.walletName}
                      {t.note ? ` · ${t.walletName}` : ''}
                    </p>
                    <p className="text-xs text-fg-muted">
                      #{i + 1} ·{' '}
                      {new Date(t.date).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
          {filtered.length === 0 && (
            <p className="px-4 py-10 text-center text-sm text-fg-secondary">
              Tidak ada transaksi yang cocok dengan filter.
            </p>
          )}
          <Pagination
            page={page}
            totalPages={totalPages}
            onChange={(p) => {
              setPage(p)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        </SpotlightCard>
      )}

      {/* Panel detail / edit transaksi */}
      <SlideOver
        open={selected !== null}
        title={editing ? 'Edit Transaksi' : 'Detail Transaksi'}
        onClose={() => setSelected(null)}
      >
        {selected && !editing && (
          <div className="space-y-5">
            {error && <ErrorBanner message={error} />}
            <div className="rounded-2xl border border-line bg-surface p-5">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    selected.type === 0
                      ? 'bg-brand-dim text-brand-bright'
                      : 'bg-danger/10 text-danger'
                  }`}
                >
                  {selected.type === 0 ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-fg-primary">{selected.categoryName}</p>
                  <p className="text-xs text-fg-muted">
                    {selected.type === 0 ? 'Pemasukan' : 'Pengeluaran'} · {selected.walletName}
                  </p>
                </div>
              </div>
              <p
                className={`mt-4 text-2xl font-semibold tabular-nums ${
                  selected.type === 0 ? 'text-brand-bright' : 'text-danger'
                }`}
              >
                {selected.type === 0 ? '+' : '-'}
                {formatRupiah(selected.amount)}
              </p>
            </div>

            <dl className="divide-y divide-line text-sm">
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-fg-secondary">Tanggal</dt>
                <dd className="font-medium text-fg-primary">
                  {new Date(selected.date).toLocaleDateString('id-ID', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-fg-secondary">Dompet</dt>
                <dd className="font-medium text-fg-primary">{selected.walletName}</dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-fg-secondary">Kategori</dt>
                <dd className="font-medium text-fg-primary">{selected.categoryName}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 py-2.5">
                <dt className="shrink-0 text-fg-secondary">Catatan</dt>
                <dd className="text-right text-fg-primary">
                  {selected.note || <span className="text-fg-muted">—</span>}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-fg-secondary">ID</dt>
                <dd className="font-mono text-xs text-fg-muted">#{selected.id}</dd>
              </div>
            </dl>

            <div className="flex gap-2">
              <button
                onClick={() => startEdit(selected)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand py-2.5 font-semibold text-onbrand transition-colors hover:bg-brand-bright"
              >
                <PencilSimple size={16} /> Edit
              </button>
              <ConfirmButton onConfirm={() => remove.mutate(selected.id)} busy={remove.isPending} />
            </div>
            <p className="flex items-center justify-center gap-1.5 text-xs text-fg-muted">
              <Trash size={12} /> Tombol hapus meminta konfirmasi.
            </p>
          </div>
        )}

        {selected && editing && (
          <form onSubmit={onEditSubmit} className="space-y-4">
            {error && <ErrorBanner message={error} />}
            <div>
              <label className="mb-1 block text-sm text-fg-secondary">Dompet</label>
              <Select
                ariaLabel="Dompet"
                value={editForm.walletId}
                onChange={(v) => setEditForm({ ...editForm, walletId: v })}
                placeholder="Pilih dompet"
                options={wallets.map((w) => ({ value: String(w.id), label: w.name }))}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-fg-secondary">Kategori</label>
              <Select
                ariaLabel="Kategori"
                value={editForm.categoryId}
                onChange={(v) => setEditForm({ ...editForm, categoryId: v })}
                placeholder="Pilih kategori"
                options={categories.map((c) => ({
                  value: String(c.id),
                  label: `${c.name} (${c.type === 0 ? 'Masuk' : 'Keluar'})`,
                }))}
              />
              <p className="mt-1 text-xs text-fg-muted">
                {editingCategory
                  ? `Tipe transaksi mengikuti kategori: ${editingCategory.type === 0 ? 'pemasukan' : 'pengeluaran'}.`
                  : 'Pilih kategori untuk menentukan tipe transaksi.'}
              </p>
            </div>
            <div>
              <label className="mb-1 block text-sm text-fg-secondary">Jumlah</label>
              <RupiahInput
                className={inputClass}
                value={editForm.amount}
                onChange={(v) => setEditForm({ ...editForm, amount: v })}
                placeholder="0"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-fg-secondary">Tanggal</label>
              <DatePicker
                value={editForm.date}
                onChange={(d) => d && setEditForm({ ...editForm, date: d })}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-fg-secondary">Catatan</label>
              <input
                className={inputClass}
                value={editForm.note}
                placeholder="Opsional"
                onChange={(e) => setEditForm({ ...editForm, note: e.target.value })}
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="flex-1 rounded-xl border border-line py-2.5 font-semibold text-fg-secondary transition-colors hover:bg-hover"
              >
                Batal
              </button>
              <button
                disabled={update.isPending}
                className="flex-1 rounded-xl bg-brand py-2.5 font-semibold text-onbrand transition-colors hover:bg-brand-bright disabled:opacity-60"
                type="submit"
              >
                {update.isPending ? 'Menyimpan…' : 'Simpan'}
              </button>
            </div>
          </form>
        )}
      </SlideOver>

      <SlideOver
        open={createOpen}
        title="Catat Transaksi"
        onClose={() => setCreateOpen(false)}
      >
        <form onSubmit={onCreateSubmit} className="space-y-4">
          {error && <ErrorBanner message={error} />}
          <div>
            <label className="mb-1 block text-sm text-fg-secondary">Dompet</label>
            <Select
              ariaLabel="Dompet"
              value={form.walletId}
              onChange={(v) => setForm({ ...form, walletId: v })}
              placeholder="Pilih dompet"
              options={wallets.map((w) => ({ value: String(w.id), label: w.name }))}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-fg-secondary">Kategori</label>
            <Select
              ariaLabel="Kategori"
              value={form.categoryId}
              onChange={(v) => setForm({ ...form, categoryId: v })}
              placeholder="Pilih kategori"
              options={categories.map((c) => ({
                value: String(c.id),
                label: `${c.name} (${c.type === 0 ? 'Masuk' : 'Keluar'})`,
              }))}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-fg-secondary">Jumlah</label>
            <RupiahInput
              className={inputClass}
              value={form.amount}
              onChange={(v) => setForm({ ...form, amount: v })}
              placeholder="0"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-fg-secondary">Tanggal</label>
            <DatePicker value={form.date} onChange={(d) => d && setForm({ ...form, date: d })} />
          </div>
          <div>
            <label className="mb-1 block text-sm text-fg-secondary">Catatan</label>
            <input
              className={inputClass}
              value={form.note}
              placeholder="Opsional"
              onChange={(e) => setForm({ ...form, note: e.target.value })}
            />
          </div>
          <button
            disabled={create.isPending}
            className="w-full rounded-xl bg-brand py-2.5 font-semibold text-onbrand transition-colors hover:bg-brand-bright disabled:opacity-60"
            type="submit"
          >
            {create.isPending ? 'Menyimpan…' : 'Simpan'}
          </button>
        </form>
      </SlideOver>
    </div>
  )
}
