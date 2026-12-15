import React, { useEffect } from "react"
import { Link, useLocation, useSearchParams } from "react-router-dom"
import ReactGA from "react-ga4"
import rentControlCover from "/src/rent_control.jpeg"
import supervisorCover from "/src/img/RepsMap.png"
import landfillCover from "/src/header.jpg"
import aboutUsCover from "../img/group.jpg"
import treeArticleCover from "../img/cover_tree_article.png"

ReactGA.initialize("G-NR2T70PVBG")

const CATEGORIES = {
  ALL: "all",
  HISTORICAL: "historical",
  POLITICS: "politics",
  FIELD_NOTES: "field-notes",
}

const posts = [
  {
    id: "how-board-works",
    eyebrow: "City Hall",
    title: "How the Board of Supervisors Works",
    desc: "A clear guide to the people, committees, and decisions shaping San Francisco.",
    img: "/img/city_hall_cover.jpg",
    category: CATEGORIES.POLITICS,
  },
  {
    id: "urban-forestry-history",
    eyebrow: "Environment",
    title: "The History of San Francisco's Urban Forest",
    desc: "From sand dunes and sidewalks to the city’s evolving urban canopy.",
    img: treeArticleCover,
    category: CATEGORIES.HISTORICAL,
  },
  {
    id: "rent-control-analysis",
    eyebrow: "Housing",
    title: "Rent control, taxes, and community uproar in San Francisco",
    desc: "A timeline and history of rent control since the 1970s.",
    img: rentControlCover,
    category: CATEGORIES.HISTORICAL,
  },
  {
    id: "bay-area-landfills",
    eyebrow: "Regional history",
    title: "Mapping the Bay Area’s abandoned landfills",
    desc: "An analysis and visualization of abandoned and illegal landfills across the region.",
    img: landfillCover,
    category: CATEGORIES.HISTORICAL,
  },
  {
    id: "monthly-roundup",
    eyebrow: "City Hall",
    title: "Board of Supervisors Monthly Roundup",
    desc: "The most discussed and debated topics from San Francisco’s Board of Supervisors.",
    img: supervisorCover,
    imgFit: "contain",
    category: CATEGORIES.POLITICS,
  },
  {
    id: "supervisor-updates",
    eyebrow: "Weekly briefing",
    title: "What is my district supervisor up to?",
    desc: "Votes, debates, and decisions that affect your neighborhood.",
    img: supervisorCover,
    imgFit: "contain",
    category: CATEGORIES.POLITICS,
  },
  {
    id: "about",
    eyebrow: "The newsroom",
    title: "Meet the people behind the Data Dump",
    desc: "Four San Francisco residents reporting on the places and policies that interest us.",
    img: aboutUsCover,
    imgPosition: "50% 15%",
    category: CATEGORIES.ALL,
  },
]

const StoryMeta = ({ eyebrow }) => (
  <div className="story-meta">
    <span>{eyebrow}</span>
    <span>Bay Area Data Dump</span>
  </div>
)

const Home = () => {
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const activeCategory = searchParams.get("category") || CATEGORIES.ALL
  const filteredPosts = activeCategory === CATEGORIES.ALL
    ? posts
    : posts.filter((post) => post.category === activeCategory)
  const lead = filteredPosts[0]
  const rail = filteredPosts.slice(1, 4)
  const moreStories = filteredPosts.slice(4)
  const cityHallStories = posts.filter((post) =>
    ["monthly-roundup", "supervisor-updates"].includes(post.id)
  )

  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: location.pathname })
  }, [location])

  if (!lead) {
    return (
      <main className="home home-empty">
        <p className="section-kicker">Field notes</p>
        <h1>New reporting is on the way.</h1>
        <p>We’re working on stories for this section. Check back soon.</p>
        <Link className="editorial-button" to="/">Return to the dashboard</Link>
      </main>
    )
  }

  return (
    <main className="home">
      <section className="lead-section" id="latest">
        <Link className="lead-story" to={`/post/${lead.id}`}>
          <div className="lead-image">
            <img src={lead.img} alt="" />
            <span className="image-label">Data deep dive</span>
            <span className="image-credit">BADD / Staff</span>
          </div>
          <StoryMeta eyebrow={lead.eyebrow} />
          <h1>{lead.title}</h1>
          <p className="lead-dek">{lead.desc}</p>
        </Link>

        <aside className="story-rail" aria-label="Latest stories">
          <div className="rail-heading">
            <span>Latest stories</span>
            <span>Bay Area</span>
          </div>
          {rail.map((post) => (
            <Link className="rail-story" to={`/post/${post.id}`} key={post.id}>
              <div>
                <span className="rail-eyebrow">{post.eyebrow}</span>
                <h2>{post.title}</h2>
                <span className="read-time">5 min read · Data story</span>
              </div>
              <img
                src={post.img}
                alt=""
                style={{ objectFit: post.imgFit || "cover", objectPosition: post.imgPosition }}
              />
            </Link>
          ))}
        </aside>
      </section>

      <section className="city-hall-section" id="city-hall">
        <div className="section-intro">
          <p className="section-kicker">Your recurring civic briefing</p>
          <h2>City Hall, decoded.</h2>
          <p>Follow the votes, people, and policy debates shaping San Francisco each week and month.</p>
        </div>
        <div className="city-hall-grid">
          {cityHallStories.map((post, index) => (
            <Link className="city-hall-card" to={`/post/${post.id}`} key={post.id}>
              <span className="card-number">0{index + 1}</span>
              <div>
                <StoryMeta eyebrow={post.eyebrow} />
                <h3>{post.title}</h3>
                <p>{post.desc}</p>
                <span className="text-link">Read the briefing <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {moreStories.length > 0 && (
        <section className="more-section">
          <div className="section-title-row">
            <div>
              <p className="section-kicker">From the newsroom</p>
              <h2>More stories</h2>
            </div>
            <Link to="/post/about">Meet our team <span aria-hidden="true">→</span></Link>
          </div>
          <div className="more-grid">
            {moreStories.map((post) => (
              <Link className="more-card" to={`/post/${post.id}`} key={post.id}>
                <img
                  src={post.img}
                  alt=""
                  style={{ objectFit: post.imgFit || "cover", objectPosition: post.imgPosition }}
                />
                <StoryMeta eyebrow={post.eyebrow} />
                <h3>{post.title}</h3>
                <p>{post.desc}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="newsletter-section" id="newsletter">
        <div className="newsletter-message">
          <p className="section-kicker">Stay in the loop</p>
          <h2>Join the Data Dump!</h2>
          <p>Be the first to hear about new articles and updates to the blog.</p>
          <a
            className="newsletter-button"
            href="https://docs.google.com/forms/d/e/1FAIpQLSfffPb045GrsatVJLg6jUN1nOprh2NlREhJgmIUfmxBFC_T_w/viewform?usp=dialog"
            target="_blank"
            rel="noopener noreferrer"
          >
            Join the newsletter <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="newsletter-art" aria-hidden="true">
          <span className="newsletter-ring newsletter-ring-one" />
          <span className="newsletter-ring newsletter-ring-two" />
          <span className="newsletter-ring newsletter-ring-three" />
          <span className="newsletter-line" />
        </div>
      </section>
    </main>
  )
}

export default Home
