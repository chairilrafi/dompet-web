import { format } from 'date-fns'
import { id as localeId } from 'date-fns/locale'
import type { Category, Transaction } from '../api/types'

export function formatTxDate(value: string) {
  return format(new Date(value), 'dd MMM yyyy', { locale: localeId })
}

export function categoryLabel(c: Pick<Category, 'name' | 'type'>) {
  return `${c.name} (${c.type === 0 ? 'Masuk' : 'Keluar'})`
}

export function txDirection(t: Pick<Transaction, 'type'>) {
  return t.type === 0 ? '+' : '-'
}
