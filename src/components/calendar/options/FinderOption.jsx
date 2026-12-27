import { useState } from "react"
import { TOPICS } from "../../../content/cityCalendar"
import Action from "../Action"
import Sources from "../Sources"
import { addDays, countdown, format, shortDate } from "../dates"
import AddToCalendar from "./AddToCalendar"
import { getListings, timeText } from "./listings"

const RANGES = [
  { label: "Next 30 days", days: 30 },
  { label: "Next 3 months", days: 91 },
  { label: "All dates", days: 9999 },
]
const ACTIONS = [
  { id: "speak", label: "Speak" },
  { id: "watch", label: "Watch live" },
  { id: "vote", label: "Vote" },
]
const PAGE = 12

const toggle = (list, id) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])

const Chips = ({ label, options, selected, onToggle }) => (
  <fieldset>
    <legend>{label}</legend>
    <div className="opt-chips">
      {options.map(({ id, label: text }) => (
        <button key={id} type="button" aria-pressed={selected.includes(id)} onClick={() => onToggle(id)}>
          {text}
        </button>
      ))}
    </div>
  </fieldset>
)

// Modeled on Chicago Documenters: every date in one list, narrowed by filters.
const FinderOption = ({ today }) => {
  const [search, setSearch] = useState("")
  const [topics, setTopics] = useState([])
  const [actions, setActions] = useState([])
  const [days, setDays] = useState(91)
  const [shown, setShown] = useState(PAGE)

  // Any filter change starts the list from the top again.
  const change = (setter) => (value) => {
    setter(value)
    setShown(PAGE)
  }

  const words = search.toLowerCase().split(/\s+/).filter(Boolean)
  const last = addDays(today, days)
  const results = getListings(today).filter((item) => {
    const text = [item.title, item.detail, ...TOPICS.filter(({ id }) => item.topics.includes(id)).map(({ label }) => label)].join(" ").toLowerCase()
    return (
      item.date <= last &&
      (topics.length === 0 || item.topics.some((id) => topics.includes(id))) &&
      (actions.length === 0 || actions.includes(item.act?.kind)) &&
      words.every((word) => text.includes(word))
    )
  })
  const filtered = search || topics.length > 0 || actions.length > 0 || days !== 91

  const clear = () => {
    setSearch("")
    setTopics([])
    setActions([])
    setDays(91)
    setShown(PAGE)
  }

  return (
    <>
      <h1>Find a City Hall date</h1>
      <div className="finder">
        <section className="finder-filters" aria-label="Filters">
          <label>
            Search
            <input type="search" value={search} onChange={(e) => change(setSearch)(e.target.value)} placeholder="Tenant, tax, mayor" />
          </label>
          <Chips label="Topic" options={TOPICS} selected={topics} onToggle={(id) => change(setTopics)(toggle(topics, id))} />
          <Chips label="What you can do" options={ACTIONS} selected={actions} onToggle={(id) => change(setActions)(toggle(actions, id))} />
          <fieldset>
            <legend>When</legend>
            <div className="opt-chips">
              {RANGES.map((range) => (
                <button key={range.days} type="button" aria-pressed={range.days === days} onClick={() => change(setDays)(range.days)}>
                  {range.label}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="finder-count">
            <span role="status">{results.length} {results.length === 1 ? "date" : "dates"}</span>
            {filtered && <button type="button" onClick={clear}>Clear filters</button>}
          </div>
        </section>

        <section aria-label="Results">
          {results.length === 0 && <div className="finder-empty">No dates match. Try fewer filters or a longer time range.</div>}
          <ol className="finder-list">
            {results.slice(0, shown).map((item) => (
              <li key={item.id} className={item.usual ? "" : "is-event"}>
                <time dateTime={item.date}>
                  <span>{format(item.date, { month: "short" })}</span>
                  <strong>{format(item.date, { day: "numeric" })}</strong>
                  <span>{format(item.date, { weekday: "short" })}</span>
                </time>
                <div>
                  <h2>{item.title}</h2>
                  <div className="finder-meta">
                    {[item.end && `Until ${shortDate(item.end)}`, timeText(item), item.place, countdown(today, item)].filter(Boolean).map((text) => (
                      <span key={text}>{text}</span>
                    ))}
                  </div>
                  {item.detail && <div>{item.detail}</div>}
                  {item.act && <Action act={item.act} />}
                  {item.basis && <div className="next-basis">Not confirmed. {item.basis}</div>}
                  <Sources item={item} />
                </div>
                <AddToCalendar item={item} />
              </li>
            ))}
          </ol>
          {results.length > shown && (
            <button type="button" className="finder-more" onClick={() => setShown(shown + PAGE)}>
              Show {Math.min(PAGE, results.length - shown)} more
            </button>
          )}
        </section>
      </div>
    </>
  )
}

export default FinderOption
