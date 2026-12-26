// Every public dataset the site can chart, in one list.
//
// The Data Library page (/data) is generated from this file, and any article can
// show one of these charts with <DataChart source="evictions" view="reasons" />.
// Charts read San Francisco's open data API (data.sf.gov) in the reader's browser,
// so they refresh on their own whenever the city updates the dataset.
//
// To add a source: add an entry to SOURCES, then run `npm run check:data` to test it.
//
// Source:
//   id        used in <DataChart source="..."> and in links (/data#evictions)
//   category  one of CATEGORIES
//   name      what the data is, in plain words
//   dataset   the 4x4 id at the end of the data.sf.gov address
//   agency    who publishes it
//   updates   how often the city says it refreshes
//   note      optional: what a reader must know to read the numbers correctly
//   stories   optional: slugs of related articles from src/content/articles.js
//   views     1 or 2 charts; the first is the one shown by default
//
// View: build these with the helpers below (overTime, ranking, scorecard, total).

export const CATEGORIES = [
  { id: "police", label: "Police & courts", dek: "Crime reports, police stops, prosecutions and jail." },
  { id: "health", label: "Health & homelessness", dek: "Overdoses, shelter, housing placements and public health." },
  { id: "housing", label: "Housing & development", dek: "Evictions, permits, new homes and property." },
  { id: "money", label: "Money & politics", dek: "The city budget, contracts, campaign cash and the local economy." },
  { id: "streets", label: "Streets & services", dek: "Transit, traffic safety, 311 requests and parks." },
]

/* ---------- Helpers ---------- */

const TRUNC = { week: "date_trunc_ymd", month: "date_trunc_ym", quarter: "date_trunc_ym", year: "date_trunc_y" }

const and = (...parts) => parts.filter(Boolean).join(" AND ") || undefined

/** YYYY-MM-DD, one year before today. */
export const yearAgo = () => {
  const d = new Date()
  d.setFullYear(d.getFullYear() - 1)
  return d.toISOString().slice(0, 10)
}

// The city's fiscal year ends June 30 and is named for the year it ends in.
const today = new Date()
const THIS_FY = today.getFullYear() + (today.getMonth() >= 6 ? 1 : 0)
const LAST_FY = THIS_FY - 1 // the most recent one that has ended

/**
 * A chart over time.
 *   date    date column
 *   value   what to add up in each period; defaults to counting rows
 *   by      column that splits the total into series; `series` names them in order
 *   bucket  "week" | "month" | "quarter" | "year"
 *   mark    "line" | "columns" (stacked when there is more than one series)
 *   missing column that is blank when the city has no number for a period, so the chart shows a gap
 *   compare false when the city changed how it counts, so before-and-after comparisons would mislead
 *   complete true for one-time counts, so the current year isn't marked "so far"
 *   measure "sum" for things that add up (cases), "level" for things that don't (a rate, a population)
 */
const overTime = ({ label, date, value = "count(*)", by, series, bucket = "month", mark = "line", measure = "sum", since, where, dataset, unit, noun, xExpr, missing, complete, compare = true }) => ({
  id: "trend",
  kind: "time",
  label: label ?? "Over time",
  dataset, series, bucket, mark, measure, unit, noun, complete, compare,
  // Datasets the city has already grouped by period only carry its first day.
  grouped: xExpr === date,
  query: () => ({
    $select: [`${xExpr ?? `${TRUNC[bucket]}(${date})`} AS x`, by && `${by} AS s`, `${value} AS y`, `max(${date}) AS last`, missing && `sum(case(${missing} IS NULL, 1, true, 0)) AS missing`].filter(Boolean).join(", "),
    $where: and(`${date} IS NOT NULL`, since && `${date} >= '${since}'`, where),
    $group: by ? "x, s" : "x",
    $order: "x",
    $limit: 5000,
  }),
})

/**
 * The biggest groups, as horizontal bars.
 *   by       column to group on
 *   date     with `date`, only counts the past 12 months (or everything after `since`)
 *   latest   column holding a fiscal or roll year; only the newest year in the data is charted
 *   aliases  merges labels the city spells more than one way: { "Old name": "Name" }
 *   share    false when the values can't be added up (averages, medians)
 */
const ranking = ({ id = "ranking", label, by, value = "count(*)", date, since, where, dataset, unit, noun, aliases, share = true, order = "DESC", period, limit = 1000, clean, latest, topWord }) => ({
  id,
  kind: "rank",
  label,
  dataset, unit, noun, aliases, share, period, clean, order, topWord, latest: Boolean(latest),
  since: date ? () => since ?? yearAgo() : undefined,
  query: () => ({
    $select: `${by} AS s, ${value} AS y${latest ? `, ${latest} AS p` : ""}`,
    $where: and(`${by} IS NOT NULL`, date && `${date} >= '${since ?? yearAgo()}'`, latest && `${latest} >= '${LAST_FY - 2}'`, where),
    $group: latest ? "s, p" : "s",
    $order: latest ? `p DESC, y ${order}` : `y ${order}`,
    $limit: limit,
  }),
})

