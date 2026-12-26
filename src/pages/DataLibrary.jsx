import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import DataChart from "../components/charts/DataChart"
import DatasetSearch from "./DatasetSearch"
import { CATEGORIES, REPORTS, SOURCES, getSource } from "../data/sources"

const inCategory = (id) => SOURCES.filter((s) => s.category === id)

const Reports = ({ reports }) =>
  reports.length > 0 && (
    <div className="data-reports">
      <h3>Published as reports, not data</h3>
      <p>The city doesn't offer these in a form a chart can read.</p>
      <ul>
        {reports.map((r) => (
          <li key={r.url}>
            <a href={r.url} target="_blank" rel="noopener noreferrer">{r.name}</a>
            <span>{r.updates}</span>
          </li>
        ))}
      </ul>
    </div>
  )

const DataLibrary = () => {
  const { hash, key } = useLocation()
  const [open, setOpen] = useState(() => new Set([CATEGORIES[0].id]))
  const allOpen = open.size === CATEGORIES.length

  const toggle = (id) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (!next.delete(id)) next.add(id)
      return next
    })

  // /data#housing opens a section; /data#evictions opens its section and goes to that chart.
  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1))
    const category = CATEGORIES.find((c) => c.id === (getSource(id)?.category ?? id))
    if (!category) return
    setOpen((prev) => new Set(prev).add(category.id))
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [hash, key])

  return (
    <main className="data-library">
      <header className="data-intro">
        <h1>San Francisco, charted</h1>
        <p className="data-dek">
          {SOURCES.length} sets of public records, drawn straight from the city's open data. The charts update whenever the city does.
        </p>
        <div className="data-jump">
          <nav aria-label="Chart topics">
            {CATEGORIES.map((c) => <a key={c.id} href={`#${c.id}`}>{c.label}</a>)}
          </nav>
          <button type="button" onClick={() => setOpen(new Set(allOpen ? [] : CATEGORIES.map((c) => c.id)))}>
            {allOpen ? "Close all" : "Open all"}
          </button>
        </div>
      </header>

      {CATEGORIES.map((c) => {
        const sources = inCategory(c.id)
        const isOpen = open.has(c.id)
        return (
          <section key={c.id} id={c.id} className="data-section">
            <h2>
              <button type="button" aria-expanded={isOpen} aria-controls={`${c.id}-charts`} onClick={() => toggle(c.id)}>
                <span>{c.label}</span>
                <small>{sources.length} charts</small>
                <i aria-hidden="true" />
              </button>
            </h2>
            <p className="data-dek">{c.dek}</p>
            <div id={`${c.id}-charts`} hidden={!isOpen}>
              {isOpen && (
                <>
                  <div className="data-grid">
                    {sources.map((s) => (
                      <div key={s.id} id={s.id} className="data-grid-item">
                        <DataChart source={s.id} stories />
                      </div>
                    ))}
                  </div>
                  <Reports reports={REPORTS[c.id] ?? []} />
                </>
              )}
            </div>
          </section>
        )
      })}

      <DatasetSearch />
    </main>
  )
}

export default DataLibrary
