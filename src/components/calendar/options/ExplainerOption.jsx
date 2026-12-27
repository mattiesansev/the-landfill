import { useState } from "react"
import { Link } from "react-router-dom"
import { DECISIONS, NEXT_ELECTIONS, TOPICS } from "../../../content/cityCalendar"
import Sources from "../Sources"
import { countdown, dateRange, format } from "../dates"
import AddToCalendar from "./AddToCalendar"
import { getListings, nextMeeting, timeText } from "./listings"

const law = DECISIONS.find(({ id }) => id === "law")

// The same steps for any city law, without this one's dates and vote counts.
const LAW_STEPS = [
  { title: "Committee hearing", detail: "A few supervisors review it. This is your chance to speak.", speak: true },
  { title: "First Board vote", detail: "The full Board votes. No more public comment on it." },
  { title: "Second Board vote", detail: "The Board has to pass it again at a later meeting." },
  { title: "Mayor decides", detail: "The mayor has 10 days to sign it, veto it or let it pass." },
  { title: "Takes effect", detail: "About 30 days later." },
]

// Modeled on Chicago Councilmatic: start from what you care about, learn who decides it, then see the dates.
const ExplainerOption = ({ today }) => {
  const [topicId, setTopicId] = useState("schools")
  const topic = TOPICS.find(({ id }) => id === topicId)
  const listings = getListings(today)
  const boardMeeting = nextMeeting(listings, "board")

  // Named events come first, then regular meetings fill the gaps, all in date order.
  const elections = topicId === "elections" ? NEXT_ELECTIONS.filter(({ date }) => date >= today).map((e) => ({ ...e, id: e.date })) : []
  const onTopic = [...listings.filter(({ topics }) => topics.includes(topicId)), ...elections]
  const dates = [...onTopic.filter(({ usual }) => !usual), ...onTopic.filter(({ usual }) => usual)]
    .slice(0, 4)
    .sort((a, b) => a.date.localeCompare(b.date))
  const regular = onTopic.find(({ usual }) => usual)
  if (regular && !dates.includes(regular)) {
    dates.pop()
    dates.push(regular)
    dates.sort((a, b) => a.date.localeCompare(b.date))
  }

  return (
    <>
      <h1>City Hall, explained</h1>
      <section className="explain">
        <h2 id="explain-pick">What do you care about?</h2>
        <div className="explain-topics" role="group" aria-labelledby="explain-pick">
          {TOPICS.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={id === topicId} onClick={() => setTopicId(id)}>
              {label}
            </button>
          ))}
        </div>

        <div className="explain-panel" aria-live="polite">
          <div>
            <h3>Who decides</h3>
            <div className="explain-who">{topic.who}</div>
            <div className="explain-what">{topic.what}</div>
            <h3>How to be heard</h3>
            <div>{topic.say}</div>
            <Sources item={topic} />
          </div>
          <div>
            <h3>What’s coming up</h3>
            <ol>
              {dates.map((item) => (
                <li key={item.id}>
                  <time dateTime={item.date}>
                    {dateRange(item)}
                    {item.date.slice(0, 4) > String(Number(today.slice(0, 4)) + 1) && `, ${item.date.slice(0, 4)}`}
                  </time>
                  <div>
                    <strong>{item.title}</strong>
                    {item.act?.kind === "speak" && <span className="cal-action-tag is-speak">You can speak</span>}
                    {item.detail && <div>{item.detail}</div>}
                    {item.usual && <div>{timeText(item)}, {item.place}</div>}
                    {item.basis && <div className="next-basis">Not confirmed. {item.basis}</div>}
                    <Sources item={item} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {boardMeeting && (
        <section className="explain-next">
          <div>
            <h2>Next Board of Supervisors meeting</h2>
            <div className="explain-next-date">{format(boardMeeting.date, { weekday: "long", month: "long", day: "numeric" })}</div>
            <div>{[timeText(boardMeeting), boardMeeting.place, countdown(today, boardMeeting)].filter(Boolean).join(", ")}</div>
          </div>
          <div>
            {boardMeeting.detail && <div>{boardMeeting.detail}</div>}
            {boardMeeting.basis && <div className="next-basis">Not confirmed. {boardMeeting.basis}</div>}
            <div className="explain-next-say">{boardMeeting.act.text}</div>
            <AddToCalendar item={boardMeeting} />
            <Sources item={boardMeeting} />
          </div>
        </section>
      )}

      <section className="explain-law">
        <h2>How a city law gets made</h2>
        <ol>
          {LAW_STEPS.map(({ title, detail, speak }) => (
            <li key={title} className={speak ? "is-speak" : ""}>
              <h3>{title}</h3>
              <div>{detail}</div>
            </li>
          ))}
        </ol>
        <div className="explain-more">
          <Link to="/post/how-board-works">Read how the Board of Supervisors works</Link>
          <Sources item={{ source: law.steps[2].more[0], more: law.more }} />
        </div>
      </section>
    </>
  )
}

export default ExplainerOption
