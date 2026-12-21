// The single list of everything on the site.
//
// To add an article:
//   1. Create the page component in src/pages/posts/.
//   2. Add an entry below. Routes, the homepage, and section pages are all
//      generated from this list, so there is nothing else to wire up.
//
// Order matters: the homepage shows articles in the order listed here
// (put newer stories near the top). Set `featured: true` on the one article
// that should lead the homepage.
//
// Only use real information here (titles, authors, images that already exist
// on the site). Leave optional fields out rather than guessing.
import { lazy } from "react"
import { authors } from "../authors/authors"

import rentControlCover from "/src/rent_control.jpeg"
import supervisorCover from "/src/img/RepsMap.png"
import landfillCover from "/src/header.jpg"
import aboutUsCover from "../img/group.jpg"
import treeArticleCover from "../img/cover_tree_article.png"

export const SECTIONS = [
  { id: "historical", label: "Historical Deep Dives" },
  { id: "politics", label: "Local Politics" },
  { id: "field-notes", label: "Field Notes" },
]

// Recurring series get their own block on the homepage.
export const SERIES = {
  CITY_HALL: "city-hall",
}

/**
 * @typedef {Object} Article
 * @property {string} slug         URL segment: the page lives at /post/{slug}
 * @property {string} title
 * @property {string} [desc]       One or two sentence summary for cards (required if listed)
 * @property {string|null} section One of SECTIONS ids, or null (only shown on the main homepage)
 * @property {string} [eyebrow]    Small label above the title; defaults to the section label
 * @property {string} [series]     One of SERIES values
 * @property {boolean} [featured]  Leads the homepage (and its section page)
 * @property {boolean} [listed]    false = has a route but doesn't appear on the homepage
 * @property {Array<{name: string}>} authors
 * @property {string} [cover]      Image URL or import (required if listed)
 * @property {string} [coverCredit] Photo credit, only if the article already credits the image
 * @property {"cover"|"contain"} [coverFit]
 * @property {string} [coverPosition] CSS object-position
 * @property {React.LazyExoticComponent} component
 * @property {Array<{path: string, component?: React.LazyExoticComponent}>} [childRoutes]
 *           Extra routes under /post/{slug}/, e.g. { path: ":date", component: ... }.
 *           Omit component to reuse the article's own component.
 */

/** @type {Article[]} */
export const articles = [
  {
    slug: "how-board-works",
    title: "How the Board of Supervisors Works",
    desc: "Dive into how the board of supervisors functions in San Francisco",
    section: "politics",
    featured: true,
    authors: [authors.mattie],
    cover: "/img/city_hall_cover.jpg",
    coverCredit: "Photo: Bernard Spragg / Wikimedia Commons (CC0)",
    component: lazy(() => import("../pages/posts/HowBoardWorks")),
  },
  {
    slug: "urban-forestry-history",
    title: "The History of San Francisco's Urban Forest",
    desc: "San Francisco’s urban forest has taken many different shapes over the past century. From sand dunes and sidewalks to a budding urban forest, this article follows the story of the City’s urban forest and its past, present, and future.",
    section: "historical",
    authors: [authors.destiny],
    cover: treeArticleCover,
    component: lazy(() => import("../pages/posts/UrbanForestryHistory")),
  },
  {
    slug: "rent-control-analysis",
    title: "Rent control, taxes, and community uproar in San Francisco",
    desc: "A timeline and history of rent control since the 1970s.",
    section: "historical",
    authors: [authors.mattie, authors.destiny, authors.nick, authors.maggie],
    cover: rentControlCover,
    component: lazy(() => import("../pages/posts/RentControl")),
  },
  {
    slug: "bay-area-landfills",
    title:
      "An analysis and visualization of abandoned and illegal landfills across the Bay Area",
    desc: "We researched and visualized all of the abandoned landfills across the bay area.",
    section: "historical",
    authors: [authors.mattie, authors.destiny, authors.nick, authors.maggie],
    cover: landfillCover,
    component: lazy(() => import("../pages/posts/LandfillMap")),
  },
  {
    slug: "monthly-roundup",
    title: "Board of Supervisors Monthly Roundup",
    desc: "A monthly digest of the most discussed and debated topics from the SF Board of Supervisors.",
    section: "politics",
    series: SERIES.CITY_HALL,
    authors: [authors.mattie],
    cover: supervisorCover,
    coverFit: "contain",
    component: lazy(() => import("../pages/posts/MonthlyRoundup")),
    childRoutes: [
      { path: ":month" }, // same page component, reads the :month param
    ],
  },
  {
    slug: "supervisor-updates",
    title: "What is my district supervisor up to?",
    desc: "Weekly recaps of SF Board of Supervisors meetings - votes, debates, and decisions that affect your neighborhood.",
    section: "politics",
    series: SERIES.CITY_HALL,
    authors: [authors.mattie],
    cover: supervisorCover,
    coverFit: "contain",
    component: lazy(() => import("../pages/posts/SupervisorUpdates")),
    childRoutes: [
      { path: ":date", component: lazy(() => import("../pages/posts/WeeklyReport")) },
    ],
  },
  {
    slug: "affordable-housing-bonds",
    title: "Where SF's Affordable Housing Bond Money Is Going",
    section: "politics",
    listed: false, // linked from the September 2026 roundup, not a standalone homepage story
    authors: [],
    component: lazy(() => import("../pages/posts/AffordableHousingBonds")),
  },
  {
    slug: "about",
    title: "Learn more about our team!",
    desc: "Curious to learn about the people who put this site together?",
    section: null,
    eyebrow: "About",
    authors: [],
    cover: aboutUsCover,
    coverPosition: "50% 15%",
    component: lazy(() => import("../pages/AboutUs")),
  },
]

export const getSectionLabel = (sectionId) =>
  SECTIONS.find((s) => s.id === sectionId)?.label

export const getEyebrow = (article) =>
  article.eyebrow ?? getSectionLabel(article.section) ?? ""

export const listedArticles = articles.filter((a) => a.listed !== false)
