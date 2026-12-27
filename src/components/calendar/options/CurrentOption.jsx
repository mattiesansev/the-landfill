import { useSearchParams } from "react-router-dom"
import ClockView from "../ClockView"
import DecisionsView from "../DecisionsView"
import MonthView from "../MonthView"
import NextView from "../NextView"

// Each view has its own link: /calendar?view=month
const VIEWS = [
  { id: "next", label: "Don’t miss", Component: NextView },
  { id: "month", label: "Month", Component: MonthView },
  { id: "decisions", label: "Follow a decision", Component: DecisionsView },
  { id: "clock", label: "Year clock", Component: ClockView },
]

const CurrentOption = ({ today }) => {
  const [params, setParams] = useSearchParams()
  const { id: current, Component } = VIEWS.find(({ id }) => id === params.get("view")) ?? VIEWS[0]

  return (
    <>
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
    </>
  )
}

export default CurrentOption
