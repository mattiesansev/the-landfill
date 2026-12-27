import { useEffect } from "react"

// A bar for comparing design options while we pick one. Remove it once a direction is chosen.
const OptionSwitcher = ({ options, current, onChange }) => {
  const index = options.findIndex(({ id }) => id === current)
  const go = (step) => onChange(options[(index + step + options.length) % options.length].id)

  // Left and right arrow keys work too, unless the reader is using a form field.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.target.closest?.("input, select, textarea")) return
      if (e.key === "ArrowLeft") go(-1)
      if (e.key === "ArrowRight") go(1)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  })

  return (
    <aside className="opt-switcher" aria-label="Compare design options">
      <button type="button" onClick={() => go(-1)} aria-label="Previous option">←</button>
      <div className="opt-switcher-name" aria-live="polite">
        <strong>{options[index].name}</strong>
        <span>{options[index].note}</span>
      </div>
      <div className="opt-switcher-steps">
        {options.map(({ id, name }, i) => (
          <button key={id} type="button" aria-label={name} aria-current={id === current ? "true" : undefined} onClick={() => onChange(id)}>
            {i + 1}
          </button>
        ))}
      </div>
      <button type="button" onClick={() => go(1)} aria-label="Next option">→</button>
    </aside>
  )
}

export default OptionSwitcher
