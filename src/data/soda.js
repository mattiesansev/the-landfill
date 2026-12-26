// Reads San Francisco's open data API (Socrata) and shapes the rows for charts.
// No key is needed, and the API allows requests from any website.
const BASE = "https://data.sf.gov"
const TTL = 60 * 60 * 1000 // reuse an answer for an hour

export const datasetUrl = (id) => `${BASE}/d/${id}`

const buildUrl = (dataset, query) =>
  `${BASE}/resource/${dataset}.json?${new URLSearchParams(Object.entries(query).filter(([, v]) => v != null))}`

const inFlight = new Map()

const readCache = (url) => {
  try {
    const hit = JSON.parse(sessionStorage.getItem(url))
    return hit && Date.now() - hit.at < TTL ? hit.value : null
  } catch {
    return null
  }
}

const writeCache = (url, value) => {
  try {
    sessionStorage.setItem(url, JSON.stringify({ at: Date.now(), value }))
  } catch {
    // Storage is full or blocked; the chart still works, it just asks again next time.
  }
}

/** Returns { rows, updated }, where updated is when the city last changed the dataset. */
export const fetchRows = (dataset, query) => {
  const url = buildUrl(dataset, query)
  const cached = readCache(url)
  if (cached) return Promise.resolve(cached)
  if (!inFlight.has(url)) {
    const request = fetch(url, { signal: AbortSignal.timeout?.(120000) })
      .then(async (res) => {
        if (!res.ok) throw new Error(`data.sf.gov answered ${res.status}: ${(await res.text()).slice(0, 200)}`)
        const value = { rows: await res.json(), updated: res.headers.get("Last-Modified") }
        writeCache(url, value)
        return value
      })
      .finally(() => inFlight.delete(url))
    inFlight.set(url, request)
  }
  return inFlight.get(url)
}

/* ---------- Dates. City dates have no time zone, so they are handled as UTC throughout. ---------- */

const DAY = 86400000
const utc = (s) => new Date(`${String(s).slice(0, 10)}T00:00:00Z`)

const periodStart = (d, bucket) => {
  const [y, m] = [d.getUTCFullYear(), d.getUTCMonth()]
  if (bucket === "year") return new Date(Date.UTC(y, 0, 1))
  if (bucket === "quarter") return new Date(Date.UTC(y, m - (m % 3), 1))
  if (bucket === "week") return d
  return new Date(Date.UTC(y, m, 1))
}

