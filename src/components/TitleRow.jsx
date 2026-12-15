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
        <Link className={activeCategory === CATEGORIES.HISTORICAL ? "active" : ""} to="/?category=historical">Historical Deep Dives</Link>
        <Link className={activeCategory === CATEGORIES.POLITICS ? "active" : ""} to="/?category=politics">Local Politics</Link>
        <Link className={activeCategory === CATEGORIES.FIELD_NOTES ? "active" : ""} to="/?category=field-notes">Field Notes</Link>
        <Link to="/post/about">About</Link>
        <Link to="/post/contact">Contact</Link>
      </nav>
    </header>
  )
}

export default TitleRow
