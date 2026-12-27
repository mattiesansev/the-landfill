import { useState } from "react"
import { EVENTS, MEETINGS, TRACKS } from "../../content/cityCalendar"
import Action from "./Action"
import Sources from "./Sources"
import { addDays, dateRange, format } from "./dates"

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const SHORT = { board: "Full Board", sfmta: "SFMTA", schools: "School board", planning: "Planning" }

const color = (track) => TRACKS.find(({ id }) => id === track).color
const covers = (event, iso) => iso >= event.date && iso <= (event.end ?? event.date)
const addMonths = (month, n) => {
  const [year, m] = month.split("-").map(Number)
  return new Date(Date.UTC(year, m - 1 + n, 1)).toISOString().slice(0, 7)
}

// Weeks from Sunday to Saturday that cover the month.
const monthGrid = (month) => {
  const first = `${month}-01`
  const start = addDays(first, -new Date(`${first}T00:00:00Z`).getUTCDay())
  const last = addDays(`${addMonths(month, 1)}-01`, -1)
  const weeks = []
  for (let day = start; day <= last; day = addDays(day, 7)) {
    weeks.push(Array.from({ length: 7 }, (_, i) => addDays(day, i)))
  }
  return weeks
}

const dayItems = (iso) => ({
  events: EVENTS.filter((event) => covers(event, iso)),
  meetings: MEETINGS.filter(({ dates }) => dates.includes(iso)),
})

// A wall calendar. Pick a day to see what happens and how to take part.
const MonthView = ({ today }) => {
  const next = EVENTS.filter(({ date, quiet }) => date >= today && !quiet).sort((a, b) => a.date.localeCompare(b.date))[0]
  const [selected, setSelected] = useState(next?.date ?? today)
  const [month, setMonth] = useState(selected.slice(0, 7))

  const go = (n) => {
    const target = addMonths(month, n)
    const first = EVENTS.filter((e) => e.date.startsWith(target) && e.date >= today && !e.quiet).map((e) => e.date).sort()[0]
    setMonth(target)
    setSelected(first ?? (today.startsWith(target) ? today : `${target}-01`))
  }

  const { events, meetings } = dayItems(selected)
  const lastDate = MEETINGS.flatMap(({ dates }) => dates).sort().at(-1)

  return (
    <div className="month">
      <section>
        <div className="month-head">
          <h2 aria-live="polite">{format(`${month}-01`, { month: "long", year: "numeric" })}</h2>
          <div>
            <button type="button" onClick={() => go(-1)} disabled={month <= today.slice(0, 7)} aria-label="Previous month">
              ←
            </button>
            <button type="button" onClick={() => go(1)} disabled={month >= lastDate.slice(0, 7)} aria-label="Next month">
              →
            </button>
          </div>
        </div>
        <table className="month-grid">
          <thead>
            <tr>{WEEKDAYS.map((day) => <th key={day} scope="col">{day}</th>)}</tr>
          </thead>
          <tbody>
            {monthGrid(month).map((week) => (
              <tr key={week[0]}>
                {week.map((iso) => {
                  if (!iso.startsWith(month)) return <td key={iso} className="is-outside" />
                  const items = dayItems(iso)
                  const quiet = items.events.some((event) => event.quiet)
                  const canSpeak = items.events.some(({ date, act }) => date === iso && act?.kind === "speak")
                  return (
                    <td key={iso} className={quiet ? "is-quiet" : ""}>
                      <button
                        type="button"
                        className={iso === today ? "is-today" : ""}
                        aria-pressed={iso === selected}
                        aria-label={[
                          format(iso, { weekday: "long", month: "long", day: "numeric" }),
                          ...items.events.map(({ title }) => title),
                          ...items.meetings.map(({ name }) => `${name} meeting`),
                        ].join(", ")}
                        onClick={() => setSelected(iso)}
                      >
                        <span className="month-day">
                          {format(iso, { day: "numeric" })}
                          {canSpeak && <span className="month-speak">Speak</span>}
                        </span>
                        {items.events.filter(({ quiet: q }) => !q).map((event) => (
                          <span
                            key={event.title}
                            className={`month-event ${event.date === iso ? "" : "is-continued"}`}
                            style={{ "--key": color(event.track) }}
                          >
                            {event.date === iso && <span>{event.title}</span>}
                          </span>
                        ))}
                        {items.meetings.map(({ id, track }) => (
                          <span key={id} className="month-meeting" style={{ "--key": color(track) }}>
                            <span>{SHORT[id]}</span>
                          </span>
                        ))}
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="cal-legend">
          {TRACKS.map(({ id, label, color: c }) => (
            <li key={id}><span className="cal-key" style={{ background: c }} />{label}</li>
          ))}
          <li><span className="month-quiet-key" />Board recess</li>
        </ul>
      </section>

      <section className="month-day-panel" aria-live="polite">
        <h2>{format(selected, { weekday: "long", month: "long", day: "numeric" })}</h2>
        {events.map((event) => (
          <div key={event.title} className="month-item">
            <h3>
              <span className="cal-key" style={{ background: color(event.track) }} />
              {event.title}
            </h3>
            {event.end && <div className="month-when">{dateRange(event)}</div>}
            <div>{event.detail}</div>
            {event.act && <Action act={event.act} />}
            {event.basis && <div className="next-basis">Not confirmed. {event.basis}</div>}
            <Sources item={event} />
          </div>
        ))}
        {meetings.map(({ id, name, track, time, place, join, source, more }) => (
          <div key={id} className="month-item">
            <h3>
              <span className="cal-key" style={{ background: color(track) }} />
              {name} meeting
            </h3>
            <div className="month-when">Usually {time}, {place}</div>
            <div>{join}</div>
            <Sources item={{ source, more }} />
          </div>
        ))}
        {events.length + meetings.length === 0 && <div className="month-item">Nothing listed for this day.</div>}
      </section>
    </div>
  )
}

export default MonthView
