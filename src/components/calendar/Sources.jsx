import { Fragment } from "react"

// Links to where an item's facts come from: its `source`, any `more`, and the page behind its "how to take part" text.
const Sources = ({ item }) => {
  const links = [item.source, ...(item.more ?? []), item.act?.source].filter(Boolean)
  const unique = links.filter((link, i) => links.findIndex(({ url }) => url === link.url) === i)
  if (unique.length === 0) return null
  return (
    <div className="cal-sources">
      {unique.length === 1 ? "Source: " : "Sources: "}
      {unique.map(({ url, label }, i) => (
        <Fragment key={url}>
          {i > 0 && "; "}
          <a href={url} target="_blank" rel="noreferrer">{label}</a>
        </Fragment>
      ))}
    </div>
  )
}

export default Sources