const periodEnd = (start, bucket) => {
  const [y, m] = [start.getUTCFullYear(), start.getUTCMonth()]
  if (bucket === "week") return new Date(+start + 7 * DAY)
  return new Date(Date.UTC(bucket === "year" ? y + 1 : y, bucket === "year" ? 0 : m + (bucket === "quarter" ? 3 : 1), 1))
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

export const periodLabel = (t, bucket) => {
  const d = new Date(t)
  const [y, m] = [d.getUTCFullYear(), d.getUTCMonth()]
  if (bucket === "fy") return `FY ${y}`
  if (bucket === "year" || bucket === "roll") return `${y}`
  if (bucket === "quarter") return `Q${Math.floor(m / 3) + 1} ${y}`
  if (bucket === "week") return `Week of ${MONTHS[m]} ${d.getUTCDate()}, ${y}`
  return `${MONTHS[m]} ${y}`
}

/* ---------- Shaping ---------- */

const OTHER_SERIES = "value"

/**
 * Turns API rows into [{ t, partial, <series>: number }], oldest first.
 * Unfinished months, quarters and weeks are dropped, since they always look like
 * a sudden fall. Unfinished years are kept and marked `partial`.
 */
export const shapeTime = (rows, view, now = new Date()) => {
  const { bucket, series } = view
  const calendar = bucket !== "fy" && bucket !== "roll"
  const points = new Map()

  rows.forEach((row) => {
    if (row.x == null) return
    const start = calendar ? periodStart(utc(row.x), bucket) : new Date(Date.UTC(Number(row.x), 0, 1))
    if (calendar && start > now) return
    const key = row.s ?? OTHER_SERIES
    if (series && !series.includes(key)) return
    const point = points.get(+start) ?? { t: +start, last: "" }
    if (row.y == null || Number(row.missing) > 0) point.gap = true
    point[key] = (point[key] ?? 0) + Number(row.y ?? 0)
    if (row.last > point.last) point.last = row.last
    points.set(+start, point)
  })

  let out = [...points.values()].sort((a, b) => a.t - b.t)
  // One series with no rows in a period means zero, not missing.
  if (series) out.forEach((p) => series.forEach((s) => (p[s] ??= 0)))

  if (view.rollup === "year") out = rollUpYears(out.filter((p) => periodEnd(new Date(p.t), bucket) <= now), view)
  else {
    if (calendar && !view.complete) out = markPartial(out, view, now)
    out = fillGaps(out, bucket)
  }
  return out.map(({ last, gap, ...p }) => (gap ? { t: p.t, gap } : p))
}

/** Adds an empty point for each month or quarter the city skipped, so lines break instead of bridging it. */
const fillGaps = (points, bucket) => {
  if (bucket !== "month" && bucket !== "quarter") return points
  return points.flatMap((p, i) => {
    const filled = []
    for (let t = i ? periodEnd(new Date(points[i - 1].t), bucket) : null; t && +t < p.t; t = periodEnd(t, bucket)) filled.push({ t: +t, gap: true })
    return [...filled, p]
  })
}

const markPartial = (points, view, now) => {
  const { bucket } = view
  return points.flatMap((p, i) => {
    const end = periodEnd(new Date(p.t), bucket)
    const newest = i === points.length - 1
    // Data that stops well before the period ends hasn't been fully loaded yet.
    const short = newest && !view.grouped && p.last && bucket !== "week" && end - utc(p.last) > 5 * DAY
    if (end <= now && !(short && bucket !== "year")) return [p]
    return bucket === "year" ? [{ ...p, partial: true }] : []
  })
}

const rollUpYears = (points, view) => {
  const years = new Map()
  points.filter((p) => !p.gap).forEach((p) => {
    const y = Date.UTC(new Date(p.t).getUTCFullYear(), 0, 1)
    years.set(y, [...(years.get(y) ?? []), p[OTHER_SERIES]])
  })
  const all = [...years].map(([t, values]) => {
    const sum = values.reduce((a, b) => a + b, 0)
    return { t, months: values.length, [OTHER_SERIES]: view.measure === "sum" ? sum : sum / values.length }
  })
  // A total needs every month to be comparable; an average can spare one.
  const enough = view.measure === "sum" ? 12 : 11
  return all
    .filter((p, i) => p.months >= enough || i === all.length - 1)
    .map(({ months, ...p }) => (months >= enough ? p : { ...p, partial: true }))
}

const sentence = (s) => (s === s.toUpperCase() ? s.charAt(0) + s.slice(1).toLowerCase() : s)

const CLEAN = {
  sentence,
  // "support" -> "Support"
  capital: (s) => s.charAt(0).toUpperCase() + s.slice(1),
  // Some department names are typed twice: "Port,Port" -> "Port"
  once: (s) => [...new Set(s.split(",").map((part) => part.trim()))].join(", "),
  // "DPH Public Health" -> "Public Health"
  deptcode: (s) => s.replace(/^[A-Z]{3} /, ""),
}

const newestPeriod = (rows) => rows.reduce((max, r) => (r.p > max ? r.p : max), "")

/** The time span a ranking covers, e.g. "Since Dec 25, 2025" or "2025 tax roll". */
export const rankPeriod = (rows, view, now = new Date()) => {
  if (view.latest) return view.period === "tax roll" ? `${newestPeriod(rows)} tax roll` : `Fiscal year ${newestPeriod(rows)}`
  if (view.period) return view.period
  if (!view.since) return null
  const d = utc(view.since(now))
  return `Since ${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`
}

/** Turns API rows into [{ label, value }], in the order to draw them. */
export const shapeRank = (allRows, view) => {
  const rows = view.latest ? allRows.filter((r) => r.p === newestPeriod(allRows)) : allRows
  const pairs = view.columns
    ? Object.entries(view.columns).map(([col, label]) => [label, Number(rows[0]?.[col] ?? 0)])
    : rows.map((r) => [view.aliases?.[r.s] ?? r.s, Number(r.y)])
  const totals = new Map()
  pairs.forEach(([raw, value]) => {
    const label = view.clean ? CLEAN[view.clean](raw) : raw
    if (Number.isFinite(value) && String(label).trim()) totals.set(label, (totals.get(label) ?? 0) + value)
  })
  const direction = view.order === "ASC" ? 1 : -1
  return [...totals]
    .map(([label, value]) => ({ label, value }))
    .filter((r) => r.value > 0)
    .sort((a, b) => direction * (a.value - b.value))
}

/* ---------- Words ---------- */

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })
const plain = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 })
const oneDecimal = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 })

