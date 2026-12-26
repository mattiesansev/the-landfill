import { formatValue } from "../../data/soda"

const TOP = 8

const RankChart = ({ data, view, onShowAll }) => {
  const rows = data.slice(0, TOP)
  const max = Math.max(...rows.map((r) => r.value))
  const rest = data.length - rows.length
  return (
    <div className="rank-chart">
      {rows.map((r) => (
        <div className="rank-chart-row" key={r.label}>
          <span className="rank-chart-label" title={r.label}>{r.label}</span>
          <span className="rank-chart-track">
            <i style={{ width: `${(r.value / max) * 100}%` }} />
            <b>{formatValue(r.value, view.unit)}</b>
          </span>
        </div>
      ))}
      {rest > 0 && <button type="button" className="rank-chart-more" onClick={onShowAll}>Show all {data.length.toLocaleString("en-US")}</button>}
    </div>
  )
}

export default RankChart
