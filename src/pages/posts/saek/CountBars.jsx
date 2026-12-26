// Horizontal bars showing a part inside a total, one row per label, with the
// counts on a shared axis.
//
// rows: [{ label, part, total }], drawn in the order given.
// Colors accept any CSS color or variable.
const CountBars = ({
  rows,
  partLabel,
  totalLabel,
  axisLabel,
  tickStep = 100,
  partColor = "#377d11",
  totalColor = "#c9ccc6",
}) => {
  const max = Math.ceil(Math.max(...rows.map((r) => r.total)) / tickStep) * tickStep;
  const ticks = Array.from({ length: max / tickStep + 1 }, (_, i) => i * tickStep);
  const pct = (value) => `${(value / max) * 100}%`;
  const summary = rows
    .map((r) => `${r.label}: ${r.part} ${partLabel.toLowerCase()}, ${r.total} ${totalLabel.toLowerCase()}`)
    .join("; ");

  return (
    <div
      className="count-bars"
      role="img"
      aria-label={`Bar chart. ${summary}.`}
      style={{ "--part": partColor, "--total": totalColor }}
    >
      <div className="count-bars-legend">
        <span><i className="count-bars-key--total" />{totalLabel}</span>
        <span><i className="count-bars-key--part" />{partLabel}</span>
      </div>
      <div className="count-bars-rows">
        <div className="count-bars-grid">
          {ticks.map((t) => <i key={t} style={{ left: pct(t) }} />)}
        </div>
        {rows.map((r) => (
          <div className="count-bars-row" key={r.label}>
            <span className="count-bars-label">{r.label}</span>
            <div className="count-bars-total" style={{ width: pct(r.total) }} />
            <div className="count-bars-part" style={{ width: pct(r.part) }} />
            <span className="count-bars-value" style={{ left: pct(r.part) }}>{r.part}</span>
            <span className="count-bars-value" style={{ left: pct(r.total) }}>{r.total}</span>
          </div>
        ))}
      </div>
      <div className="count-bars-axis">
        {ticks.map((t) => <span key={t} style={{ left: pct(t) }}>{t}</span>)}
      </div>
      <div className="count-bars-axis-label">{axisLabel}</div>
    </div>
  );
};

export default CountBars;
