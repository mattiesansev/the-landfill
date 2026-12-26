// Runs every chart in src/data/sources.js against the live city data.
// Usage: npm run check:data            (all sources)
//        npm run check:data evictions  (one or more by id)
import { SOURCES } from "../src/data/sources.js"
import { fetchRows, shapeRank, shapeTime, takeaway, periodLabel } from "../src/data/soda.js"

const only = process.argv.slice(2)
const jobs = SOURCES.filter((s) => !only.length || only.includes(s.id)).flatMap((source) =>
  source.views.map((view) => ({ source, view })),
)
let failed = 0

const check = async ({ source, view }) => {
  const name = `${source.id}/${view.id}`
  const started = Date.now()
  try {
    const { rows } = await fetchRows(view.dataset ?? source.dataset, view.query())
    const secs = ((Date.now() - started) / 1000).toFixed(1)
    if (view.kind === "stat") {
      if (!Number(rows[0]?.y)) throw new Error("no value")
      return console.log(`ok    ${name} (${secs}s) ${rows[0].y} ${view.noun}`)
    }
    const data = view.kind === "rank" ? shapeRank(rows, view) : shapeTime(rows, view)
    if (data.length < 2) throw new Error(`only ${data.length} usable rows out of ${rows.length}`)
    const span = view.kind === "time" ? `${periodLabel(data[0].t, view.bucket)} to ${periodLabel(data.at(-1).t, view.bucket)}` : `${data.length} groups`
    console.log(`ok    ${name} (${secs}s) ${span}\n        ${takeaway(data, view)}`)
  } catch (error) {
    failed += 1
    console.log(`FAIL  ${name}: ${error.message}`)
  }
}

// A few at a time, to go easy on the city's servers.
const workers = Array.from({ length: 5 }, async () => {
  while (jobs.length) await check(jobs.shift())
})
await Promise.all(workers)
console.log(failed ? `\n${failed} failed` : "\nAll charts have data")
process.exit(failed ? 1 : 0)
