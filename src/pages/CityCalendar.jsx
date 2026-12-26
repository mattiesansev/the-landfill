import { useState } from "react"
import { useSearchParams } from "react-router-dom"
import ClockView from "../components/calendar/ClockView"
import DecisionsView from "../components/calendar/DecisionsView"
import MonthView from "../components/calendar/MonthView"
import NextView from "../components/calendar/NextView"
import { format, todayInSF } from "../components/calendar/dates"
import { CHECKED_ON } from "../content/cityCalendar"

// Each view has its own link: /calendar?view=month
const VIEWS = [
  { id: "next", label: "Don’t miss", Component: NextView },
  { id: "month", label: "Month", Component: MonthView },
  { id: "decisions", label: "Follow a decision", Component: DecisionsView },
  { id: "clock", label: "Year clock", Component: ClockView },
]

const CityCalendar = () => {
  const [today] = useState(todayInSF)
  const [params, setParams] = useSearchParams()
  const { id: current, Component } = VIEWS.find(({ id }) => id === params.get("view")) ?? VIEWS[0]

  return (
    <main className="city-calendar">
      <header className="cal-head">
        <h1>What’s next at City Hall</h1>
        <nav className="cal-views" aria-label="Calendar views">
          {VIEWS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-current={id === current ? "page" : undefined}
              onClick={() => setParams({ view: id }, { replace: true, preventScrollReset: true })}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <Component today={today} />

      <div className="cal-foot">
        Dates last checked {format(CHECKED_ON, { month: "long", day: "numeric", year: "numeric" })}. Meetings get moved
        and canceled, so check the linked source before you go.
      </div>
    </main>
  )
}

export default CityCalendar
