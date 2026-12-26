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
 * @property {{graphics?: Array<{name: string}>, production?: Array<{name: string}>}} [credits]
 *           People who made graphics or built the page, shown in one line at the end of the
 *           article (not on the homepage). Authors don't need a credit for their own story.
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
    // Unlisted draft: reachable only by URL. public/_headers also blocks indexing,
    // so update the path there if this slug changes.
    slug: "saek-2026-draft-7q4m",
    title: "SFPD faces scrutiny over sexual assault cases, promise reforms",
    section: "politics",
    listed: false,
    authors: [authors.destiny],
    // To confirm before publishing: who made the Datawrapper table. Nick made the Sankey
    // chart, the arrests bar chart and the page.
    credits: { graphics: [authors.nick], production: [authors.nick] },
    component: lazy(() => import("../pages/posts/SaekReport")),
  },
  {
    slug: "how-board-works",
    title: "How the Board of Supervisors Works",
    desc: "Dive into how the board of supervisors functions in San Francisco",
    section: "politics",
    series: SERIES.CITY_HALL,
    authors: [authors.mattie],
    cover: "/img/city_hall_cover.jpg",
    coverCredit: "Photo: Bernard Spragg / Wikimedia Commons (CC0)",
    component: lazy(() => import("../pages/posts/HowBoardWorks")),
  },
  {
    slug: "opengov-permitting-contract",
    title: "Lurie's New Permitting System: A Costly Contract Under Scrutiny",
    desc: "A hearing examined the cost, deliverables, and oversight of the OpenGov contract behind San Francisco's permitting overhaul.",
    section: "politics",
    authors: [authors.destiny],
    cover: "/img/roundups/sf_permit_building_sf_gov.jpg",
    component: lazy(() => import("../pages/posts/SeptemberPermittingContract")),
  },
  {
    slug: "affordable-housing-go-bonds",
    title: "How San Francisco's Bond Sales Will Fund Affordable Housing",
    desc: "Three bond sources are helping fund construction, preservation, and rental support for more than 1,000 affordable homes.",
    section: "politics",
    authors: [authors.destiny],
    cover: "/img/roundups/1939_Market_Street_Affordable_Housing.png",
    component: lazy(() => import("../pages/posts/SeptemberAffordableHousing")),
  },
  {
    slug: "public-bank-ballot-measure",
    title: "S.F. Voters will vote to create a public bank this fall",
    desc: "The Board of Supervisors voted 9-2 to place a proposed San Francisco public bank on the November ballot.",
    section: "politics",
    authors: [authors.destiny, authors.mattie],
    cover: "/img/roundups/sf_public_bank_jackie_fielder_insta.jpg",
    component: lazy(() => import("../pages/posts/monthlyRoundup/JulyPublicBankBallotMeasure")),
  },
  {
    slug: "housing-first-psh-reform",
    title: "S.F. Board of Supervisors move away from Housing First policies",
    desc: "New city-funded permanent supportive housing sites will be required to be drug-free under legislation approved by the Board.",
    section: "politics",
    featured: true,
    authors: [authors.destiny, authors.mattie],
    cover: "/img/city_hall_cover.jpg",
    component: lazy(() => import("../pages/posts/monthlyRoundup/JulyHousingFirstReform")),
  },
  {
    slug: "inclusionary-housing-fee-cuts",
    title: "S.F. Board of Supervisors slash affordable housing requirements",
    desc: "The Board voted to lower inclusionary housing requirements to 5% and reduce development impact fees.",
    section: "politics",
    authors: [authors.destiny, authors.mattie],
    cover: "/img/roundups/1939_Market_Street_Affordable_Housing.png",
    component: lazy(() => import("../pages/posts/monthlyRoundup/JulyInclusionaryHousingFeeCuts")),
  },
  {
    slug: "landmark-designation-update-july",
    title: "Landmark Designation Program Update",
    desc: "District 8 approved 21 residential landmark designations, while District 11 advanced a historic designation.",
    section: "politics",
    authors: [authors.destiny, authors.mattie],
    cover: "/img/city_hall_cover.jpg",
    component: lazy(() => import("../pages/posts/monthlyRoundup/JulyLandmarkDesignationUpdate")),
  },
  {
    slug: "affordable-housing-hearing",
    title: "Hearing on inadequate progress on building affordable housing",
    desc: "A hearing examined San Francisco's affordable housing shortfall, funding needs, and options to meet state housing goals.",
    section: "politics",
    authors: [authors.destiny],
    cover: "/img/roundups/MOHCD_INCLUSIONARY_IN_LIEU_FEES.jpeg",
    component: lazy(() => import("../pages/posts/monthlyRoundup/JuneAffordableHousingHearing")),
  },
  {
    slug: "expanding-housing-trust-fund",
    title: "Expanding San Francisco's Housing Trust Fund",
    desc: "The Board is seeking voter approval to expand the Housing Trust Fund as the city faces a projected shortage of affordable housing funds.",
    section: "politics",
    authors: [authors.destiny],
    cover: "/img/roundups/1939_Market_Street_Affordable_Housing.png",
    component: lazy(() => import("../pages/posts/monthlyRoundup/JuneHousingTrustFund")),
  },
  {
    slug: "sf-pretrial-services",
    title: "San Francisco Pretrial Services",
    desc: "The Superior Court wants pretrial services transferred to Adult Probation, prompting questions about data, cost, and client support.",
    section: "politics",
    authors: [authors.destiny],
    cover: "/img/roundups/sf_pretrial_sf_chronicle.jpg",
    component: lazy(() => import("../pages/posts/monthlyRoundup/JunePretrialServices")),
  },
  {
    slug: "drug-court-investigation",
    title: "Investigation of San Francisco's Drug Court",
    desc: "A hearing explored the drug court's diversion practices, outcomes, and capacity after a San Francisco Chronicle investigation.",
    section: "politics",
    authors: [authors.destiny],
    cover: "/img/city_hall_cover.jpg",
    component: lazy(() => import("../pages/posts/monthlyRoundup/MayDrugCourtInvestigation")),
  },
  {
    slug: "commission-streamlining",
    title: "Commission Streamlining Taskforce - Boards, Commissions, and Advisory Body Eliminations",
    desc: "The Board voted to eliminate 46 commissions, boards, and advisory bodies, drawing divided reactions from the public.",
    section: "politics",
    authors: [authors.destiny],
    cover: "/img/roundups/sf_zoo_kqed.jpg",
    component: lazy(() => import("../pages/posts/monthlyRoundup/MayCommissionStreamlining")),
  },
  {
    slug: "financial-incentives-housing",
    title: "Performance of Financial Incentives for Housing",
    desc: "A Budget and Legislative Analyst report found that San Francisco's housing incentives had not overcome feasibility gaps or protected city revenue.",
    section: "politics",
    authors: [authors.destiny],
    cover: "/img/roundups/Financial_Incentives_Housing_Building_Permits_Issued.png",
    component: lazy(() => import("../pages/posts/monthlyRoundup/MayFinancialIncentivesHousing")),
  },
  {
    slug: "sf-zoo-loan",
    title: "Board of Supervisors approves loan for the SF Zoo",
    desc: "The Board approved an $8.5 million loan to the San Francisco Zoological Society, with new financial and program oversight requirements.",
    section: "politics",
    authors: [authors.destiny],
    cover: "/img/roundups/Zoo_Revenues_and_Expenses.png",
    component: lazy(() => import("../pages/posts/monthlyRoundup/MaySfZooLoan")),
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
    listed: false, // roundup stories are listed individually; this page is still linked from other articles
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
