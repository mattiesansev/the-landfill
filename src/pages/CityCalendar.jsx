import { useState } from "react"
import { useSearchParams } from "react-router-dom"
import { format, todayInSF } from "../components/calendar/dates"
import CurrentOption from "../components/calendar/options/CurrentOption"
import ExplainerOption from "../components/calendar/options/ExplainerOption"
import FinderOption from "../components/calendar/options/FinderOption"
import NoticesOption from "../components/calendar/options/NoticesOption"
import OptionSwitcher from "../components/calendar/options/OptionSwitcher"
import { CHECKED_ON } from "../content/cityCalendar"

// Design options to choose between. Each has its own link: /calendar?option=finder
const OPTIONS = [
  { id: "current", name: "Current version", note: "What we have now", Component: CurrentOption },
  { id: "finder", name: "Finder", note: "Like Chicago Documenters", Component: FinderOption },
  { id: "explainer", name: "Explainer", note: "Like Chicago Councilmatic", Component: ExplainerOption },
  { id: "notices", name: "Notice board", note: "Like Boston Public Notices", Component: NoticesOption },
]

const CityCalendar = () => {
  const [today] = useState(todayInSF)
  const [params, setParams] = useSearchParams()
  const { id: current, Component } = OPTIONS.find(({ id }) => id === params.get("option")) ?? OPTIONS[0]

  return (
    <main className="city-calendar">
      <Component today={today} />

      <div className="cal-foot">
        Dates last checked {format(CHECKED_ON, { month: "long", day: "numeric", year: "numeric" })}. Meetings get moved
        and canceled, so check the linked source before you go.
      </div>

      <OptionSwitcher
        options={OPTIONS}
        current={current}
        onChange={(id) => setParams(id === "current" ? {} : { option: id }, { replace: true })}
      />
    </main>
  )
}

export default CityCalendar
