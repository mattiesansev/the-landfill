// Charts read a copy of the city's answers that scripts/save-city-data.mjs saves once a day
// to the repo's `city-data` branch, one small file per source. If the copy is missing, too old,
// or was made with a different query, the chart asks data.sf.gov directly instead.
import { fetchRows } from "./soda.js"
import { yearAgo } from "./views.js"

// jsDelivr serves files from public GitHub repos. GitHub's own file host turns away bursts of requests.
// It can take up to 12 hours to notice a new copy, so charts may be about a day and a half behind.
const SAVED_URL = "https://cdn.jsdelivr.net/gh/mattiesansev/the-landfill@city-data"
const MAX_AGE = 4 * 24 * 60 * 60 * 1000 // a missed day or two is fine; after that, go live

/** The city's own list of its datasets, in the same shape as a source so it is saved too. */
export const INVENTORY = {
  id: "city-inventory",
  dataset: "y8fp-fbf5",
  views: [{
    id: "list",
    query: () => ({
      // Some datasets are listed more than once, so group by id.
      $select: "dataset_id, max(dataset_name) AS dataset_name, max(department_or_division) AS department, max(category) AS category, max(update_frequency) AS update_frequency, max(monthly_views::number) AS views",
      $where: "publishing_status = 'Published' AND dataset_id IS NOT NULL",
      $group: "dataset_id",
      $order: "views DESC NULL LAST",
      $limit: 5000,
    }),
  }],
}

/** Identifies a query, treating "the past 12 months" as the same query every day. */
export const signature = (source, view) =>
  JSON.stringify([view.dataset ?? source.dataset, view.query()]).replaceAll(yearAgo(), "a year ago")

/** Asks the city directly. */
export const fetchLive = async (source, view) => {
  const { rows, updated } = await fetchRows(view.dataset ?? source.dataset, view.query())
  return { rows, updated, savedAt: new Date().toISOString() }
}

const files = new Map()

const readFile = (id) => {
  if (!files.has(id)) {
    // Browsers would keep the file for a week; the date makes them ask again each day.
    const today = new Date().toISOString().slice(0, 10)
    const request = fetch(`${SAVED_URL}/${id}.json?d=${today}`, { signal: AbortSignal.timeout?.(10000) })
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => {
        files.delete(id) // let a retry ask again
        return null
      })
    files.set(id, request)
  }
  return files.get(id)
}

/** Returns { rows, updated, savedAt }, from the daily copy when possible. */
export const fetchView = async (source, view) => {
  const saved = (await readFile(source.id))?.[view.id]
  const usable = saved?.signature === signature(source, view)
  if (usable && Date.now() - new Date(saved.savedAt) < MAX_AGE) return saved
  try {
    return await fetchLive(source, view)
  } catch (error) {
    if (usable) return saved // old numbers beat none
    throw error
  }
}
