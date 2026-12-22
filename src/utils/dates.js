const DAY_IN_MS = 24 * 60 * 60 * 1000

export const addDays = (date, days) => {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

// Local calendar date as YYYY-MM-DD. toISOString() would shift the day in
// time zones ahead of UTC such as Pakistan.
export const toDateInputValue = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())

export const daysBetween = (from, to) =>
  Math.round((startOfDay(to) - startOfDay(from)) / DAY_IN_MS)

export const formatDate = (date, options = { day: 'numeric', month: 'short' }) =>
  new Intl.DateTimeFormat('en-GB', options).format(date)

export const describeDueDate = (due, today = new Date()) => {
  const days = daysBetween(today, new Date(`${due}T00:00`))
  if (days < -1) return { label: `${-days} days overdue`, isLate: true }
  if (days === -1) return { label: 'Due yesterday', isLate: true }
  if (days === 0) return { label: 'Due today', isLate: false }
  if (days === 1) return { label: 'Due tomorrow', isLate: false }
  if (days < 7) return { label: `Due in ${days} days`, isLate: false }
  return { label: `Due ${formatDate(new Date(`${due}T00:00`))}`, isLate: false }
}

export const describePastDate = (isoDate, now = new Date()) => {
  const date = new Date(isoDate)
  const minutes = Math.floor((now - date) / 60000)
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes} min ago`
  const days = daysBetween(date, now)
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days} days ago`
  return formatDate(date)
}

export const getGreeting = (hour = new Date().getHours()) => {
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}
