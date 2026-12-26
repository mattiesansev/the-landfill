// Saves the city's answer for every chart, one JSON file per source.
// .github/workflows/save-city-data.yml runs this daily and publishes the folder to the `city-data` branch.
// Usage: node scripts/save-city-data.mjs <folder>
// Files already in the folder are kept for any chart the city doesn't answer this time.
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { SOURCES } from "../src/data/sources.js"
import { INVENTORY, fetchLive, signature } from "../src/data/saved.js"

const folder = process.argv[2]
if (!folder) throw new Error("Usage: node scripts/save-city-data.mjs <folder>")
await mkdir(folder, { recursive: true })

const TRIES = 3
const TOO_OLD = 2 * 24 * 60 * 60 * 1000

const saveView = async (source, view, previous) => {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const result = await fetchLive(source, view)
      if (!result.rows.length) throw new Error("no rows")
      return { signature: signature(source, view), ...result }
    } catch (error) {
      if (attempt < TRIES) {
        await new Promise((done) => setTimeout(done, attempt * 10000))
        continue
      }
      console.log(`FAIL  ${source.id}/${view.id}: ${error.message}${previous ? ` (keeping ${previous.savedAt})` : ""}`)
      return previous
    }
  }
}

let bytes = 0
let views = 0
const stale = []

const saveSource = async (source) => {
  const path = join(folder, `${source.id}.json`)
  const previous = await readFile(path, "utf8").then(JSON.parse).catch(() => ({}))
  const saved = {}
  for (const view of source.views) {
    const result = await saveView(source, view, previous[view.id])
    if (result) saved[view.id] = result
    if (!result || Date.now() - new Date(result.savedAt) > TOO_OLD) stale.push(`${source.id}/${view.id}`)
    views += 1
  }
  const text = JSON.stringify(saved)
  bytes += Buffer.byteLength(text)
  await writeFile(path, text)
}

// A few at a time, to go easy on the city's servers.
const queue = [...SOURCES, INVENTORY]
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) await saveSource(queue.shift())
}))

console.log(`Saved ${views - stale.length} of ${views} charts, ${(bytes / 1e6).toFixed(2)} MB`)
if (stale.length) {
  // Readers still get these straight from the city, so publish the rest and flag the run.
  console.log(`No recent copy: ${stale.join(", ")}`)
  process.exitCode = 1
}
