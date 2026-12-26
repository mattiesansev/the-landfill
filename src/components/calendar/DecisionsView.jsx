import { DECISIONS } from "../../content/cityCalendar"
import Sources from "./Sources"
import { countdown, dateRange } from "./dates"

const isDone = (step, today) => step.done || (step.date && (step.end ?? step.date) < today)

// Each decision as a line of steps: what's done, what's next, and where residents get a say.
const DecisionsView = ({ today }) => (
  <div className="decisions">
    <div className="decisions-intro">
      <div className="cal-dek">City decisions move through set steps. Residents can speak at the green ones.</div>
      <ul className="cal-legend">
        <li><span className="stop-key is-done" />Done</li>
        <li><span className="stop-key" />Still to come</li>
        <li><span className="stop-key is-speak" />You can speak</li>
      </ul>
    </div>

    {DECISIONS.map(({ id, question, about, advice, steps, source, more }) => {
      const nextIndex = steps.findIndex((step) => !isDone(step, today))
      return (
        <section key={id} className="decision">
          <h2>{question}</h2>
          <div className="decision-about">{about}</div>
          <ol style={{ "--stops": steps.length }}>
            {steps.map((step, i) => {
              const state = nextIndex === -1 || i < nextIndex ? "is-done" : i === nextIndex ? "is-next" : ""
              return (
                <li key={step.title} className={`${state} ${step.speak ? "is-speak" : ""}`}>
                  <span className="stop" />
                  <div className="stop-date">
                    {step.date ? dateRange(step) : step.when}
                    {step.expected && " (expected)"}
                  </div>
                  <h3>{step.title}</h3>
                  <div>{step.detail}</div>
                  {step.speak && <span className="cal-action-tag is-speak">{state === "is-done" ? "Public comment, closed" : "You can speak"}</span>}
                  {state === "is-next" && step.date && <div className="stop-next">Next step, {countdown(today, step)}</div>}
                  <Sources item={step} />
                </li>
              )
            })}
          </ol>
          <div className="decision-foot">
            <div className="decision-advice"><strong>When to speak up.</strong> {advice}</div>
            <Sources item={{ source, more }} />
          </div>
        </section>
      )
    })}
  </div>
)

export default DecisionsView
