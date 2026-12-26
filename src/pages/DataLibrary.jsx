import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import DataChart from "../components/charts/DataChart"
import DatasetSearch from "./DatasetSearch"
import { CATEGORIES, REPORTS, SOURCES } from "../data/sources"

const FIRST = 12

// Charts are split by whether we found one on a city website, then by topic.
const PARTS = [
  {
    id: "city",
    title: "Also charted by the city",
    dek: "The city already publishes charts or interactive tools on these subjects. Each of ours links to the city's version.",
    has: (s) => Boolean(s.cityChart),
  },
  {
    id: "ours",
    title: "Charted by us",
    dek: "Our own charts of public datasets we didn't find charted on the city's main website. A department may chart some of them elsewhere.",
    has: (s) => !s.cityChart,
  },
].map((part) => ({
  ...part,
  sections: CATEGORIES.map((c) => ({
    ...c,
    id: `${part.id}-${c.id}`,
    sources: SOURCES.filter((s) => s.category === c.id && part.has(s)),
    reports: part.id === "city" ? REPORTS[c.id] ?? [] : [],
  })).filter((s) => s.sources.length || s.reports.length),
}))

const SECTIONS = PARTS.flatMap((p) => p.sections)

const count = (n, noun) => `${n} ${noun}${n === 1 ? "" : "s"}`

const Reports = ({ reports }) =>
  reports.length > 0 && (
    <div className="data-reports">
      <h4>Published as reports, not data</h4>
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

const Section = ({ section, isOpen, onToggle, target }) => {
  const { id, label, sources, reports } = section
  const [showAll, setShowAll] = useState(false)
  // A link straight to a chart further down has to reveal it.
  const all = showAll || sources.findIndex((s) => s.id === target) >= FIRST
  const shown = all ? sources : sources.slice(0, FIRST)
  return (
    <section id={id} className="data-section">
      <h3>
        <button type="button" aria-expanded={isOpen} aria-controls={`${id}-charts`} onClick={onToggle}>
          <span>{label}</span>
          <small>{sources.length ? count(sources.length, "chart") : count(reports.length, "report")}</small>
          <i aria-hidden="true" />
        </button>
      </h3>
      <div id={`${id}-charts`} hidden={!isOpen}>
        {isOpen && (
          <>
            {shown.length > 0 && (
              <div className="data-grid">
                {shown.map((s) => (
                  <div key={s.id} id={s.id} className="data-grid-item">
                    <DataChart source={s.id} stories />
                  </div>
                ))}
              </div>
            )}
            {shown.length < sources.length && (
              <button type="button" className="data-more" onClick={() => setShowAll(true)}>Show {sources.length - shown.length} more</button>
            )}
            <Reports reports={reports} />
          </>
        )}
      </div>
    </section>
  )
}

const DataLibrary = () => {
  const { hash, key } = useLocation()
  const target = decodeURIComponent(hash.slice(1))
  const [open, setOpen] = useState(() => new Set([SECTIONS[0].id]))
  const allOpen = open.size === SECTIONS.length

  const toggle = (id) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (!next.delete(id)) next.add(id)
      return next
    })

  // /data#ours-housing opens a section; /data#evictions opens its section and goes to that chart.
  useEffect(() => {
    if (!target) return
    const section = SECTIONS.find((s) => s.id === target || s.sources.some((x) => x.id === target))
    if (section) setOpen((prev) => new Set(prev).add(section.id))
    const frame = requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [target, key])

  return (
    <main className="data-library">
      <header className="data-intro">
        <h1>San Francisco, charted</h1>
        <p className="data-dek">
          {SOURCES.length} sets of public records, drawn straight from the city's open data. The charts update whenever the city does.
        </p>
        <div className="data-jump">
          <nav aria-label="Parts of this page">
            {PARTS.map((p) => <a key={p.id} href={`#${p.id}`}>{p.title}</a>)}
            <a href="#every-dataset">Every city dataset</a>
          </nav>
          <button type="button" onClick={() => setOpen(new Set(allOpen ? [] : SECTIONS.map((s) => s.id)))}>
            {allOpen ? "Close all" : "Open all"}
          </button>
        </div>
      </header>

      {PARTS.map((p) => (
        <div key={p.id} id={p.id} className="data-part">
          <h2>{p.title}</h2>
          <p className="data-dek">{p.dek}</p>
          {p.sections.map((s) => (
            <Section key={s.id} section={s} isOpen={open.has(s.id)} onToggle={() => toggle(s.id)} target={target} />
          ))}
        </div>
      ))}

      <DatasetSearch />
    </main>
  )
}

export default DataLibrary
