import { getTodayDate } from './utils/date'

export const CATEGORIES = [
  { value: 'estimate', label: '견적' },
  { value: 'construction', label: '시공' },
  { value: 'payment', label: '입금' },
  { value: 'appointment', label: '약속' },
  { value: 'study', label: '공부' },
]

export const REPEATS = [
  { value: 'none', label: '없음' },
  { value: 'daily', label: '매일' },
  { value: 'weekly', label: '매주' },
  { value: 'monthly', label: '매월' },
]

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map(({ value, label }) => [value, label])
)

export const REPEAT_MAP = Object.fromEntries(
  REPEATS.map(({ value, label }) => [value, label])
)

export { getTodayDate }

export function createEmptyForm() {
  return {
    title: '',
    category: 'estimate',
    date: getTodayDate(),
    time: '',
    repeat: 'none',
    note: '',
  }
}
