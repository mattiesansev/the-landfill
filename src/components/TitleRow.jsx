import React from "react"
import { Link, useSearchParams } from "react-router-dom"
import Logo from "../img/logo_transparent.png"
import { SECTIONS } from "../content/articles"

const TitleRow = () => {
  const [searchParams] = useSearchParams()
  const activeSection = searchParams.get("category")

  return (
    <header className="title_row">
      <Link to="/" className="publication-brand" aria-label="Bay Area Data Dump home">
        <img src={Logo} alt="" className="publication-logo" />
        <span className="publication-title">Bay Area Data Dump</span>
      </Link>
      <nav className="category-nav" aria-label="Story sections">
        {SECTIONS.map(({ id, label }) => (
          <Link key={id} className={activeSection === id ? "active" : ""} to={`/?category=${id}`}>
            {label}
          </Link>
        ))}
        <Link to="/post/about">About</Link>
        <Link to="/post/contact">Contact</Link>
      </nav>
    </header>
  )
}

export default TitleRow
