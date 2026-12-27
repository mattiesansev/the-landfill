import { calendarFile } from "./calendarFile"

const AddToCalendar = ({ item }) => {
  const save = () => {
    const url = URL.createObjectURL(new Blob([calendarFile(item)], { type: "text/calendar" }))
    const link = document.createElement("a")
    link.href = url
    link.download = `${item.date}-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ics`
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return (
    <button type="button" className="opt-add" onClick={save} aria-label={`Add to calendar: ${item.title}`}>
      Add to calendar
    </button>
  )
}

export default AddToCalendar