/** Bars built from true/false columns, such as the reasons listed on an eviction notice. */
const flags = ({ id, label, columns, date, noun }) => ({
  id,
  kind: "rank",
  label,
  noun,
  // One notice can list several reasons, so shares wouldn't add up to 100%.
  share: false,
  columns,
  since: yearAgo,
  query: () => ({
    $select: Object.keys(columns).map((c) => `sum(case(${c}, 1, true, 0)) AS ${c}`).join(", "),
    $where: `${date} >= '${yearAgo()}'`,
  }),
})

/** One current number. */
const total = ({ label, noun, value = "count(*)", dataset }) => ({
  id: "now",
  kind: "stat",
  label,
  noun,
  dataset,
  query: () => ({ $select: `${value} AS y, max(data_as_of) AS last` }),
})

// The Controller's scorecards: monthly results that departments report on themselves.
// They hold the numbers behind many of the city's embedded dashboards.
const SCORECARDS = "kc49-udxn"
const scorecard = ({ code, unit, noun, measure = "level", bucket = "month", since, value = "avg(actual)", by, series, mark = "line", where, complete, compare }) => {
  const monthly = {
    ...overTime({
      label: bucket === "month" ? "By month" : "Over time",
      date: "calendar_month", bucket, mark, measure, unit, noun, value, by, series, since, complete, compare, xExpr: "calendar_month",
      where: and(`measure_code = '${code}'`, "actual IS NOT NULL", where),
    }),
  }
  if (bucket !== "month") return [monthly]
  return [
    monthly,
    { ...monthly, id: "yearly", label: "By year", mark: "columns", rollup: "year" },
  ]
}

const report = (name, updates, url) => ({ name, updates, url })

/* ---------- Sources ---------- */

