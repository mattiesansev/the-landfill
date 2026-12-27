const LABELS = { speak: "You can speak", watch: "Watch", vote: "Vote", pay: "Pay" }

// What a resident can do about a date. Speaking gets the strongest style because it can change the outcome.
const Action = ({ act }) => (
  <div className="cal-action">
    <span className={`cal-action-tag is-${act.kind}`}>{LABELS[act.kind]}</span>
    <span>{act.text}</span>
  </div>
)

export default Action
