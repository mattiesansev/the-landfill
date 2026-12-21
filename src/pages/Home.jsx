import React, { useEffect } from "react"
import { Link, useLocation, useSearchParams } from "react-router-dom"
import ReactGA from "react-ga4"
import Logo from "../img/logo_transparent.png"
import {
  SERIES,
  getEyebrow,
  getSectionLabel,
  listedArticles,
} from "../content/articles"

ReactGA.initialize("G-NR2T70PVBG")

const NEWSLETTER_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfffPb045GrsatVJLg6jUN1nOprh2NlREhJgmIUfmxBFC_T_w/viewform?usp=dialog"

const RAIL_SIZE = 3

const postPath = (article) => `/post/${article.slug}`

const authorNames = (article) => article.authors.map((a) => a.name).join(", ")

const StoryMeta = ({ article }) => (
  <div className="story-meta">
    <span>{getEyebrow(article)}</span>
    {article.authors.length > 0 && <span>{authorNames(article)}</span>}
  </div>
)

const CoverImage = ({ article, className }) => (
  <img
    className={className}
    src={article.cover}
    alt=""
    style={{
      objectFit: article.coverFit || "cover",
      objectPosition: article.coverPosition,
    }}
  />
)

/**
 * Splits the article list into homepage slots.
 * - lead: the article marked `featured`, or the first one if none is featured here
 * - rail: the next few articles
 * - more: everything else
 * On the main homepage, recurring series (City Hall) get their own block, so they
 * are left out of the main stream to avoid showing them twice.
 */
const layoutArticles = (sectionId) => {
  const isHomePage = !sectionId
  const stream = isHomePage
    ? listedArticles.filter((a) => a.series !== SERIES.CITY_HALL || a.featured)
    : listedArticles.filter((a) => a.section === sectionId)

  const lead = stream.find((a) => a.featured) ?? stream[0]
  const rest = stream.filter((a) => a !== lead)

  return {
    isHomePage,
    lead,
    rail: rest.slice(0, RAIL_SIZE),
    more: rest.slice(RAIL_SIZE),
    cityHall: isHomePage
      ? listedArticles.filter((a) => a.series === SERIES.CITY_HALL && !a.featured)
      : [],
  }
}

const Home = () => {
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const sectionId = searchParams.get("category")
  const { isHomePage, lead, rail, more, cityHall } = layoutArticles(sectionId)

  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: location.pathname })
  }, [location])

  if (!lead) {
    return (
      <main className="home home-empty">
        <p className="section-kicker">{getSectionLabel(sectionId) ?? "Stories"}</p>
        <h1>New reporting is on the way.</h1>
        <p>We’re working on stories for this section. Check back soon.</p>
        <Link className="editorial-button" to="/">Back to all stories</Link>
      </main>
    )
  }

  return (
    <main className="home">
      <section className="lead-section" id="latest">
        <Link className="lead-story" to={postPath(lead)}>
          <div className="lead-image">
            <CoverImage article={lead} />
          </div>
          {lead.coverCredit && <p className="image-credit">{lead.coverCredit}</p>}
          <StoryMeta article={lead} />
          <h1>{lead.title}</h1>
          <p className="lead-dek">{lead.desc}</p>
        </Link>

        {rail.length > 0 && (
          <aside className="story-rail" aria-label="Latest stories">
            <div className="rail-heading">
              <span>Latest stories</span>
            </div>
            {rail.map((article) => (
              <Link className="rail-story" to={postPath(article)} key={article.slug}>
                <div>
                  <span className="rail-eyebrow">{getEyebrow(article)}</span>
                  <h2>{article.title}</h2>
                  {article.authors.length > 0 && (
                    <span className="rail-byline">{authorNames(article)}</span>
                  )}
                </div>
                <CoverImage article={article} />
              </Link>
            ))}
          </aside>
        )}
      </section>

      {cityHall.length > 0 && (
        <section className="city-hall-section" id="city-hall">
          <div className="section-intro">
            <p className="section-kicker">Your recurring civic briefing</p>
            <h2>City Hall, decoded.</h2>
            <p>Follow the votes, people, and policy debates shaping San Francisco each week and month.</p>
          </div>
          <div className="city-hall-grid">
            {cityHall.map((article, index) => (
              <Link className="city-hall-card" to={postPath(article)} key={article.slug}>
                <span className="card-number">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <StoryMeta article={article} />
                  <h3>{article.title}</h3>
                  <p>{article.desc}</p>
                  <span className="text-link">Read the briefing <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {more.length > 0 && (
        <section className="more-section">
          <div className="section-title-row">
            <h2>More stories</h2>
            <Link to="/post/about">Meet our team <span aria-hidden="true">→</span></Link>
          </div>
          <div className="more-grid">
            {more.map((article) => (
              <Link className="more-card" to={postPath(article)} key={article.slug}>
                <CoverImage article={article} />
                <StoryMeta article={article} />
                <h3>{article.title}</h3>
                <p>{article.desc}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {isHomePage && (
        <section className="newsletter-section" id="newsletter">
          <div className="newsletter-message">
            <h2>Join the Data Dump!</h2>
            <p>Be the first to hear about new articles and updates to the blog.</p>
            <a className="newsletter-button" href={NEWSLETTER_URL} target="_blank" rel="noopener noreferrer">
              Join the newsletter <span aria-hidden="true">→</span>
            </a>
          </div>
          <img className="newsletter-logo" src={Logo} alt="" />
        </section>
      )}
    </main>
  )
}

export default Home
