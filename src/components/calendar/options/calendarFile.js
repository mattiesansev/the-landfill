import { addDays } from "../dates"

// Builds the .ics file behind the "Add to calendar" buttons. Apple, Google and Outlook calendars can all open it.
const compact = (iso) => iso.replaceAll("-", "")
const escape = (text) => text.replace(/[\;,]/g, "\\$&").replace(/\n/g, "\\n")

// The format caps lines at 75 bytes. Splitting at 60 characters leaves room for accents.
const fold = (line) => line.replace(/.{60}(?=.)/gu, "$&\r\n ")

const minutes = (time) => {
  if (time === "Noon") return 720
  const match = /^(\d+)(?::(\d+))? ([ap])\.m\.$/.exec(time ?? "")
  return match && ((match[1] % 12) + (match[3] === "p" ? 12 : 0)) * 60 + Number(match[2] ?? 0)
}

// San Francisco clock time to UTC, daylight saving included.
const toUtc = (iso, mins) => {
  const guess = new Date(new Date(`${iso}T00:00:00Z`).getTime() + mins * 60000)
  const local = new Date(`${guess.toLocaleString("sv-SE", { timeZone: "America/Los_Angeles" }).replace(" ", "T")}Z`)
  return new Date(guess.getTime() + (guess - local))
}
const stamp = (date) => `${date.toISOString().slice(0, 19).replace(/[-:]/g, "")}Z`

export const calendarFile = (item) => {
  const start = minutes(item.time)
  const timed = start != null && !item.end
  const notes = [
    item.basis && `Not confirmed. ${item.basis}`,
    item.detail,
    item.act?.text,
    timed && "The end time isn't published, so this is saved as one hour.",
    `Check before you go: ${item.source.url}`,
  ].filter(Boolean)
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Bay Area Data Dump//City calendar//EN",
    "BEGIN:VEVENT",
    `UID:${encodeURIComponent(item.id)}@bayareadatadump.com`,
    `DTSTAMP:${stamp(new Date())}`,
    ...(timed
      ? [`DTSTART:${stamp(toUtc(item.date, start))}`, "DURATION:PT1H"]
      : [`DTSTART;VALUE=DATE:${compact(item.date)}`, `DTEND;VALUE=DATE:${compact(addDays(item.end ?? item.date, 1))}`]),
    `SUMMARY:${escape(item.title + (item.basis ? " (not confirmed)" : ""))}`,
    ...(item.place ? [`LOCATION:${escape(item.place)}`] : []),
    `DESCRIPTION:${escape(notes.join("\n\n"))}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ]
    .map(fold)
    .join("\r\n")
}
