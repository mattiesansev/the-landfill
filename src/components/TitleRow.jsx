import React from "react"
import { Link, useSearchParams } from "react-router-dom"
import Logo from "../img/logo_transparent.png"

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
      <Link to="/" className="publication-brand" aria-label="Bay Area Data Dump home">
        <img src={Logo} alt="" className="publication-logo" />
        <span className="publication-title">Bay Area Data Dump</span>
      </Link>
      <nav className="category-nav" aria-label="Story sections">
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