export const SOURCES = [
  /* Police & courts */
  {
    id: "police-incidents",
    category: "police",
    name: "Police incident reports",
    dataset: "wg3w-h783",
    agency: "Police Department",
    updates: "Daily",
    note: "Counts each incident once. The categories chart counts every offense on a report, so one incident can appear more than once.",
    views: [
      overTime({ date: "incident_datetime", value: "count(distinct incident_number)", noun: "incidents" }),
      ranking({ id: "categories", label: "By category", by: "incident_category", date: "incident_datetime", where: "report_type_code in ('II', 'VI')", noun: "offenses reported" }),
    ],
  },
  {
    id: "violent-crime",
    category: "police",
    name: "Violent crime",
    dataset: SCORECARDS,
    agency: "Police Department, via the Controller",
    updates: "Monthly",
    note: "FBI Part I violent offenses: homicide, rape, robbery and aggravated assault.",
    views: scorecard({ code: "1063", since: "2007-07-01", noun: "offenses", measure: "sum" }),
  },
  {
    id: "property-crime",
    category: "police",
    name: "Property crime",
    dataset: SCORECARDS,
    agency: "Police Department, via the Controller",
    updates: "Monthly",
    note: "FBI Part I property offenses: burglary, theft, auto theft and arson.",
    views: scorecard({ code: "1060", since: "2007-07-01", noun: "offenses", measure: "sum" }),
  },
  {
    id: "police-response",
    category: "police",
    name: "Police response time to top-priority calls",
    dataset: SCORECARDS,
    agency: "Police Department, via the Controller",
    updates: "Monthly",
    note: "Median minutes from the call to an officer arriving, for Priority A calls.",
    views: scorecard({ code: "7051", unit: "minutes", noun: "median response" }),
  },
  {
    id: "police-calls",
    category: "police",
    name: "Police calls for service",
    dataset: "2zdj-bwza",
    agency: "Emergency Management",
    updates: "Daily, with live calls every few minutes",
    note: "Includes calls that officers start themselves, such as traffic stops.",
    views: [
      overTime({ date: "received_datetime", where: "agency = 'Police'", since: "2016-01-01", noun: "calls" }),
      ranking({ id: "live", label: "Past 48 hours", dataset: "gnap-fj3t", by: "call_type_final_desc", where: "agency = 'Police'", period: "Roughly the past 48 hours", clean: "sentence", noun: "calls" }),
    ],
  },
  {
    id: "police-stops",
    category: "police",
    name: "Police stops",
    dataset: "ubqf-aqzw",
    agency: "Police Department",
    updates: "Quarterly",
    note: "Race is what the officer perceived, not what the person reported.",
    views: [
      overTime({ date: "stop_datetime", where: "stop_data_record_status != 'Deleted'", noun: "people stopped" }),
      ranking({
        id: "race", label: "By perceived race", by: "perceived_race_ethnicity", date: "stop_datetime", where: "stop_data_record_status != 'Deleted'", noun: "people stopped",
        aliases: { "Black / African American": "Black/African American", "Hispanic / Latine(x)": "Hispanic/Latino", "Hispanic/Latino(a)": "Hispanic/Latino" },
      }),
    ],
  },
  {
    id: "crime-victims",
    category: "police",
    name: "Crime victims",
    dataset: "cd9v-umhr",
    agency: "Police Department",
    updates: "Quarterly",
    views: [
      overTime({ date: "quarter_year", bucket: "quarter", mark: "columns", value: "sum(person_count)", where: "person_type = 'VICTIM'", noun: "victims", xExpr: "quarter_year" }),
      ranking({ id: "crimes", label: "By crime", by: "person_crime_category", value: "sum(person_count)", date: "quarter_year", where: "person_type = 'VICTIM'", clean: "sentence", noun: "victims" }),
    ],
  },
  {
    id: "hate-crimes",
    category: "police",
    name: "Hate crimes investigated",
    dataset: "huqr-9p9x",
    agency: "Police Department",
    updates: "Monthly",
    views: [
      overTime({ label: "By year", date: "occurence_month", bucket: "year", mark: "columns", since: "2010-01-01", noun: "incidents" }),
      ranking({ id: "bias", label: "By bias", by: "most_serious_bias", date: "occurence_month", since: "2021-01-01", noun: "incidents" }),
    ],
  },
  {
    id: "da-cases",
    category: "police",
    name: "Cases prosecuted by the District Attorney",
    dataset: "dcjk-vw8q",
    agency: "District Attorney",
    updates: "Weekly",
    note: "Grouped by the date of arrest.",
    views: [
      overTime({ label: "By year", date: "arrest_date", bucket: "year", mark: "columns", by: "filed_case_type", series: ["Felony", "Misdemeanor"], where: "filed_case_type in ('Felony', 'Misdemeanor')", noun: "cases" }),
      ranking({ id: "crimes", label: "By crime", by: "crime_type", date: "arrest_date", noun: "cases" }),
    ],
  },
  {
    id: "da-resolutions",
    category: "police",
    name: "How criminal cases end",
    dataset: "ynfy-z5kt",
    agency: "District Attorney",
    updates: "Weekly",
    stories: ["drug-court-investigation", "sf-pretrial-services"],
    views: [
      overTime({ label: "By year", date: "disposition_date", bucket: "year", mark: "columns", by: "case_status", series: ["Conviction", "Successful Diversion", "Dismissal"], where: "case_status in ('Conviction', 'Successful Diversion', 'Dismissal')", noun: "cases" }),
      ranking({ id: "outcomes", label: "By outcome", by: "case_status", date: "disposition_date", noun: "cases" }),
    ],
  },
  {
    id: "jail-population",
    category: "police",
    name: "People in county jail",
    dataset: SCORECARDS,
    agency: "Sheriff, via the Controller",
    updates: "Monthly",
    note: "Average number of people in custody each day.",
    stories: ["sf-pretrial-services"],
    views: scorecard({ code: "1090", since: "2008-01-01", noun: "people" }),
  },
  {
    id: "jail-bookings",
    category: "police",
    name: "Jail bookings",
    dataset: "pnsi-p43w",
    agency: "Sheriff",
    updates: "Monthly",
    note: "Race is partly self-reported and partly assigned by staff. “Collapsed” combines groups too small to publish.",
    views: [
      overTime({ date: "month_and_year_of_booking", value: "sum(count_of_bookings)", where: "demographic_group = 'Race'", noun: "bookings", xExpr: "month_and_year_of_booking" }),
      ranking({ id: "race", label: "By race", by: "demographic_subgroup", value: "sum(count_of_bookings)", date: "month_and_year_of_booking", where: "demographic_group = 'Race'", noun: "bookings" }),
    ],
  },
  {
    id: "police-drones",
    category: "police",
    name: "Police drone flights",
    dataset: "giw5-ttjs",
    agency: "Police Department",
    updates: "Monthly",
    views: [
      overTime({ date: "date", mark: "columns", noun: "flights" }),
      ranking({ id: "reasons", label: "By call type", by: "call_type_description", date: "date", noun: "flights" }),
    ],
  },

  /* Health & homelessness */
  {
    id: "overdose-deaths",
    category: "health",
    name: "Accidental overdose deaths",
    dataset: "jxrr-bmra",
    agency: "Public Health",
    updates: "Monthly",
    note: "Preliminary. The Medical Examiner revises recent months as cases close.",
    views: [
      overTime({ date: "month_start_date", value: "sum(total_deaths)", noun: "deaths", xExpr: "month_start_date" }),
      { ...overTime({ label: "By year", date: "month_start_date", bucket: "year", mark: "columns", value: "sum(total_deaths)", noun: "deaths" }), id: "yearly" },
    ],
  },
  {
    id: "overdose-calls",
    category: "health",
    name: "Overdose-related 911 responses",
    dataset: "ed3a-sn39",
    agency: "Public Health",
    updates: "Monthly",
    note: "Gaps are weeks where the city published no count.",
    views: [
      overTime({ label: "By week", date: "week_start_date", bucket: "week", value: "sum(total_overdose_related_911_calls)", missing: "total_overdose_related_911_calls", noun: "responses" }),
      { ...overTime({ label: "By month", date: "week_start_date", mark: "columns", value: "sum(total_overdose_related_911_calls)", missing: "total_overdose_related_911_calls", noun: "responses" }), id: "monthly" },
    ],
  },
  {
    id: "homeless-count",
    category: "health",
    name: "People experiencing homelessness",
    dataset: SCORECARDS,
    agency: "Homelessness and Supportive Housing, via the Controller",
    updates: "Every one to two years",
    note: "From the one-night Point-in-Time Count.",
    stories: ["housing-first-psh-reform"],
    views: [
      { ...scorecard({ code: "7169", bucket: "year", complete: true, mark: "columns", value: "sum(actual)", by: "category_2", series: ["Sheltered", "Unsheltered"], where: "category_1 = 'San Francisco' AND category_2 in ('Sheltered', 'Unsheltered')", noun: "people" })[0], label: "By count" },
    ],
  },
  {
    id: "shelter-occupancy",
    category: "health",
    name: "Shelter occupancy",
    dataset: SCORECARDS,
    agency: "Homelessness and Supportive Housing, via the Controller",
    updates: "Monthly",
    note: "Share of year-round shelter beds that are full.",
    views: scorecard({ code: "279", unit: "percent", noun: "of beds full" }),
  },
  {
    id: "shelter-waitlist",
    category: "health",
    name: "Adult shelter waitlist",
    dataset: "w4sk-nq57",
    agency: "Homelessness and Supportive Housing",
    updates: "Daily",
    note: "The city publishes only the current list, so there is no history to chart.",
    views: [total({ label: "Right now", noun: "people waiting for a shelter bed" })],
  },
  {
    id: "homeless-exits",
    category: "health",
    name: "People moving out of homelessness",
    dataset: SCORECARDS,
    agency: "Homelessness and Supportive Housing, via the Controller",
    updates: "Monthly",
    note: "People who left homelessness for a permanent home. A person can be counted in more than one month.",
    stories: ["housing-first-psh-reform"],
    views: scorecard({ code: "7277", noun: "people", measure: "sum" }),
  },
  {
    id: "substance-use-services",
    category: "health",
    name: "People getting substance use services",
    dataset: SCORECARDS,
    agency: "Public Health, via the Controller",
    updates: "Monthly",
    views: scorecard({ code: "7124", noun: "people" }),
  },
  {
    id: "mental-health-services",
    category: "health",
    name: "People getting mental health services",
    dataset: SCORECARDS,
    agency: "Public Health, via the Controller",
    updates: "Monthly",
    note: "Counts step up in July 2025 and the dataset doesn't say why. Check with the department before calling it growth.",
    views: scorecard({ code: "7122", noun: "people", compare: false }),
  },
  {
    id: "respiratory-viruses",
    category: "health",
    name: "Hospital admissions for respiratory viruses",
    dataset: "ppwr-akuv",
    agency: "Public Health",
    updates: "Weekly",
    views: [
      overTime({ label: "By week", date: "week_start_date", bucket: "week", value: "sum(new_admissions)", by: "respiratory_virus", series: ["COVID-19", "Influenza", "RSV"], noun: "admissions" }),
      ranking({ id: "viruses", label: "By virus", by: "respiratory_virus", value: "sum(new_admissions)", date: "week_start_date", noun: "admissions" }),
    ],
  },
  {
    id: "food-inspections",
    category: "health",
    name: "Restaurant and food inspections",
    dataset: "tvy3-wexg",
    agency: "Public Health",
    updates: "Daily",
    note: "Inspections fall from about 1,000 a month to about 300 in July 2025. The dataset doesn't say why, so records may be missing.",
    views: [
      overTime({ date: "inspection_date", mark: "columns", compare: false, noun: "inspections" }),
      ranking({ id: "results", label: "By result", by: "facility_rating_status", date: "inspection_date", noun: "inspections" }),
    ],
  },
  {
    id: "calfresh",
    category: "health",
    name: "Households on CalFresh food aid",
    dataset: SCORECARDS,
    agency: "Human Services, via the Controller",
    updates: "Monthly",
    note: "Active cases. One case usually covers one household.",
    views: scorecard({ code: "7142", noun: "active cases" }),
  },

  /* Housing & development */
  {
    id: "evictions",
    category: "housing",
    name: "Eviction notices",
    dataset: "5cei-gny5",
    agency: "Rent Board",
    updates: "Monthly",
    note: "Notices filed with the Rent Board, not completed evictions. A notice can list more than one reason.",
    stories: ["rent-control-analysis"],
    views: [
      overTime({ date: "file_date", since: "2010-01-01", noun: "notices" }),
      flags({
        id: "reasons", label: "By reason", date: "file_date", noun: "notices",
        columns: {
          non_payment: "Non-payment", breach: "Breach of lease", nuisance: "Nuisance", illegal_use: "Illegal use",
          failure_to_sign_renewal: "Failure to sign renewal", access_denial: "Denied access", unapproved_subtenant: "Unapproved subtenant",
          owner_move_in: "Owner move-in", demolition: "Demolition", capital_improvement: "Capital improvement",
          substantial_rehab: "Substantial rehab", ellis_act_withdrawal: "Ellis Act", condo_conversion: "Condo conversion",
          roommate_same_unit: "Roommate in same unit", other_cause: "Other", late_payments: "Late payments",
          lead_remediation: "Lead remediation", development: "Development", good_samaritan_ends: "Good Samaritan ends",
        },
      }),
    ],
  },
  {
    id: "buyouts",
    category: "housing",
    name: "Tenant buyouts",
    dataset: "wmam-7g8d",
    agency: "Rent Board",
    updates: "Daily",
    note: "Agreements where a landlord pays a tenant to move out.",
    stories: ["rent-control-analysis"],
    views: [
      overTime({ label: "By year", date: "buyout_agreement_date", bucket: "year", mark: "columns", since: "2015-01-01", noun: "buyouts" }),
      { ...overTime({ label: "Median payment", date: "buyout_agreement_date", bucket: "year", mark: "columns", value: "median(buyout_amount)", measure: "level", unit: "usd", since: "2015-01-01", where: "buyout_amount > 0", noun: "median payment" }), id: "payment" },
    ],
  },
  {
    id: "rent-board-petitions",
    category: "housing",
    name: "Rent Board petitions",
    dataset: "6swy-cmkq",
    agency: "Rent Board",
    updates: "Monthly",
    stories: ["rent-control-analysis"],
    views: [
      overTime({ label: "By year", date: "date_filed", bucket: "year", mark: "columns", by: "filing_party", series: ["tenant", "landlord"], since: "2010-01-01", noun: "petitions" }),
      ranking({ id: "neighborhoods", label: "By neighborhood", by: "neighborhoods_analysis_boundaries", date: "date_filed", noun: "petitions" }),
    ],
  },
  {
    id: "homes-built",
    category: "housing",
    name: "New homes completed",
    dataset: "xdht-4php",
    agency: "Planning",
    updates: "Annually",
    note: "Net of homes demolished. Projects are listed under the year their first homes opened.",
    stories: ["affordable-housing-hearing", "inclusionary-housing-fee-cuts", "financial-incentives-housing"],
    views: [
      overTime({ label: "By year", date: "first_completion_date", bucket: "year", mark: "columns", value: "sum(net_units_completed)", noun: "homes" }),
      ranking({ id: "neighborhoods", label: "By neighborhood", by: "analysis_neighborhood", value: "sum(net_units_completed)", date: "first_completion_date", since: "2021-01-01", noun: "homes" }),
    ],
  },
  {
    id: "housing-pipeline",
    category: "housing",
    name: "Homes in the pipeline",
    dataset: "6jgi-cpb4",
    agency: "Planning",
    updates: "Quarterly",
    note: "Net new homes in projects not yet finished. Large approved projects can take decades to build.",
    stories: ["affordable-housing-hearing"],
    views: [
      ranking({
        id: "stage", label: "By stage", by: "current_status", value: "sum(net_pipeline_units)", noun: "homes", period: "Current pipeline",
        aliases: { "PL Filed": "Planning application filed", "PL Approved": "Planning approved", "BP Filed": "Building permit filed", "BP Approved": "Building permit approved", "BP Issued": "Building permit issued", "BP BP Issued": "Building permit issued", Construction: "Under construction" },
      }),
      ranking({ id: "neighborhoods", label: "By neighborhood", by: "nhood41", value: "sum(net_pipeline_units)", noun: "homes", period: "Current pipeline" }),
    ],
  },
  {
    id: "permits",
    category: "housing",
    name: "Permits filed through PermitSF",
    dataset: "tyz3-vt28",
    agency: "Permit Center",
    updates: "Hourly",
    note: "Only covers the city's new system, which opened in February 2026. The city keeps moving more permit types into it, so growth here isn't growth citywide.",
    stories: ["opengov-permitting-contract"],
    views: [
      overTime({ date: "submitted_date", mark: "columns", by: "application_type", series: ["Building Permit", "Electrical Permit", "Plumbing Permit", "Fire Permit"], noun: "applications" }),
      ranking({ id: "speed", label: "Days to issue", by: "application_type", value: "median(submit_to_issue_biz)", where: "submit_to_issue_biz IS NOT NULL", unit: "days", share: false, topWord: "Longest", period: "Median business days from application to permit, for permits already issued", noun: "business days" }),
    ],
  },
  {
    id: "building-violations",
    category: "housing",
    name: "Building code violations",
    dataset: "nbtm-fbw5",
    agency: "Building Inspection",
    updates: "Daily",
    note: "Counts each complaint that led to a notice of violation once.",
    views: [
      overTime({ date: "date_filed", value: "count(distinct complaint_number)", since: "2015-01-01", noun: "complaints with violations" }),
      ranking({ id: "neighborhoods", label: "By neighborhood", by: "neighborhoods_analysis_boundaries", value: "count(distinct complaint_number)", date: "date_filed", noun: "complaints with violations" }),
    ],
  },
  {
    id: "planning-projects",
    category: "housing",
    name: "Projects filed with the Planning Department",
    dataset: "qvu5-m3a2",
    agency: "Planning",
    updates: "Daily",
    views: [
      overTime({ date: "open_date", since: "2015-01-01", noun: "projects" }),
      ranking({ id: "status", label: "By status", by: "record_status", date: "open_date", noun: "projects" }),
    ],
  },
  {
    id: "property-values",
    category: "housing",
    name: "Assessed property values",
    dataset: "wv5m-vpq2",
    agency: "Assessor-Recorder",
    updates: "Annually",
    note: "Land and buildings, before exemptions. Prop. 13 limits how fast assessments rise, so this is below market value.",
    stories: ["rent-control-analysis"],
    views: [
      { id: "trend", kind: "time", label: "By year", bucket: "roll", mark: "columns", measure: "level", unit: "usd", noun: "assessed value",
        query: () => ({ $select: "closed_roll_year AS x, sum(assessed_land_value + assessed_improvement_value) AS y", $group: "x", $order: "x" }) },
      ranking({ id: "uses", label: "By use", by: "use_definition", value: "sum(assessed_land_value + assessed_improvement_value)", latest: "closed_roll_year", unit: "usd", period: "tax roll", noun: "assessed value" }),
    ],
  },

  /* Money & politics */
  {
    id: "city-budget",
    category: "money",
    name: "City budget",
    dataset: "xdgd-c79v",
    agency: "Controller",
    updates: "Weekly",
    note: "Budgeted spending by fiscal year, which ends June 30.",
    stories: ["how-board-works"],
    views: [
      { id: "trend", kind: "time", label: "By year", bucket: "fy", mark: "columns", measure: "level", unit: "usd", noun: "budgeted",
        query: () => ({ $select: "fiscal_year AS x, sum(budget) AS y", $where: "revenue_or_spending = 'Spending'", $group: "x", $order: "x" }) },
      ranking({ id: "departments", label: "By department", by: "department", value: "sum(budget)", where: `revenue_or_spending = 'Spending' AND fiscal_year = '${THIS_FY}'`, unit: "usd", clean: "deptcode", period: `Fiscal year ${THIS_FY}`, noun: "budgeted" }),
    ],
  },
  {
    id: "employee-pay",
    category: "money",
    name: "City employee pay",
    dataset: "88g8-5mnd",
    agency: "Controller",
    updates: "Weekly",
    note: "Salary, overtime and benefits by fiscal year.",
    views: [
      { id: "trend", kind: "time", label: "By year", bucket: "fy", mark: "columns", measure: "level", unit: "usd", noun: "total compensation",
        query: () => ({ $select: "year AS x, sum(total_compensation) AS y", $where: "year_type = 'Fiscal'", $group: "x", $order: "x" }) },
      ranking({ id: "overtime", label: "Overtime by department", by: "department", value: "sum(overtime)", where: `year_type = 'Fiscal' AND year = '${LAST_FY}'`, unit: "usd", period: `Fiscal year ${LAST_FY}`, noun: "in overtime" }),
    ],
  },
  {
    id: "vendor-payments",
    category: "money",
    name: "Payments to city vendors",
    dataset: "n9pm-xkyq",
    agency: "Controller",
    updates: "Weekly",
    note: "Includes transfers such as debt and tax payments, not only purchases.",
    views: [
      ranking({ id: "departments", label: "By department", by: "department", value: "sum(vouchers_paid)", where: `fiscal_year = '${LAST_FY}'`, unit: "usd", clean: "deptcode", period: `Fiscal year ${LAST_FY}`, noun: "paid" }),
      ranking({ id: "vendors", label: "By vendor", by: "vendor", value: "sum(vouchers_paid)", where: `fiscal_year = '${LAST_FY}'`, unit: "usd", share: false, limit: 10, period: `Fiscal year ${LAST_FY}`, noun: "paid" }),
    ],
  },
  {
    id: "contracts",
    category: "money",
    name: "City contracts",
    dataset: "cqi5-hm2d",
    agency: "Controller",
    updates: "Weekly",
    note: "Counted once per contract, by start date. Amounts are the most the city agreed to pay, not what it has spent.",
    stories: ["opengov-permitting-contract"],
    views: [
      overTime({ label: "By year", date: "term_start_date", bucket: "year", mark: "columns", value: "count(distinct contract_no)", since: "2018-01-01", where: "project_team_constituent = 'Prime Contractor'", noun: "new contracts" }),
      ranking({ id: "departments", label: "By department", by: "department", value: "sum(agreed_amt)", date: "term_start_date", where: "project_team_constituent = 'Prime Contractor'", unit: "usd", clean: "deptcode", noun: "agreed" }),
    ],
  },
  {
    id: "nonprofit-spending",
    category: "money",
    name: "City payments to nonprofits",
    dataset: "qkex-vh98",
    agency: "Controller",
    updates: "Annually",
    note: "Excludes UCSF, which the city lists separately.",
    views: [
      { id: "trend", kind: "time", label: "By year", bucket: "fy", mark: "columns", measure: "level", unit: "usd", noun: "paid",
        query: () => ({ $select: "fiscal_year AS x, sum(completed_payments) AS y", $where: "nonprofit != 'UCSF'", $group: "x", $order: "x" }) },
      ranking({ id: "departments", label: "By department", by: "department", value: "sum(completed_payments)", where: "nonprofit != 'UCSF'", latest: "fiscal_year", unit: "usd", period: "fiscal year", noun: "paid" }),
    ],
  },
  {
    id: "campaign-finance",
    category: "money",
    name: "Campaign contributions",
    dataset: "pitq-e56w",
    agency: "Ethics Commission",
    updates: "Daily",
    note: "Itemized cash contributions (Schedule A). Committees file on deadlines, so the newest months are incomplete.",
    stories: ["public-bank-ballot-measure"],
    views: [
      overTime({ label: "By year", date: "calculated_date", bucket: "year", mark: "columns", value: "sum(calculated_amount)", unit: "usd", since: "2010-01-01", where: "form_type = 'A'", noun: "contributed" }),
      ranking({ id: "committees", label: "By committee", by: "filer_name", value: "sum(calculated_amount)", date: "calculated_date", where: "form_type = 'A'", unit: "usd", noun: "raised" }),
    ],
  },
  {
    id: "lobbying",
    category: "money",
    name: "Payments to lobbyists",
    dataset: "s4ub-8j3t",
    agency: "Ethics Commission",
    updates: "Daily",
    views: [
      overTime({ label: "By year", date: "date", xExpr: "date_trunc_y(date::floating_timestamp)", bucket: "year", mark: "columns", value: "sum(amount)", unit: "usd", where: "type = 'PaymentReceived'", noun: "paid to lobbyists" }),
      ranking({ id: "clients", label: "By client", by: "clientname", value: "sum(amount)", date: "date", where: "type = 'PaymentReceived'", unit: "usd", noun: "paid to lobbyists" }),
    ],
  },
  {
    id: "new-businesses",
    category: "money",
    name: "Business openings and closings",
    dataset: "g8m3-pdis",
    agency: "Treasurer & Tax Collector",
    updates: "Daily",
    note: "Registered locations in San Francisco. Closings spike in some months, so compare years rather than single months.",
    views: [
      { ...overTime({ label: "Openings", date: "location_start_date", since: "2015-01-01", where: "city = 'San Francisco'", noun: "locations opened" }), id: "openings" },
      { ...overTime({ label: "Closings", date: "location_end_date", since: "2015-01-01", where: "city = 'San Francisco'", noun: "locations closed" }), id: "closings" },
    ],
  },
  {
    id: "office-vacancy",
    category: "money",
    name: "Office vacancy",
    dataset: SCORECARDS,
    agency: "Controller",
    updates: "Quarterly",
    views: scorecard({ code: "7164", unit: "percent", bucket: "quarter", noun: "of offices vacant" }),
  },
  {
    id: "unemployment",
    category: "money",
    name: "Unemployment rate",
    dataset: SCORECARDS,
    agency: "Controller",
    updates: "Monthly",
    note: "Not seasonally adjusted.",
    views: scorecard({ code: "7163", unit: "percent100", since: "2000-01-01", noun: "unemployment" , where: "(category_3 IS NULL OR category_3 != 'Seasonally Adjusted')" }),
  },

  /* Streets & services */
  {
    id: "311-requests",
    category: "streets",
    name: "311 requests",
    dataset: "vw6y-z8j6",
    agency: "311",
    updates: "Daily",
    views: [
      overTime({ date: "requested_datetime", since: "2015-01-01", noun: "requests" }),
      ranking({ id: "types", label: "By type", by: "service_name", date: "requested_datetime", noun: "requests" }),
    ],
  },
  {
    id: "muni-ridership",
    category: "streets",
    name: "Muni ridership",
    dataset: SCORECARDS,
    agency: "SFMTA, via the Controller",
    updates: "Monthly",
    note: "Average boardings on a weekday. Recent months are estimates.",
    views: scorecard({ code: "428", noun: "weekday boardings" }),
  },
  {
    id: "traffic-injuries",
    category: "streets",
    name: "Traffic crashes with injuries",
    dataset: "ubvf-ztfx",
    agency: "Public Health",
    updates: "Quarterly",
    views: [
      overTime({ date: "collision_datetime", since: "2015-01-01", noun: "crashes" }),
      ranking({ id: "who", label: "By who was involved", by: "dph_col_grp_description", date: "collision_datetime", noun: "crashes" }),
    ],
  },
  {
    id: "traffic-deaths",
    category: "streets",
    name: "Traffic deaths",
    dataset: SCORECARDS,
    agency: "Public Health, via the Controller",
    updates: "Monthly",
    views: [
      { ...overTime({ label: "By year", date: "calendar_month", bucket: "year", mark: "columns", value: "sum(actual)", by: "category_1", series: ["While Walking", "While Driving", "While Cycling"], where: "measure_code = '7167' AND category_1 in ('While Walking', 'While Driving', 'While Cycling')", noun: "deaths" }), id: "yearly" },
      ranking({ id: "mode", label: "By how they traveled", by: "category_1", value: "sum(actual)", date: "calendar_month", where: "measure_code = '7167'", noun: "deaths" }),
    ],
  },
  {
    id: "speed-cameras",
    category: "streets",
    name: "Speed camera tickets",
    dataset: "d5uh-bk84",
    agency: "SFMTA",
    updates: "Quarterly",
    note: "Cameras only issued warnings until August 2025.",
    views: [
      overTime({ date: "date", mark: "columns", value: "sum(issued_citations)", where: "date >= '2025-08-01'", noun: "tickets" }),
      ranking({ id: "locations", label: "By location", by: "location", value: "sum(issued_citations)", date: "date", noun: "tickets" }),
    ],
  },
  {
    id: "fire-calls",
    category: "streets",
    name: "Fire and medical calls",
    dataset: "nuek-vuh3",
    agency: "Fire Department",
    updates: "Daily",
    note: "Counts each call once, however many units respond.",
    views: [
      overTime({ date: "received_dttm", value: "count(distinct call_number)", since: "2019-01-01", noun: "calls" }),
      ranking({ id: "types", label: "By type", by: "call_type", value: "count(distinct call_number)", date: "received_dttm", noun: "calls" }),
    ],
  },
  {
    id: "ambulance-response",
    category: "streets",
    name: "Ambulances arriving within 10 minutes",
    dataset: SCORECARDS,
    agency: "Fire Department, via the Controller",
    updates: "Monthly",
    note: "For life-threatening emergencies.",
    views: scorecard({ code: "973", unit: "percent", noun: "arrived within 10 minutes" }),
  },
  {
    id: "street-closures",
    category: "streets",
    name: "Street closures",
    dataset: "8x25-yybr",
    agency: "SFMTA",
    updates: "Daily",
    note: "Current and upcoming closures only. A single event can close several blocks.",
    views: [
      ranking({ id: "types", label: "By type", by: "type", value: "count(distinct case_num)", period: "Current and upcoming", noun: "closures" }),
      ranking({ id: "streets", label: "By street", by: "street", value: "count(distinct case_num)", period: "Current and upcoming", clean: "sentence", share: false, noun: "closures" }),
    ],
  },
  {
    id: "sfo-passengers",
    category: "streets",
    name: "SFO passengers",
    dataset: "rkru-6vcg",
    agency: "San Francisco International Airport",
    updates: "Monthly",
    views: [
      overTime({ date: "activity_period_start_date", xExpr: "activity_period_start_date", value: "sum(passenger_count)", by: "geo_summary", series: ["Domestic", "International"], since: "2010-01-01", noun: "passengers" }),
      ranking({ id: "airlines", label: "By airline", by: "published_airline", value: "sum(passenger_count)", date: "activity_period_start_date", noun: "passengers" }),
    ],
  },
  {
    id: "park-scores",
    category: "streets",
    name: "Park maintenance scores",
    dataset: "r33y-seqv",
    agency: "Controller",
    updates: "Annually",
    views: [
      { id: "trend", kind: "time", label: "City average", bucket: "fy", mark: "line", measure: "level", unit: "percent", noun: "average park score",
        query: () => ({ $select: "fy AS x, avg(park_score) AS y", $group: "x", $order: "x" }) },
      ranking({ id: "lowest", label: "Lowest scores", by: "park", value: "avg(park_score)", latest: "fy", order: "ASC", unit: "percent", share: false, period: "fiscal year", noun: "score" }),
    ],
  },
  {
    id: "street-cleaning",
    category: "streets",
    name: "Street cleaning requests",
    dataset: SCORECARDS,
    agency: "Public Works, via the Controller",
    updates: "Monthly",
    views: scorecard({ code: "7079", noun: "requests", measure: "sum" }),
  },
  {
    id: "landfill-trash",
    category: "streets",
    name: "Trash sent to landfill",
    dataset: SCORECARDS,
    agency: "Environment, via the Controller",
    updates: "Monthly",
    note: "Average tons per workday sent to the primary landfill.",
    stories: ["bay-area-landfills"],
    views: scorecard({ code: "380", noun: "tons per workday" }),
  },
]

