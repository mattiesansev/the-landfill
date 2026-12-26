import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { formatValue, periodLabel } from "../../data/soda"

// In fixed order: a series keeps its color no matter what else is on the chart.
const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)"]
const AXIS = { fontSize: 12, fill: "var(--muted-strong)" }

export const seriesLabel = (s) => s.charAt(0).toUpperCase() + s.slice(1)

/** About six evenly spaced year marks, or months when the data covers under two years. */
const timeTicks = (data) => {
  const first = new Date(data[0].t)
  const last = new Date(data[data.length - 1].t)
  const months = (last.getUTCFullYear() - first.getUTCFullYear()) * 12 + last.getUTCMonth() - first.getUTCMonth()
  if (months < 24) {
    const step = Math.max(1, Math.ceil(months / 6))
    return { byMonth: true, ticks: data.filter((_, i) => i % Math.max(1, Math.round((data.length * step) / (months + 1))) === 0).map((p) => p.t) }
  }
  const step = [1, 2, 5, 10].find((n) => months / 12 / n <= 7) ?? 10
  const ticks = []
  for (let y = first.getUTCFullYear(); y <= last.getUTCFullYear(); y += 1) {
    const t = Date.UTC(y, 0, 1)
    if (y % step === 0 && t >= data[0].t) ticks.push(t)
  }
  return { ticks }
}

const ChartTooltip = ({ active, payload, view, bucket, keys }) => {
  const point = payload?.[0]?.payload
  if (!active || !point || point.gap) return null
  return (
    <div className="data-chart-tooltip">
      <strong>
        {periodLabel(point.t, bucket)}
        {point.partial && " so far"}
      </strong>
      {keys.map((k, i) => (
        <span key={k}>
          {keys.length > 1 && <i style={{ background: COLORS[i] }} />}
          {keys.length > 1 && `${seriesLabel(k)}: `}
          {formatValue(point[k], view.unit)}
          {keys.length === 1 && ` ${view.noun}`}
        </span>
      ))}
    </div>
  )
}

const TimeChart = ({ data, view, height = 260 }) => {
  const keys = view.series ?? ["value"]
  const bucket = view.rollup ?? view.bucket
  const isLine = view.mark === "line"
  const yearly = ["year", "fy", "roll"].includes(bucket)
  // A few yearly columns can each have a label.
  const { ticks, byMonth } = !isLine && yearly && data.length <= 11 ? { ticks: data.map((p) => p.t) } : timeTicks(data)
  const tick = (t) => periodLabel(t, byMonth ? "month" : bucket === "fy" ? "fy" : "year")
  const Chart = isLine ? LineChart : BarChart

  return (
    <>
      {keys.length > 1 && (
        <div className="data-chart-legend">
          {keys.map((k, i) => (
            <span key={k}><i style={{ background: COLORS[i] }} />{seriesLabel(k)}</span>
          ))}
        </div>
      )}
      <ResponsiveContainer width="100%" height={height}>
        <Chart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 0 }} barCategoryGap="18%">
          <CartesianGrid vertical={false} stroke="var(--rule)" strokeOpacity={0.6} />
          {isLine ? (
            <XAxis dataKey="t" type="number" scale="time" domain={["dataMin", "dataMax"]} ticks={ticks} tickFormatter={tick} tick={AXIS} tickLine={false} axisLine={{ stroke: "var(--muted)" }} />
          ) : (
            <XAxis dataKey="t" ticks={ticks} tickFormatter={tick} tick={AXIS} tickLine={false} axisLine={{ stroke: "var(--muted)" }} interval="preserveStartEnd" />
          )}
          <YAxis
            width={52}
            tick={AXIS}
            tickLine={false}
            axisLine={false}
            tickCount={5}
            // Start at zero so changes aren't exaggerated, except for lines of percentages, which often sit in a narrow band.
            domain={isLine && view.unit === "percent" ? ["auto", "auto"] : [0, "auto"]}
            tickFormatter={(v) => (view.unit === "minutes" ? v : formatValue(v, view.unit, { short: true }))}
          />
          <Tooltip content={<ChartTooltip view={view} bucket={bucket} keys={keys} />} cursor={isLine ? { stroke: "var(--muted)" } : { fill: "var(--lime-soft)", fillOpacity: 0.6 }} isAnimationActive={false} />
          {keys.map((k, i) =>
            isLine ? (
              <Line key={k} dataKey={k} stroke={COLORS[i]} strokeWidth={2} dot={false} activeDot={{ r: 4, stroke: "#fff", strokeWidth: 2 }} type="linear" isAnimationActive={false} />
            ) : (
              <Bar key={k} dataKey={k} stackId="all" fill={COLORS[i]} stroke="#fff" strokeWidth={keys.length > 1 ? 1 : 0} radius={i === keys.length - 1 ? [3, 3, 0, 0] : 0} isAnimationActive={false}>
                {data.map((p) => <Cell key={p.t} fillOpacity={p.partial ? 0.4 : 1} />)}
              </Bar>
            ),
          )}
        </Chart>
      </ResponsiveContainer>
    </>
  )
}

export default TimeChart
