import { useEffect, useId, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { getSource } from "../../data/sources"
import { fetchView } from "../../data/saved"
import { datasetUrl, formatValue, periodLabel, rankPeriod, shapeRank, shapeTime, takeaway } from "../../data/soda"
import { articles } from "../../content/articles"
import TimeChart, { seriesLabel } from "./TimeChart"
import RankChart from "./RankChart"

/** True once the element has come near the screen, so a page of charts loads as you scroll. */
const useNearScreen = (ref) => {
  const [near, setNear] = useState(false)
  useEffect(() => {
    if (near) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "300px" })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [near, ref])
  return near
}

const useChartData = (source, view, enabled) => {
  const [state, setState] = useState({ status: "loading" })
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (!enabled) return
    let current = true
    setState({ status: "loading" })
    fetchView(source, view)
      .then(({ rows, updated, savedAt }) => {
        if (!current) return
        if (view.kind === "stat") return setState({ status: "ready", view, updated, data: rows })
        // Judge what counts as unfinished by when the data was saved, not when it is read.
        const asOf = new Date(savedAt)
        const data = view.kind === "rank" ? shapeRank(rows, view) : shapeTime(rows, view, asOf)
        const period = view.kind === "rank" ? rankPeriod(rows, view, asOf) : null
        setState({ status: data.length ? "ready" : "empty", view, updated, data, period })
      })
      .catch(() => current && setState({ status: "error" }))
    return () => {
      current = false
    }
  }, [source, view, enabled, attempt])
  // Right after switching views the old data is still here; don't draw it as the new chart.
  const settled = state.status !== "ready" || state.view === view ? state : { status: "loading" }
  return [settled, () => setAttempt((n) => n + 1)]
}

/** Big datasets can take the city's server a while; say so rather than look stuck. */
const Loading = () => {
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 5000)
    return () => clearTimeout(timer)
  }, [])
  return <div className="data-chart-message">{slow ? "Still loading. The largest datasets can take a minute or two." : "Loading…"}</div>
}

const DataTable = ({ data, view }) => {
  const isRank = view.kind === "rank"
  const keys = isRank ? ["value"] : view.series ?? ["value"]
  const bucket = view.rollup ?? view.bucket
  const rows = isRank ? data : [...data].reverse()
  return (
    <div className="data-chart-table" tabIndex={0}>
      <table>
        <thead>
          <tr>
            <th scope="col">{isRank ? view.label.replace(/^By /, "").replace(/^./, (c) => c.toUpperCase()) : "Period"}</th>
            {keys.map((k) => <th scope="col" key={k}>{k === "value" ? seriesLabel(view.noun) : seriesLabel(k)}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={isRank ? r.label : r.t}>
              <th scope="row">{isRank ? r.label : `${periodLabel(r.t, bucket)}${r.partial ? " so far" : ""}`}</th>
              {keys.map((k) => <td key={k}>{r.gap ? "No data" : formatValue(r[k], view.unit, { exact: true })}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {isRank && rows.length >= view.limit && (
        <div className="data-chart-cut">Lists the top {rows.length.toLocaleString("en-US")}. The rest are in the city's records.</div>
      )}
    </div>
  )
}

const formatDate = (s) =>
  new Date(s).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "America/Los_Angeles" })

/**
 * A chart of one city dataset, for the Data Library or inside an article:
 *   <DataChart source="evictions" />                             both views, with a switcher
 *   <DataChart source="evictions" view="reasons" switcher={false} />   just one
 * `source` and `view` are ids from src/data/sources.js.
 */
const DataChart = ({ source: sourceId, view: viewId, switcher = true, title, stories = false }) => {
  const source = getSource(sourceId)
  const [selected, setSelected] = useState(viewId ?? source?.views[0].id)
  const [showTable, setShowTable] = useState(false)
  const ref = useRef(null)
  const headingId = useId()
  const near = useNearScreen(ref)
  const view = source?.views.find((v) => v.id === selected) ?? source?.views[0]
  const [{ status, data, updated, period }, retry] = useChartData(source, view, near && Boolean(source))
  const ready = status === "ready"
  const related = stories ? (source?.stories ?? []).map((slug) => articles.find((a) => a.slug === slug)).filter(Boolean) : []

  if (!source) throw new Error(`No data source called "${sourceId}" in src/data/sources.js`)

  return (
    <figure className="data-chart" ref={ref} aria-labelledby={headingId}>
      <div className="data-chart-head">
        <h3 id={headingId}>{title ?? source.name}</h3>
        {switcher && source.views.length > 1 && (
          <div className="data-chart-views" role="group" aria-label={`Views of ${source.name}`}>
            {source.views.map((v) => (
              <button key={v.id} type="button" aria-pressed={v === view} onClick={() => setSelected(v.id)}>{v.label}</button>
            ))}
          </div>
        )}
      </div>

      <div className="data-chart-body" aria-busy={status === "loading"}>
        {status === "loading" && <Loading />}
        {status === "empty" && <div className="data-chart-message">The city has no data for this view right now.</div>}
        {status === "error" && (
          <div className="data-chart-message" role="alert">
            <div>Couldn't load this from data.sf.gov.</div>
            <button type="button" onClick={retry}>Try again</button>
          </div>
        )}
        {ready && view.kind === "stat" && (
          <div className="data-chart-stat"><strong>{formatValue(Number(data[0].y))}</strong> {view.noun}</div>
        )}
        {ready && view.kind !== "stat" && (
          <>
            <div className="data-chart-takeaway">{takeaway(data, view)}</div>
            {period && <div className="data-chart-period">{period}</div>}
            {showTable ? <DataTable data={data} view={view} /> : view.kind === "rank" ? <RankChart data={data} view={view} onShowAll={() => setShowTable(true)} /> : <TimeChart data={data} view={view} />}
          </>
        )}
      </div>

      <figcaption>
        {source.note && <div>{source.note}</div>}
        <div className="data-chart-source">
          <span>{source.agency}</span>
          <span>{updated ? `Updated ${formatDate(updated)}` : `Refreshes: ${source.updates.toLowerCase()}`}</span>
          {ready && view.kind !== "stat" && (
            <button type="button" aria-pressed={showTable} onClick={() => setShowTable((on) => !on)}>{showTable ? "Show chart" : "Show table"}</button>
          )}
          <a href={datasetUrl(view.dataset ?? source.dataset)} target="_blank" rel="noopener noreferrer">All city records</a>
          {source.cityChart && <a href={source.cityChart} target="_blank" rel="noopener noreferrer">City's version</a>}
        </div>
        {related.length > 0 && (
          <div className="data-chart-stories">
            Our reporting:{" "}
            {related.map((a, i) => <span key={a.slug}>{i > 0 && "; "}<Link to={`/post/${a.slug}`}>{a.title}</Link></span>)}
          </div>
        )}
      </figcaption>
    </figure>
  )
}

export default DataChart