// Published as PDFs, web pages or dashboards with no open data feed, so there is
// nothing for a chart to read. Move one into SOURCES once its data is available.
export const REPORTS = {
  police: [
    report("Sexual assault evidence kits (SAEK)", "Twice a year", "https://www.sanfranciscopolice.org/sexual-assault-evidence-kit-saek-reports"),
    report("Police activity and use of force (QADR)", "Quarterly", "https://www.sanfranciscopolice.org/your-sfpd/published-reports/quarterly-activity-data-report-qadr"),
    report("Internal Affairs misconduct", "Quarterly", "https://www.sanfranciscopolice.org/internal-affairs-division-misconduct-reports"),
    report("Early Intervention System", "Quarterly", "https://www.sanfranciscopolice.org/your-sfpd/published-reports/early-intervention-system-reports"),
    report("Police complaints (DPA)", "Monthly", "https://www.sf.gov/information--reports-policing-complaints"),
    report("CompStat crime reports", "Monthly", "https://www.sanfranciscopolice.org/stay-safe/crime-data/crime-reports"),
    report("Drug market arrests (DMACC)", "Monthly", "https://www.sanfranciscopolice.org/stay-safe/crime-data/drug-market-agency-coordination-center"),
  ],
  health: [
    report("Medical Examiner overdose reports", "Monthly", "https://www.sf.gov/resource--2020--ocme-accidental-overdose-reports"),
    report("Homeless housing inventory", "Monthly", "https://www.sf.gov/data--housing-inventory"),
  ],
  housing: [
    report("Housing production and pipeline report", "Quarterly", "https://sfplanning.org/project/pipeline-report"),
  ],
  money: [
    report("Board of Supervisors agendas and minutes", "As meetings happen", "https://sfgov.legistar.com/Calendar.aspx"),
  ],
  streets: [],
}

export const getSource = (id) => SOURCES.find((s) => s.id === id)
