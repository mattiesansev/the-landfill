import { useEffect, useState } from "react"
import { SOURCES } from "../data/sources"
import { datasetUrl, fetchRows } from "../data/soda"

// The city's own list of its datasets, refreshed daily.
const INVENTORY = "y8fp-fbf5"
const PAGE = 12

const DatasetSearch = () => {
  const [text, setText] = useState("")
  const [limit, setLimit] = useState(PAGE)
  const [{ status, all }, setState] = useState({ status: "loading", all: [] })

  // The full list is small, so load it once and filter it here.
  useEffect(() => {
    let current = true
    fetchRows(INVENTORY, {
      // Some datasets are listed more than once, so group by id.
      $select: "dataset_id, max(dataset_name) AS dataset_name, max(department_or_division) AS department, max(category) AS category, max(update_frequency) AS update_frequency, max(monthly_views::number) AS views",
      $where: "publishing_status = 'Published' AND dataset_id IS NOT NULL",
      $group: "dataset_id",
      $order: "views DESC NULL LAST",
      $limit: 5000,
    })
      .then(({ rows }) => current && setState({ status: "ready", all: rows }))
      .catch(() => current && setState({ status: "error", all: [] }))
    return () => {
      current = false
    }
  }, [])

  // Every word has to match, ignoring a final "s" so "trees" finds "Street Tree List".
  const words = text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map((w) => (w.length > 3 ? w.replace(/s$/, "") : w))
  const rows = all.filter((r) => {
    const label = ` ${r.dataset_name} ${r.department ?? ""} ${r.category ?? ""}`.toLowerCase().replace(/[^a-z0-9]+/g, " ")
    // Match the start of a word, so "tree" doesn't find every "street".
    return words.every((w) => label.includes(` ${w}`))
  })

  return (
    <section id="every-dataset" className="dataset-search" aria-labelledby="dataset-search-title">
      <h2 id="dataset-search-title">Every city dataset</h2>
      <p className="data-dek">Search everything San Francisco publishes. Each name opens the city's full table, including lists and maps we haven't charted.</p>
      <input
        type="search"
        value={text}
        aria-label="Search city datasets"
        placeholder="Try “parking” or “trees”"
        onChange={(e) => {
          setText(e.target.value)
          setLimit(PAGE)
        }}
      />
      <div aria-live="polite">
        {status === "error" && <p>Couldn't load the list from data.sf.gov. Reload the page to try again.</p>}
        {status === "loading" && <p>Loading the city's list…</p>}
        {status === "ready" && !rows.length && <p>No city datasets match “{text.trim()}.”</p>}
      </div>
      <ul>
        {rows.slice(0, limit).map((r) => {
          const charted = SOURCES.find((s) => s.dataset === r.dataset_id || s.views.some((v) => v.dataset === r.dataset_id))
          return (
            <li key={r.dataset_id}>
              <a href={datasetUrl(r.dataset_id)} target="_blank" rel="noopener noreferrer">{r.dataset_name}</a>
              <span>
                {[r.department, r.update_frequency].filter(Boolean).join(" · ")}
                {charted && <> · <a href={`#${charted.id}`}>See chart</a></>}
              </span>
            </li>
          )
        })}
      </ul>
      {rows.length > limit && <button type="button" onClick={() => setLimit(limit + 24)}>Show more</button>}
    </section>
  )
}

export default DatasetSearch