export const formatValue = (v, unit, { short = false, exact = false } = {}) => {
  if (v == null) return "–"
  if (exact && unit === "usd") return `$${plain.format(v)}`
  if (unit === "usd") return `$${Math.abs(v) >= 10000 || short ? compact.format(v) : plain.format(v)}`
  if (unit === "percent") return `${oneDecimal.format(v * 100)}%`
  if (unit === "percent100") return `${oneDecimal.format(v)}%`
  if (unit === "minutes") return `${oneDecimal.format(v)} min`
  if (unit === "days") return `${oneDecimal.format(v)} ${v === 1 ? "day" : "days"}`
  return short && Math.abs(v) >= 1000 ? compact.format(v) : plain.format(v)
}

const change = (now, before, unit) => {
  if (!before) return null
  // Percentages are compared in points: 34% to 31% is down 3 points, not down 9%.
  if (unit === "percent" || unit === "percent100") {
    const points = (now - before) * (unit === "percent" ? 100 : 1)
    const size = oneDecimal.format(Math.abs(points))
    return size === "0" ? "unchanged" : `${points > 0 ? "up" : "down"} ${size} ${size === "1" ? "point" : "points"}`
  }
  const pct = ((now - before) / before) * 100
  if (Math.abs(pct) < 0.5) return "about the same"
  return `${pct > 0 ? "up" : "down"} ${plain.format(Math.abs(pct))}%`
}

const vsWord = (words) => (words === "about the same" ? "as" : "from")

const pointTotal = (p, keys) => keys.reduce((sum, k) => sum + (p[k] ?? 0), 0)

/** One sentence describing the chart, worked out from the numbers in it. */
export const takeaway = (data, view) => {
  const { unit, noun, bucket } = view
  if (view.kind === "rank") {
    if (!data.length) return null
    const [top] = data
    const value = formatValue(top.value, unit)
    const sum = data.reduce((a, r) => a + r.value, 0)
    if (view.order === "ASC") return `Lowest: ${top.label}, at ${value}.`
    return `${view.topWord ?? "Largest"}: ${top.label}, ${value}${view.share && data.length > 1 ? ` (${plain.format((top.value / sum) * 100)}% of the total)` : ""}.`
  }

  const keys = view.series ?? [OTHER_SERIES]
  const full = data.filter((p) => !p.partial)
  while (full.length && full[full.length - 1].gap) full.pop()
  if (full.length < 2) return null
  const latest = full[full.length - 1]
  const value = (p) => pointTotal(p, keys)
  const perYear = view.rollup || ["year", "fy", "roll"].includes(bucket) ? 1 : { quarter: 4, month: 12, week: 52 }[bucket]
  const when = (p) => periodLabel(p.t, view.rollup ? "year" : bucket)
  const say = (amount, period, before, beforeLabel) => {
    const words = view.compare === false ? null : change(amount, before, unit)
    return `${formatValue(amount, unit)} ${noun} ${period}${words ? `, ${words} ${vsWord(words)} ${beforeLabel}` : ""}.`
  }

  if (view.measure === "sum" && perYear > 1) {
    const recent = full.slice(-perYear)
    const before = full.slice(-2 * perYear, -perYear)
    const whole = (list) => list.length === perYear && !list.some((p) => p.gap)
    const sum = (list) => list.reduce((a, p) => a + value(p), 0)
    // Never compare totals across a stretch where the city published nothing.
    if (!whole(recent)) return `${formatValue(value(latest), unit)} ${noun} in ${bucket === "week" ? `the ${when(latest).replace("Week", "week")}` : when(latest)}.`
    return say(sum(recent), `in the 12 months through ${when(latest).replace("Week", "the week")}`, whole(before) && sum(before), "the 12 months before")
  }
  const target = perYear === 1 ? full[full.length - 2] : full.find((p) => Math.abs(latest.t - p.t - 365.25 * DAY) < 20 * DAY)
  if (target?.gap) return `${formatValue(value(latest), unit)} ${noun} in ${when(latest)}.`
  return say(value(latest), `in ${when(latest)}`, target && value(target), target && when(target))
}
