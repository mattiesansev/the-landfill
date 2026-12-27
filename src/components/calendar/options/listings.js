import { EVENTS, MEETINGS } from "../../../content/cityCalendar"

// One date-ordered list of events and regular meetings, in the same shape.
// A meeting is left out when an event already covers it and says how to speak there.
export const getListings = (today) => {
  const events = EVENTS.filter(({ date, end, quiet }) => !quiet && (end ?? date) >= today).map((event) => {
    const body = MEETINGS.find(({ id }) => id === event.body)
    return { ...event, id: event.date + event.title, time: event.time ?? body?.time, place: event.place ?? body?.place }
  })
  const covered = new Set(events.filter(({ body, act }) => body && act?.kind === "speak").map(({ body, date }) => body + date))
  const meetings = MEETINGS.flatMap(({ dates, name, join, id, ...meeting }) =>
    dates
      .filter((date) => date >= today && !covered.has(id + date))
      .map((date) => ({
        ...meeting,
        id: id + date,
        date,
        meeting: id,
        title: `${name} meeting`,
        act: { kind: "speak", text: join },
        usual: true,
      })),
  )
  return [...events, ...meetings].sort((a, b) => a.date.localeCompare(b.date))
}

// The next regular meeting of a body, including one listed above as a named event.
export const nextMeeting = (listings, bodyId) =>
  listings.find(({ meeting, body, act }) => meeting === bodyId || (body === bodyId && act?.kind === "speak"))

export const timeText = ({ time, usual }) => (time ? (usual ? `Usually ${time.toLowerCase()}` : time) : null)
