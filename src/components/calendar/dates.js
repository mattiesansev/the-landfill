// Calendar-day math. Dates are "YYYY-MM-DD" strings; UTC keeps daylight saving out of it.
const DAY = 86400000

const toUtc = (iso) => new Date(`${iso}T00:00:00Z`)

export const todayInSF = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date())

export const addDays = (iso, n) => new Date(toUtc(iso).getTime() + n * DAY).toISOString().slice(0, 10)

export const daysBetween = (from, to) => Math.round((toUtc(to) - toUtc(from)) / DAY)

export const format = (iso, options) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(toUtc(iso))

export const shortDate = (iso) => format(iso, { month: "short", day: "numeric" })

export const dateRange = ({ date, end }) => (end ? `${shortDate(date)} to ${shortDate(end)}` : shortDate(date))

export const countdown = (today, { date, end }) => {
  const days = daysBetween(today, date)
  if (days > 1) return `in ${days} days`
  if (days === 1) return "tomorrow"
  if (days === 0) return "today"
  return end ? "happening now" : ""
}

// Position on the dial: January 1 is at the top, and the year runs clockwise.
export const dayAngle = (iso) => {
  const year = iso.slice(0, 4)
  return (daysBetween(`${year}-01-01`, iso) / daysBetween(`${year}-01-01`, `${Number(year) + 1}-01-01`)) * 360
}
