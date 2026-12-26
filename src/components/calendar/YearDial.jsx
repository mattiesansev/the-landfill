import { TRACKS } from "../../content/cityCalendar"
import { countdown, dateRange, dayAngle, format, addDays } from "./dates"

const SIZE = 680
const C = SIZE / 2
const EDGE = 292 // outer edge of the rings
const RING = 38
const HOLE = EDGE - RING * TRACKS.length

const point = (angle, r) => {
  const rad = ((angle - 90) * Math.PI) / 180
  return [C + r * Math.cos(rad), C + r * Math.sin(rad)]
}

const arc = (from, to, r) => {
  const [x1, y1] = point(from, r)
  const [x2, y2] = point(to, r)
  return `M${x1} ${y1}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x2} ${y2}`
}

const wedge = (from, to) => {
  const [x1, y1] = point(to, HOLE)
  const [x2, y2] = point(from, HOLE)
  return `${arc(from, to, EDGE)}L${x1} ${y1}A${HOLE} ${HOLE} 0 ${to - from > 180 ? 1 : 0} 0 ${x2} ${y2}Z`
}

// Clockwise sweep from one date to a later one, across New Year if needed.
const sweep = (from, to) => {
  const start = dayAngle(from)
  const end = dayAngle(to)
  return [start, end < start ? end + 360 : end]
}

const MONTHS = Array.from({ length: 12 }, (_, i) => `2027-${String(i + 1).padStart(2, "0")}-01`)

const ringRadius = (track) => EDGE - RING * (TRACKS.findIndex((t) => t.id === track) + 0.5)
const color = (track) => TRACKS.find((t) => t.id === track).color

// A year as a clock face: one ring per kind of decision, with the hand on today.
const YearDial = ({ today, yearEnd, windowEnd, isFullYear, events, meetings, active, onActivate, onPick }) => {
  const now = dayAngle(today)
  const [from, to] = sweep(today, windowEnd)
  const inWindow = (item) => item.date <= windowEnd

  // Dots a few days apart on one ring would overlap, so every second one moves inward.
  const last = {}
  const marked = new Set(events.map(({ date, track }) => date + track))
  const ticks = meetings.filter(({ date, track }) => !marked.has(date + track))

  const dots = events.map((event) => {
    const angle = dayAngle(event.date)
    const prev = last[event.track]
    const nudged = !event.end && prev && Math.abs(angle - prev.angle) < 5 && !prev.nudged
    last[event.track] = { angle, nudged }
    return { event, angle, r: ringRadius(event.track) - (nudged ? 13 : 0) }
  })

  return (
    <div className="dial">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="group" aria-label="The next 12 months as a clock face">
        {isFullYear ? (
          <circle className="dial-window" cx={C} cy={C} r={(EDGE + HOLE) / 2} strokeWidth={EDGE - HOLE} fill="none" />
        ) : (
          <path className="dial-window-wedge" d={wedge(from, to)} />
        )}

        {TRACKS.map((track, i) => (
          <circle key={track.id} className="dial-ring" cx={C} cy={C} r={EDGE - RING * i} />
        ))}
        <circle className="dial-ring" cx={C} cy={C} r={HOLE} />

        {MONTHS.map((iso) => {
          const angle = dayAngle(iso)
          const [x1, y1] = point(angle, HOLE)
          const [x2, y2] = point(angle, EDGE + 8)
          const [tx, ty] = point(angle + 15, EDGE + 23)
          return (
            <g key={iso} aria-hidden="true">
              <line className="dial-month-line" x1={x1} y1={y1} x2={x2} y2={y2} />
              <text className="dial-month" x={tx} y={ty}>
                {format(iso, { month: "short" })}
              </text>
            </g>
          )
        })}

        {ticks.map((meeting) => {
          const angle = dayAngle(meeting.date)
          const r = ringRadius(meeting.track)
          const [x1, y1] = point(angle, r - 7)
          const [x2, y2] = point(angle, r + 7)
          return (
            <g
              key={`${meeting.body}-${meeting.date}`}
              className={`dial-tick ${inWindow(meeting) ? "" : "is-later"}`}
              aria-hidden="true"
              onPointerEnter={() => onActivate(meeting)}
              onPointerLeave={() => onActivate(null)}
            >
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color(meeting.track)} />
              <line className="dial-hit" x1={x1} y1={y1} x2={x2} y2={y2} />
            </g>
          )
        })}

        {dots.map(({ event, angle, r }) => {
          const [x, y] = point(angle, r)
          return (
            <g
              key={event.date + event.title}
              className={`dial-event ${inWindow(event) ? "" : "is-later"} ${active === event ? "is-active" : ""}`}
              role="button"
              tabIndex={0}
              aria-label={`${dateRange(event)}: ${event.title}`}
              onPointerEnter={() => onActivate(event)}
              onPointerLeave={() => onActivate(null)}
              onFocus={() => onActivate(event)}
              onBlur={() => onActivate(null)}
              onClick={() => onPick(event)}
              onKeyDown={(e) => {
                if (e.key !== "Enter" && e.key !== " ") return
                e.preventDefault()
                onPick(event)
              }}
            >
              {event.end ? (
                <path
                  className={`dial-period ${event.quiet ? "is-quiet" : ""}`}
                  d={arc(...sweep(event.date < today ? today : event.date, event.end < yearEnd ? addDays(event.end, 1) : yearEnd), r)}
                  stroke={color(event.track)}
                />
              ) : (
                <>
                  <circle className="dial-hit-dot" cx={x} cy={y} r="15" />
                  <circle
                    className="dial-dot"
                    cx={x}
                    cy={y}
                    r="7.5"
                    fill={event.status === "expected" ? "var(--white)" : color(event.track)}
                    stroke={event.status === "expected" ? color(event.track) : "var(--white)"}
                  />
                </>
              )}
            </g>
          )
        })}

        <g className="dial-hand" aria-hidden="true">
          <line x1={point(now, HOLE)[0]} y1={point(now, HOLE)[1]} x2={point(now, EDGE + 8)[0]} y2={point(now, EDGE + 8)[1]} />
          <circle cx={point(now, HOLE)[0]} cy={point(now, HOLE)[1]} r="5" />
        </g>
      </svg>

      <div className="dial-center" aria-live="polite">
        {active && (
          <>
            <span className="dial-center-date">{dateRange(active)}</span>
            <strong>{active.title}</strong>
            <span>{countdown(today, active)}</span>
          </>
        )}
      </div>
    </div>
  )
}

export default YearDial
