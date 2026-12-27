import { useState } from "react"
import { MEETINGS, TOPICS } from "../../../content/cityCalendar"
import Sources from "../Sources"
import { countdown, dateRange, format } from "../dates"
import AddToCalendar from "./AddToCalendar"
import { getListings, nextMeeting, timeText } from "./listings"

const FLAGS = { speak: "The public can speak", watch: "Watch only", vote: "Vote", pay: "Payment due" }
const HOW = { speak: "How to speak", watch: "How to watch", vote: "How to vote", pay: "Who pays" }

const Notice = ({ item, today }) => (
  <li>
    <div className="notice-title">
      <h2>{item.title}</h2>
      <div className={`notice-flag is-${item.act?.kind ?? "none"}`}>{FLAGS[item.act?.kind] ?? "For your information"}</div>
    </div>
    <dl>
      <dt>When</dt>
      <dd>
        <strong>{item.end ? dateRange(item) : format(item.date, { weekday: "long", month: "long", day: "numeric" })}</strong>
        {item.time ? `, ${timeText(item).toLowerCase()}` : ""} ({countdown(today, item)})
        {item.act?.kind === "speak" && !item.time && <div>Start time not listed here yet. Check the agenda.</div>}
        {item.basis && <div>Not confirmed. {item.basis}</div>}
      </dd>
      {item.place && <><dt>Where</dt><dd>{item.place}</dd></>}
      {item.detail && <><dt>What</dt><dd>{item.detail}</dd></>}
      {item.act && <><dt>{HOW[item.act.kind]}</dt><dd>{item.act.text}</dd></>}
    </dl>
    <div className="notice-foot">
      <Sources item={item} />
      <AddToCalendar item={item} />
    </div>
  </li>
)

// Modeled on Boston's public notices: one card per hearing, with when, where and whether the public can speak.
const NoticesOption = ({ today }) => {
  const [topic, setTopic] = useState("")
  const [speakOnly, setSpeakOnly] = useState(true)

  const listings = getListings(today).filter(({ topics }) => !topic || topics.includes(topic))
  const notices = listings.filter(({ usual, act }) => !usual && (!speakOnly || act?.kind === "speak"))
  const regular = MEETINGS.filter(({ topics }) => !topic || topics.includes(topic))
    .map((body) => ({ body, item: nextMeeting(listings, body.id) }))
    .filter(({ item }) => item)

  return (
    <>
      <h1>Where the public can speak</h1>
      <div className="notices">
        <div className="notices-filters">
          <label>
            Topic
            <select value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="">All topics</option>
              {TOPICS.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
            </select>
          </label>
          <label className="notices-check">
            <input type="checkbox" checked={speakOnly} onChange={(e) => setSpeakOnly(e.target.checked)} />
            Only dates where I can speak
          </label>
        </div>

        {notices.length > 0 ? (
          <ol className="notices-list">
            {notices.map((item) => <Notice key={item.id} item={item} today={today} />)}
          </ol>
        ) : (
          <div className="notices-empty">
            No special hearings on this topic right now.
            {regular.length > 0 && " You can still speak at the regular meetings below."}
          </div>
        )}

        {regular.length > 0 && (
          <section className="notices-regular">
            <h2>Regular meetings that take public comment</h2>
            <ul>
              {regular.map(({ body, item }) => (
                <li key={item.id}>
                  <h3>{body.name}</h3>
                  <div><strong>Next: {format(item.date, { weekday: "short", month: "short", day: "numeric" })}</strong></div>
                  <div>Usually {body.time.toLowerCase()}, {body.place}</div>
                  <div>{body.join}</div>
                  <AddToCalendar item={item} />
                  <Sources item={{ source: body.source, more: body.more }} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  )
}

export default NoticesOption
