const WEEKDAY_LABELS = ['월', '화', '수', '목', '금', '토', '일']

export function parseDate(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function formatDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getTodayDate() {
  return formatDate(new Date())
}

export function formatDisplayDate(dateStr) {
  const date = parseDate(dateStr)
  const weekday = WEEKDAY_LABELS[(date.getDay() + 6) % 7]
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 (${weekday})`
}

export function formatMonthLabel(year, month) {
  return `${year}년 ${month + 1}월`
}

export function getWeekStart(date) {
  const start = new Date(date)
  const day = start.getDay()
  const diff = day === 0 ? -6 : 1 - day
  start.setDate(start.getDate() + diff)
  return start
}

export function getWeekDates(weekStart) {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(weekStart)
    date.setDate(date.getDate() + index)
    return date
  })
}

export function getMonthMatrix(year, month) {
  const firstDay = new Date(year, month, 1)
  const startOffset = (firstDay.getDay() + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = []

  for (let i = 0; i < startOffset; i += 1) {
    cells.push(null)
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(new Date(year, month, day))
  }

  while (cells.length % 7 !== 0) {
    cells.push(null)
  }

  return cells
}

export function addDays(dateStr, amount) {
  const date = parseDate(dateStr)
  date.setDate(date.getDate() + amount)
  return formatDate(date)
}

export function addWeeks(dateStr, amount) {
  return addDays(dateStr, amount * 7)
}

export function addMonths(dateStr, amount) {
  const date = parseDate(dateStr)
  date.setMonth(date.getMonth() + amount)
  return formatDate(date)
}

export function isSameDate(dateStr, compareDate) {
  return dateStr === formatDate(compareDate)
}

export function sortTasksByTime(tasks) {
  return [...tasks].sort((a, b) => {
    const timeCompare = (a.time || '99:99').localeCompare(b.time || '99:99')
    if (timeCompare !== 0) return timeCompare
    return b.createdAt - a.createdAt
  })
}

export function groupTasksByDate(tasks) {
  return tasks.reduce((groups, task) => {
    if (!groups[task.date]) {
      groups[task.date] = []
    }
    groups[task.date].push(task)
    return groups
  }, {})
}

export { WEEKDAY_LABELS }
