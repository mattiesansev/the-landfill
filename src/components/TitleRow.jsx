import React, { useEffect, useState } from "react"
import { Link, useLocation, useSearchParams } from "react-router-dom"
import Logo from "../img/logo_transparent.png"
import { SECTIONS } from "../content/articles"

const TitleRow = () => {
  const [searchParams] = useSearchParams()
  const activeSection = searchParams.get("category")
  const location = useLocation()
  // On tablet/phone the nav collapses behind a menu button (see _shell.scss).
  const [menuOpen, setMenuOpen] = useState(false)

  // Close the menu after any navigation.
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.search])

  // Close it with Escape too.
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [menuOpen])

  return (
    <header className={`title_row ${menuOpen ? "menu-open" : ""}`}>
      <Link to="/" className="publication-brand" aria-label="Bay Area Data Dump home">
        <img src={Logo} alt="" className="publication-logo" />
        <span className="publication-title">Bay Area Data Dump</span>
      </Link>
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="site-nav"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="menu-toggle-bar" />
        <span className="menu-toggle-bar" />
        <span className="menu-toggle-bar" />
      </button>
      <nav id="site-nav" className="category-nav" aria-label="Story sections">
        {SECTIONS.map(({ id, label }) => (
          <Link key={id} className={activeSection === id ? "active" : ""} to={`/?category=${id}`}>
            {label}
          </Link>
        ))}
        <Link className={location.pathname === "/calendar" ? "active" : ""} to="/calendar">
          Calendar
        </Link>
        <Link to="/post/about">About</Link>
        <Link to="/post/contact">Contact</Link>
      </nav>
    </header>
  )
}

export default TitleRow
