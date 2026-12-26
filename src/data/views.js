// Builds the queries and settings behind each chart. Used by sources.js and ourCharts.js.

const TRUNC = { week: "date_trunc_ymd", month: "date_trunc_ym", quarter: "date_trunc_ym", year: "date_trunc_y" }

const and = (...parts) => parts.filter(Boolean).join(" AND ") || undefined

/** YYYY-MM-DD, one year before today (or before `now`). */
export const yearAgo = (now = new Date()) => {
  const d = new Date(now)
  d.setFullYear(d.getFullYear() - 1)
  return d.toISOString().slice(0, 10)
}

// The city's fiscal year ends June 30 and is named for the year it ends in.
const today = new Date()
export const THIS_FY = today.getFullYear() + (today.getMonth() >= 6 ? 1 : 0)
export const LAST_FY = THIS_FY - 1 // the most recent one that has ended

/**
 * A chart over time.
 *   date    date column
 *   value   what to add up in each period; defaults to counting rows
 *   by      column that splits the total into series; `series` names them in order
 *   bucket  "week" | "month" | "quarter" | "year"
 *   mark    "line" | "columns" (stacked when there is more than one series)
 *   missing column that is blank when the city has no number for a period, so the chart shows a gap
 *   compare false when the city changed how it counts, so before-and-after comparisons would mislead
 *   complete true for one-time counts, so the current year isn't marked "so far"
 *   measure "sum" for things that add up (cases), "level" for things that don't (a rate, a population)
 */
export const overTime = ({ label, date, value = "count(*)", by, series, bucket = "month", mark = "line", measure = "sum", since, where, dataset, unit, noun, xExpr, missing, complete, compare = true }) => ({
  id: "trend",
  kind: "time",
  label: label ?? "Over time",
  dataset, series, bucket, mark, measure, unit, noun, complete, compare,
  // Datasets the city has already grouped by period only carry its first day.
  grouped: xExpr === date,
  query: () => ({
    $select: [`${xExpr ?? `${TRUNC[bucket]}(${date})`} AS x`, by && `${by} AS s`, `${value} AS y`, `max(${date}) AS last`, missing && `sum(case(${missing} IS NULL, 1, true, 0)) AS missing`].filter(Boolean).join(", "),
    $where: and(`${date} IS NOT NULL`, since && `${date} >= '${since}'`, where),
    $group: by ? "x, s" : "x",
    $order: "x",
    $limit: 5000,
  }),
})

/**
 * The biggest groups, as horizontal bars.
 *   by       column to group on
 *   date     with `date`, only counts the past 12 months (or everything after `since`)
 *   latest   column holding a fiscal or roll year; only the newest year in the data is charted
 *   aliases  merges labels the city spells more than one way: { "Old name": "Name" }
 *   share    false when the values can't be added up (averages, medians)
 */
export const ranking = ({ id = "ranking", label, by, value = "count(*)", date, since, where, dataset, unit, noun, aliases, share = true, order = "DESC", period, limit = 1000, clean, latest, topWord }) => ({
  id,
  kind: "rank",
  label,
  dataset, unit, noun, aliases, share, period, clean, order, topWord, latest: Boolean(latest), limit,
  since: date ? (now) => since ?? yearAgo(now) : undefined,
  query: () => ({
    $select: `${by} AS s, ${value} AS y${latest ? `, ${latest} AS p` : ""}`,
    $where: and(`${by} IS NOT NULL`, date && `${date} >= '${since ?? yearAgo()}'`, latest && `${latest} >= '${LAST_FY - 2}'`, where),
    $group: latest ? "s, p" : "s",
    $order: latest ? `p DESC, y ${order}` : `y ${order}`,
    $limit: limit,
  }),
})

/** Bars built from true/false columns, such as the reasons listed on an eviction notice. */
export const flags = ({ id, label, columns, date, noun }) => ({
  id,
  kind: "rank",
  label,
  noun,
  // One notice can list several reasons, so shares wouldn't add up to 100%.
  share: false,
  columns,
  since: yearAgo,
  query: () => ({
    $select: Object.keys(columns).map((c) => `sum(case(${c}, 1, true, 0)) AS ${c}`).join(", "),
    $where: `${date} >= '${yearAgo()}'`,
  }),
})

/** One current number. */
export const total = ({ label, noun, value = "count(*)", dataset }) => ({
  id: "now",
  kind: "stat",
  label,
  noun,
  dataset,
  query: () => ({ $select: `${value} AS y, max(data_as_of) AS last` }),
})

// The Controller's scorecards: monthly results that departments report on themselves.
// They hold the numbers behind many of the city's embedded dashboards.
export const SCORECARDS = "kc49-udxn"
export const scorecard = ({ code, unit, noun, measure = "level", bucket = "month", since, value = "avg(actual)", by, series, mark = "line", where, complete, compare }) => {
  const monthly = {
    ...overTime({
      label: bucket === "month" ? "By month" : "Over time",
      date: "calendar_month", bucket, mark, measure, unit, noun, value, by, series, since, complete, compare, xExpr: "calendar_month",
      where: and(`measure_code = '${code}'`, "actual IS NOT NULL", where),
    }),
  }
  if (bucket !== "month") return [monthly]
  return [
    monthly,
    { ...monthly, id: "yearly", label: "By year", mark: "columns", rollup: "year" },
  ]
}
