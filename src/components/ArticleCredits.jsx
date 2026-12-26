// Work credited separately from authorship. Order here is the order shown.
const ROLES = [
  { id: "graphics", label: "graphics" },
  { id: "production", label: "web production" },
]

const joinWithAnd = (items) =>
  items.length < 3
    ? items.join(" and ")
    : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`

const capitalize = (text) => text[0].toUpperCase() + text.slice(1)

// One sentence per group of people, so someone with both roles is named once:
// "Graphics and web production by Nick Vargas."
const creditSentences = (credits) => {
  const groups = new Map()
  ROLES.forEach(({ id, label }) => {
    const names = (credits[id] ?? []).map((person) => person.name)
    if (names.length === 0) return
    const key = [...names].sort().join("|")
    if (!groups.has(key)) groups.set(key, { names, labels: [] })
    groups.get(key).labels.push(label)
  })
  return [...groups.values()].map(
    ({ names, labels }) => `${capitalize(joinWithAnd(labels))} by ${joinWithAnd(names)}.`
  )
}

const ArticleCredits = ({ credits = {} }) => {
  const sentences = creditSentences(credits)
  if (sentences.length === 0) return null
  return (
    <div className="article-credits">
      <div>{sentences.join(" ")}</div>
    </div>
  )
}

export default ArticleCredits
