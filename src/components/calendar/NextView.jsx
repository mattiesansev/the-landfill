import { EVENTS, NEXT_ELECTIONS } from "../../content/cityCalendar"
import Action from "./Action"
import Sources from "./Sources"
import { countdown, dateRange, daysBetween, format } from "./dates"

const WAYS = [
  { kind: "speak", label: "Speak up" },
  { kind: "watch", label: "Watch live" },
  { kind: "vote", label: "Vote" },
]

const longDate = (iso) => format(iso, { weekday: "long", month: "long", day: "numeric" })

// One thing not to miss, then ways to take part, then the other big dates.
const NextView = ({ today }) => {
  const upcoming = EVENTS.filter(({ date, end }) => (end ?? date) >= today).sort((a, b) => a.date.localeCompare(b.date))
  const [first, ...later] = upcoming.filter(({ key }) => key)
  const election = NEXT_ELECTIONS.find(({ date }) => date >= today)

  const ways = WAYS.map(({ kind, label }) => {
    if (kind !== "vote") return { label, item: upcoming.find((event) => event.act?.kind === kind && event !== first) }
    return { label, item: election && { ...election, act: { text: election.detail } } }
  }).filter(({ item }) => item)

  if (!first) return <div className="cal-empty">No big dates are listed right now.</div>
  const days = Math.max(0, daysBetween(today, first.date))

  return (
    <div className="next">
      <section className="next-hero">
        <div className="next-count">
          <span>{days}</span>
          {days === 1 ? "day away" : "days away"}
        </div>
        <div>
          <div className="next-date">{first.end ? dateRange(first) : longDate(first.date)}</div>
          <h2>{first.title}</h2>
          <div className="next-detail">{first.detail}</div>
          {first.act && <Action act={first.act} />}
          {first.basis && <div className="next-basis">Not confirmed. {first.basis}</div>}
          <Sources item={first} />
        </div>
      </section>

      <section className="next-ways">
        <h2>Three ways to take part</h2>
        <div className="next-ways-grid">
          {ways.map(({ label, item }) => (
            <div key={label}>
              <h3>{label}</h3>
              <div className="next-way-date">
                {format(item.date, { month: "short", day: "numeric", ...(item.date.slice(0, 4) > first.date.slice(0, 4) && { year: "numeric" }) })}
              </div>
              <strong>{item.title}</strong>
              <div>{item.act.text}</div>
              <Sources item={item} />
            </div>
          ))}
        </div>
      </section>

      {later.length > 0 && (
        <section className="next-later">
          <h2>The other big dates</h2>
          <ol>
            {later.map((event) => (
              <li key={event.date + event.title}>
                <time dateTime={event.date}>{dateRange(event)}</time>
                <div>
                  <h3>{event.title}</h3>
                  <div>{event.detail}</div>
                  {event.act && <Action act={event.act} />}
                  {event.basis && <div className="next-basis">Not confirmed. {event.basis}</div>}
                  <Sources item={event} />
                </div>
                <span>{countdown(today, event)}</span>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  )
}

export default NextView
