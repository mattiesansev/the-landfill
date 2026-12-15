import React from "react"
import { Link, useSearchParams } from "react-router-dom"

const CATEGORIES = {
  ALL: "all",
  HISTORICAL: "historical",
  POLITICS: "politics",
  FIELD_NOTES: "field-notes",
}

const TitleRow = () => {
  const [searchParams] = useSearchParams()
  const activeCategory = searchParams.get("category") || CATEGORIES.ALL

  return (
    <header className="title_row">
      <div className="masthead">
        <div className="masthead-promo">
          <a
            className="support-link"
            href="https://docs.google.com/forms/d/e/1FAIpQLSfffPb045GrsatVJLg6jUN1nOprh2NlREhJgmIUfmxBFC_T_w/viewform?usp=dialog"
            target="_blank"
            rel="noopener noreferrer"
          >
            Join us
          </a>
          <span>Independent reporting,<br />built for the Bay.</span>
        </div>

        <Link to="/" className="brand-lockup" aria-label="Bay Area Data Dump home">
          <span className="brand-mark">BADD</span>
          <span className="brand-name">Bay Area<br /><strong>Data Dump</strong></span>
        </Link>

        <div className="masthead-actions">
          <Link className="listen-link" to="/post/supervisor-updates">City Hall live</Link>
          <Link className="icon-link" to="/?category=all" aria-label="Browse stories">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="6" />
              <path d="m16 16 4 4" />
            </svg>
          </Link>
          <Link className="icon-link" to="/post/about" aria-label="About the publication">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 7h14M5 12h14M5 17h14" />
            </svg>
          </Link>
        </div>
      </div>

      <nav className="section-nav" aria-label="Story sections">
        <Link className={activeCategory === CATEGORIES.ALL ? "active" : ""} to="/">The Dashboard</Link>
        <Link to="/post/affordable-housing-bonds">Housing</Link>
        <Link className={activeCategory === CATEGORIES.HISTORICAL ? "active" : ""} to="/?category=historical">History</Link>
        <Link className={activeCategory === CATEGORIES.POLITICS ? "active" : ""} to="/?category=politics">Politics</Link>
        <Link className={activeCategory === CATEGORIES.FIELD_NOTES ? "active" : ""} to="/?category=field-notes">Field Notes</Link>
        <Link to="/post/about">About</Link>
        <a href="#newsletter">Newsletter</a>
      </nav>
    </header>
  )
}

export default TitleRow
