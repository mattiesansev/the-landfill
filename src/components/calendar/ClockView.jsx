import { useEffect, useMemo, useState } from "react"
import Sources from "./Sources"
import YearDial from "./YearDial"
import { addDays, countdown, daysBetween, format, shortDate } from "./dates"
import { EVENTS, MEETINGS, NEXT_ELECTIONS, TRACKS, WEEK } from "../../content/cityCalendar"

const RANGES = [
  { id: "month", label: "Next 30 days", days: 30 },
  { id: "quarter", label: "Next 3 months", days: 91 },
  { id: "year", label: "Next 12 months", days: 364 },
]

const allMeetings = MEETINGS.flatMap(({ id, track, name, dates }) =>
  dates.map((date) => ({ date, track, body: id, title: `${name} meeting` })),
)

const trackOf = (id) => TRACKS.find((track) => track.id === id)
const eventId = (event) => `event-${event.date}-${event.track}`
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`

const EventRow = ({ event, today, active, onActivate }) => (
  <li
    id={eventId(event)}
    className={`cal-event ${active ? "is-active" : ""}`}
    onPointerEnter={() => onActivate(event)}
    onPointerLeave={() => onActivate(null)}
  >
    <time dateTime={event.date} className="cal-event-date">
      <span className="cal-event-day">{format(event.date, { day: "numeric" })}</span>
      <span>{event.end ? `to ${shortDate(event.end)}` : format(event.date, { weekday: "short" })}</span>
    </time>
    <div>
      <div className="cal-event-meta">
        <span className="cal-key" style={{ background: trackOf(event.track).color }} />
        {trackOf(event.track).label}
        <span className="cal-event-countdown">{countdown(today, event)}</span>
      </div>
      <h3>{event.title}</h3>
      <div className="cal-event-detail">{event.detail}</div>
      {event.status === "expected" && (
        <div className="cal-event-basis">
          <strong>Not confirmed.</strong> {event.basis}
        </div>
      )}
      <Sources item={event} />
    </div>
  </li>
)

// The next 12 months as a clock face, with the dates listed beside it.
const ClockView = ({ today }) => {
  const [rangeId, setRangeId] = useState("quarter")
  const [hidden, setHidden] = useState([])
  const [hovered, setHovered] = useState(null)
  const [picked, setPicked] = useState(null)

  const range = RANGES.find(({ id }) => id === rangeId)
  const windowEnd = addDays(today, range.days)
  const yearEnd = addDays(today, 364)

  // The dial always shows 12 months; the list shows only the chosen window.
  const { events, meetings } = useMemo(() => {
    const visible = (item) =>
      (item.end ?? item.date) >= today && item.date <= yearEnd && !hidden.includes(item.track)
    return {
      events: EVENTS.filter(visible).sort((a, b) => a.date.localeCompare(b.date)),
      meetings: allMeetings.filter(visible).sort((a, b) => a.date.localeCompare(b.date)),
    }
  }, [today, yearEnd, hidden])

  const listed = events.filter(({ date }) => date <= windowEnd)
  const listedMeetings = meetings.filter(({ date }) => date <= windowEnd)
  const nextUp = events.find(({ date, quiet }) => date >= today && !quiet)
  const active = hovered ?? (events.includes(picked) ? picked : null) ?? nextUp

  const months = useMemo(() => {
    const byMonth = {}
    const monthOf = (item) => (item.date < today ? today : item.date).slice(0, 7)
    const get = (key) => (byMonth[key] ??= { events: [], meetings: {} })
    listed.forEach((event) => get(monthOf(event)).events.push(event))
    listedMeetings.forEach(({ date, body }) => (get(monthOf({ date })).meetings[body] ??= []).push(date))
    return Object.entries(byMonth).sort(([a], [b]) => a.localeCompare(b))
  }, [listed, listedMeetings, today])

  // Clicking a dot goes to its entry, after the list has widened to include it.
  const pick = (event) => {
    if (event.date > windowEnd) setRangeId("year")
    setPicked(event)
  }
  useEffect(() => {
    if (!picked) return
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    document.getElementById(eventId(picked))?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" })
  }, [picked])

  const changeRange = (id) => {
    setPicked(null)
    setRangeId(id)
  }

  const toggle = (id) =>
    setHidden((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]))

  const nextElections = NEXT_ELECTIONS.filter(({ date }) => date >= today)

  return (
    <>
      <div className="cal-controls">
        <div className="cal-ranges" role="group" aria-label="Time range">
          {RANGES.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={id === rangeId} onClick={() => changeRange(id)}>
              {label}
            </button>
          ))}
        </div>
        <div className="cal-tracks" role="group" aria-label="Topics shown">
          {TRACKS.map(({ id, label, color }) => (
            <button key={id} type="button" aria-pressed={!hidden.includes(id)} onClick={() => toggle(id)}>
              <span className="cal-key" style={{ "--key": color }} />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="cal-main">
        <section className="cal-dial" aria-label="Year at a glance">
          <YearDial
            today={today}
            yearEnd={yearEnd}
            windowEnd={windowEnd}
            isFullYear={rangeId === "year"}
            events={events}
            meetings={meetings}
            active={active}
            onActivate={setHovered}
            onPick={pick}
          />
          <ul className="cal-legend">
            <li><span className="legend-hand" />Today, {shortDate(today)}</li>
            <li><span className="legend-dot" />Date to watch</li>
            <li><span className="legend-dot is-open" />Not confirmed</li>
            <li><span className="legend-tick" />Regular meeting</li>
            <li><span className="legend-quiet" />Recess</li>
          </ul>
        </section>

        <section className="cal-list" aria-label={range.label}>
          <div className="cal-summary">
            <strong>{plural(listed.length, "date to watch", "dates to watch")}</strong> and{" "}
            {plural(listedMeetings.length, "regular meeting", "regular meetings")} through{" "}
            {format(windowEnd, { month: "long", day: "numeric", year: "numeric" })}
          </div>

          {months.map(([month, group]) => (
            <section key={month} className="cal-month">
              <h2>{format(`${month}-01`, { month: "long", year: "numeric" })}</h2>
              {group.events.length > 0 && (
                <ul>
                  {group.events.map((event) => (
                    <EventRow
                      key={event.date + event.title}
                      event={event}
                      today={today}
                      active={hovered === event || (!hovered && picked === event)}
                      onActivate={setHovered}
                    />
                  ))}
                </ul>
              )}
              {Object.keys(group.meetings).length > 0 && (
                <dl className="cal-meetings">
                  {MEETINGS.filter(({ id }) => group.meetings[id]).map(({ id, name, source }) => (
                    <div key={id}>
                      <dt>
                        <a href={source.url} target="_blank" rel="noreferrer">{name}</a>
                      </dt>
                      <dd>{group.meetings[id].map((date) => format(date, { day: "numeric" })).join(", ")}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </section>
          ))}
          {months.length === 0 && <div className="cal-empty">Nothing listed. Turn a topic back on or pick a longer range.</div>}
        </section>
      </div>

      {nextElections.length > 0 && (
        <section className="cal-block cal-elections">
          <h2>The next time San Franciscans vote</h2>
          <div className="cal-block-dek">
            City elections now happen in even years. No citywide election is scheduled for 2027.
          </div>
          <div className="cal-election-grid">
            {nextElections.map(({ date, title, detail, source }) => (
              <div key={date}>
                <div className="cal-election-count">{daysBetween(today, date)} days</div>
                <h3>
                  {title}, {format(date, { month: "long", day: "numeric", year: "numeric" })}
                </h3>
                <div>{detail}</div>
                <Sources item={{ source }} />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="cal-block cal-week">
        <h2>A normal week</h2>
        <div className="cal-block-dek">
          Most laws get their public hearing in a committee. The full Board votes on Tuesday.
        </div>
        <div className="cal-week-grid">
          {WEEK.map(({ day, items }) => (
            <div key={day}>
              <h3>{day}</h3>
              <ul>
                {items.map(({ time, name, note, track, main, source }) => (
                  <li key={name} className={main ? "is-main" : ""} style={{ "--key": trackOf(track).color }}>
                    <span>{time}</span>
                    <strong><a href={source.url} target="_blank" rel="noreferrer">{name}</a></strong>
                    {note && <span>{note}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default ClockView
