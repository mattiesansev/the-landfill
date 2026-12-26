// More charts, one compact entry each. They work in articles like any other source.
// /data puts a source under "Charted by us" unless CITY_CHARTS in sources.js links
// it to a chart the city already publishes. The fields are explained in sources.js, and the helpers are in views.js.
//
//   own(id, category, name, dataset, agency, updates, views, note)

import { THIS_FY, overTime, ranking } from "./views.js"

const own = (id, category, name, dataset, agency, updates, views, note) => ({ id, category, name, dataset, agency, updates, views, note })

// Records per month or year, by a date column.
const byMonth = (date, noun, options) => overTime({ date, noun, label: "By month", ...options })
const byYear = (date, noun, options) => overTime({ date, noun, label: "By year", bucket: "year", mark: "columns", ...options })
// For datasets that store the year as a plain number.
const byYearNumber = (column, noun, options) => overTime({ date: column, xExpr: column, noun, label: "By year", bucket: "roll", mark: "columns", ...options })
const top = (label, by, noun, options) => ranking({ id: label.toLowerCase().replace(/ /g, "-"), label, by, noun, ...options })

export const OUR_CHARTS = [
  /* Police & courts */
  own("da-arrests", "police", "Arrests brought to the District Attorney", "czsm-3ei3", "District Attorney", "Weekly", [
    byMonth("arrest_date", "arrests"),
    top("What happened next", "da_action_taken", "arrests", { date: "arrest_date" }),
  ]),
  own("sheriff-complaints", "police", "Allegations against sheriff's deputies", "h6f3-ewzk", "Sheriff's Inspector General", "Weekly", [
    byMonth("complaint_received_date", "allegations", { since: "2025-01-01" }),
    top("By type", "allegation_type", "allegations", { date: "complaint_received_date" }),
  ], "Counts allegations, not complaints. One complaint can include several."),
  own("police-force-2016", "police", "Police use of force, 2016 to 2022", "hrt5-562g", "Police Department", "No longer updated", [
    byMonth("uof_date", "records"),
    top("By police district", "district", "records", { period: "Dec 2016 to Apr 2022" }),
  ], "Counts rows in the city's file. One incident can have several."),
  own("police-incidents-historical", "police", "Police incident reports, 2003 to 2018", "tmnf-yvry", "Police Department", "No longer updated", [
    byYear("date", "records", { where: "date < '2018-01-01'" }),
    top("By category", "category", "records", { clean: "sentence", period: "2003 to May 2018" }),
  ], "An older reporting system. Don't compare these with today's incident reports."),

  /* Health & homelessness */
  own("beach-water", "health", "Beach water tests", "v3fv-x3ux", "Public Utilities Commission", "Daily", [
    byMonth("sample_date", "test results"),
    top("By test", "analyte", "test results", { aliases: { COLI_TOTAL: "Total coliform", ENTERO: "Enterococcus", COLI_FECAL: "Fecal coliform", COLI_E: "E. coli" }, date: "sample_date" }),
  ]),
  own("health-plan-calls", "health", "Calls to the city Health Service System", "qz8r-q5ne", "Health Service System", "As needed", [
    byMonth("month", "calls", { value: "sum(inbound_calls)", xExpr: "month" }),
  ], "The office that runs health benefits for city employees and retirees."),
  own("health-providers", "health", "Mental health and addiction providers", "p6m6-pkpk", "Public Health", "Daily", [
    top("By age served", "age_group", "listings"),
  ]),
  own("health-inspections-2020", "health", "Health inspections, 2020 to 2023", "5tti-66ds", "Public Health", "No longer updated", [
    byMonth("date", "records"),
    top("By result", "facility_status", "records", { clean: "sentence", period: "Mar 2020 to Aug 2023" }),
  ], "Counts rows in the city's file. One inspection can have several."),
  own("health-inspections-2016", "health", "Restaurant inspection records, 2016 to 2019", "pyih-qa8i", "Public Health", "No longer updated", [
    byMonth("inspection_date", "records"),
    top("Violations by risk", "risk_category", "violations", { period: "Oct 2016 to Nov 2019" }),
  ], "Counts rows in the city's file. One inspection can have several."),

  /* Housing & development */
  own("building-complaints", "housing", "Building complaints", "gm2e-bten", "Building Inspection", "Daily", [
    byYear("date_filed", "complaints", { since: "1995-01-01" }),
    top("By neighborhood", "analysis_neighborhood", "complaints", { date: "date_filed" }),
  ]),
  own("electrical-permits", "housing", "Electrical permits", "ftty-kx6y", "Building Inspection", "Weekly", [
    byYear("application_creation_date", "permits", { since: "2003-01-01" }),
    top("By neighborhood", "neighborhoods_analysis_boundaries", "permits", { date: "application_creation_date" }),
  ], "From the city's older permit system. Most applications since Sept. 14, 2026, are in PermitSF instead."),
  own("plumbing-permits", "housing", "Plumbing permits", "a6aw-rudh", "Building Inspection", "Weekly", [
    byYear("application_date", "permits", { since: "1990-01-01" }),
    top("By neighborhood", "neighborhoods_analysis_boundaries", "permits", { date: "application_date" }),
  ], "From the city's older permit system. Most applications since Sept. 14, 2026, are in PermitSF instead."),
  own("plumbing-inspections", "housing", "Plumbing inspections", "fuas-yurr", "Building Inspection", "Daily", [
    byMonth("scheduled_date", "inspections"),
    top("By result", "result", "inspections", { clean: "sentence", date: "scheduled_date" }),
  ]),
  own("boiler-permits", "housing", "Boiler permits", "5dp4-gtxk", "Building Inspection", "Weekly", [
    byYear("application_date", "permits", { since: "2000-01-01" }),
    top("By type", "boiler_type", "permits", { date: "application_date" }),
  ]),
  own("homes-certified", "housing", "Homes certified for move-in", "j67f-aayr", "Building Inspection", "Monthly", [
    byYear("date_issued", "homes", { value: "sum(number_of_units_certified)", since: "2018-01-01" }),
  ]),
  own("rent-increase", "housing", "Allowed yearly rent increase", "hsxb-ci7b", "Rent Board", "Annually", [
    byYear("effective_starting_date", "allowed increase", { value: "avg(annual_allowable_increase)", unit: "percent100", measure: "level", complete: true }),
  ], "The most a landlord can raise the rent on a rent-controlled home without a petition."),
  own("rent-board-appeals", "housing", "Rent Board appeals", "w2ze-eag5", "Rent Board", "Daily", [
    byYear("date_filed", "appeals"),
    top("By who filed", "filing_party", "appeals", { clean: "capital", date: "date_filed" }),
  ]),
  own("protected-status", "housing", "Protected tenant requests", "ugv9-ywu3", "Rent Board", "Monthly", [
    byYear("file_date", "requests"),
    top("By neighborhood", "neighborhood", "requests", { date: "file_date" }),
  ], "Requests for information on whether a tenant is protected, for example by age or disability. Often filed with an eviction notice."),
  own("condo-lottery", "housing", "Condo conversion lottery entries", "h9dp-7wd4", "Public Works", "No longer updated", [
    byYearNumber("lottery_year", "entries"),
    top("By result", "status", "entries", { clean: "sentence", period: "All lotteries" }),
  ]),
  own("affordable-pipeline", "housing", "Affordable homes in the works", "aaxw-2cb8", "Mayor's Office of Housing", "Quarterly", [
    top("By stage", "project_status", "homes", { value: "sum(total_project_units)", period: "Current projects" }),
    top("By neighborhood", "city_analysis_neighborhood", "homes", { value: "sum(total_project_units)", period: "Current projects" }),
  ], "All homes in each project, including any that aren't income-restricted."),
  own("affordable-portfolio", "housing", "Income-restricted homes", "pyxv-n29e", "Mayor's Office of Housing", "Quarterly", [
    top("By neighborhood", "planning_neighborhood", "homes", { value: "sum(income_restricted_resid_units)", period: "City-supported projects" }),
    top("By type", "development_type", "homes", { value: "sum(income_restricted_resid_units)", period: "City-supported projects" }),
  ]),
  own("housing-bonds", "housing", "Affordable housing bonds", "2sdw-jdpk", "Mayor's Office of Housing", "Annually", [
    byYear("date_initial_bond_issuance", "in bonds", { value: "sum(approved_issuance_amount)", unit: "usd", complete: true, compare: false }),
  ]),
  own("planning-reviews", "housing", "Other Planning Department records", "y673-d69b", "Planning Department", "Daily", [
    byYear("open_date", "records", { since: "1995-01-01" }),
  ], "Everything but the main project records. Includes supplemental applications for projects."),
  own("empty-storefronts", "housing", "Storefronts reported vacant", "rzkk-54yv", "Treasurer & Tax Collector", "Daily", [
    byYearNumber("taxyear", "spaces", { where: "vacant = 'YES' AND taxyear < '2025'", compare: false, complete: true }),
    top("By neighborhood", "analysis_neighborhood", "spaces", { where: "vacant = 'YES' AND taxyear = '2024'", period: "2024 tax year" }),
  ], "What owners and tenants reported on commercial vacancy tax returns. Not everyone files. 2025 is left out because returns are still coming in."),
  own("landmarks", "housing", "City landmarks", "97yj-54sx", "Planning Department", "Daily", [
    byYearNumber("yeardesignated", "landmarks", { where: "yeardesignated >= 1967", compare: false }),
  ], "Landmarks listed in Article 10 of the Planning Code, by the year they were designated."),
  own("building-energy", "housing", "Building energy reporting", "96ck-qcfe", "Environment Department", "Monthly", [
    byYearNumber("benchmark_year", "buildings that reported", { where: "benchmark_status like '%Complied'", complete: true }),
    top("Largest property types", "property_type", "buildings", { where: "benchmark_year = '2025'", period: "2025 reporting year" }),
  ], "Offices and other buildings of 10,000 square feet or more, and residential ones of 50,000 or more, must report their energy use every year."),
  own("tall-buildings", "housing", "Tall buildings", "5kya-mfst", "City Administrator", "As needed", [
    top("By use", "occupancy", "buildings", { period: "As of 2018" }),
    top("By structure", "structural_material", "buildings", { period: "As of 2018" }),
  ]),
  own("night-noise", "housing", "Night noise permits", "e7pr-36bt", "Building Inspection", "Hourly", [
    byMonth("start_date", "permits"),
  ]),
  own("public-open-space", "housing", "Privately owned public spaces", "65ik-7wqd", "Planning Department", "Weekly", [
    top("By type", "type", "spaces"),
  ]),

  /* Money & politics */
  own("budgeted-jobs", "money", "Budgeted city jobs", "4zfx-f2ts", "Controller", "Weekly", [
    byYearNumber("fiscal_year", "full-time positions", { value: "sum(budget)", bucket: "fy", complete: true, measure: "level", where: `fiscal_year <= '${THIS_FY}'` }),
    top("By department", "department", "full-time positions", { value: "sum(budget)", where: `fiscal_year = '${THIS_FY}'`, clean: "deptcode", period: `Fiscal year ${THIS_FY}` }),
  ], "Full-time equivalents: two half-time jobs count as one."),
  own("sales-tax", "money", "Sales tax by ZIP code", "ytk4-yncf", "Controller", "Quarterly", [
    byMonth("quarter_start_date", "in sales tax", { label: "Over time", bucket: "quarter", value: "sum(amount)", unit: "usd", xExpr: "quarter_start_date" }),
    top("By ZIP code", "area", "in sales tax", { value: "sum(amount)", date: "quarter_start_date", unit: "usd" }),
  ], "Covers the ZIP codes the city publishes."),
  own("public-campaign-funds", "money", "Public money for campaigns", "dbak-p2fq", "Ethics Commission", "As needed", [
    byYear("election_date", "approved", { value: "sum(funds_approved)", unit: "usd", complete: true, compare: false }),
    top("By candidate", "candidate", "approved", { value: "sum(funds_approved)", unit: "usd", period: "Since the 2012 election" }),
  ], "Years are election years."),
  own("outside-spending", "money", "Outside spending on elections", "ani6-nqh6", "Ethics Commission", "As needed", [
    byYear("election", "reported", { value: "sum(amount)", unit: "usd", complete: true, compare: false }),
    top("For or against", "support_oppose_or_neutral", "reported", { value: "sum(amount)", unit: "usd", clean: "capital", period: "2011 to 2020 elections" }),
  ], "Third-party disclosure forms filed for elections from 2011 to 2020."),
  own("campaign-filings", "money", "Campaign finance filings", "qizs-bwft", "Ethics Commission", "Daily", [
    byYear("filing_date", "filings", { since: "2000-01-01", compare: false }),
    top("By form", "form_type", "filings", { date: "filing_date" }),
  ]),
  own("ethics-penalties", "money", "Ethics Commission penalties", "yre9-mzkb", "Ethics Commission", "As needed", [
    byYear("date", "in penalties", { value: "sum(penalty_amount)", unit: "usd" }),
    top("By kind of case", "case_category", "in penalties", { value: "sum(penalty_amount)", unit: "usd", period: "Since 2003" }),
  ]),
  own("officials-gifts", "money", "Gifts to city officials", "y9be-fypm", "Ethics Commission", "Weekly", [
    byYear("filingdate", "in gifts", { value: "sum(amount)", unit: "usd" }),
    top("By department", "departmentname", "in gifts", { value: "sum(amount)", clean: "once", date: "filingdate", unit: "usd" }),
  ], "Reported on Form 700, by the year filed. A single large entry can drive a year, and amended filings may repeat a gift."),
  own("officials-travel", "money", "Travel paid for city officials", "e67f-ux3j", "Ethics Commission", "Weekly", [
    byYear("filingdate", "in travel", { value: "sum(amount)", unit: "usd" }),
    top("By department", "departmentname", "in travel", { value: "sum(amount)", clean: "once", date: "filingdate", unit: "usd" }),
  ], "Reported on Form 700, by the year filed. Amended filings may repeat a trip."),
  own("officials-investments", "money", "Investments city officials disclosed", "mwqh-x2wn", "Ethics Commission", "Weekly", [
    byYear("filingdate", "entries"),
    top("By department", "departmentname", "entries", { clean: "once", date: "filingdate" }),
  ], "Stocks, bonds and similar holdings on Form 700. Each holding is one entry, every year it is reported."),
  own("officials-property", "money", "Property city officials disclosed", "9dv8-3432", "Ethics Commission", "Weekly", [
    byYear("filingdate", "entries"),
    top("By department", "departmentname", "entries", { clean: "once", date: "filingdate" }),
  ], "Real estate listed on Form 700. Each property is one entry, every year it is reported."),
  own("officials-income", "money", "Outside income city officials disclosed", "u5rm-p23y", "Ethics Commission", "Weekly", [
    byYear("filingdate", "entries"),
    top("By department", "departmentname", "entries", { clean: "once", date: "filingdate" }),
  ], "Income, loans and business positions on Form 700. Each source is one entry, every year it is reported."),
  own("recusals", "money", "Officials who recused themselves", "y8qm-zrwi", "Ethics Commission", "As filings arrive", [
    byYear("datesigned", "recusals"),
    top("By board", "boardcommissionname", "recusals", { period: "Since 2019" }),
  ]),
  own("behested-payments", "money", "Payments made at officials' request", "m9gk-e9r5", "Ethics Commission", "As filings arrive", [
    byYear("pmtdate", "paid", { compare: false, where: "pmtdate < '2023-01-01'", value: "sum(pmtamt)", unit: "usd" }),
  ], "Known as behested payments. By the date of the payment. The city lists only a few after 2022."),
  own("contract-disclosures", "money", "Contract disclosures by officials", "czjm-dat8", "Ethics Commission", "As needed", [
    byYear("datesigned", "records"),
    top("By department", "departmentcontactdepartmentname", "records", { period: "Since 2018" }),
  ], "Counts affiliates and subcontractors named on each contract, so one contract can have several records."),
  own("lobbyist-filings", "money", "Lobbyist filings", "vckx-s5ks", "Ethics Commission", "Daily", [
    byYear("filingdate", "filings"),
    top("By type", "filingtype", "filings", { date: "filingdate" }),
  ]),
  own("permit-consultants", "money", "Permit consultant reports", "k2rm-926a", "Ethics Commission", "As filings arrive", [
    byYear("datesigned", "reports"),
    top("By employer", "permitconsultantemployer", "reports", { date: "datesigned" }),
  ], "Quarterly reports from people paid to help get city permits."),
  own("gifts-of-travel", "money", "Trips given to elected officials", "snqf-y894", "Ethics Commission", "As needed", [
    byYear("startdate", "in travel", { value: "sum(amountgifted)", unit: "usd" }),
  ]),
  own("unpaid-late-fees", "money", "Unpaid late filing fees", "qbyp-dnir", "Ethics Commission", "As needed", [
    top("By type of filing", "type_of_filing", "owed", { value: "sum(amount)", unit: "usd" }),
  ]),
  own("consultant-donations", "money", "Donations by campaign consultants", "tv94-tvke", "Ethics Commission", "No longer updated", [
    byYear("quarter_start_date", "donated", { value: "sum(amount)", unit: "usd", complete: true, compare: false }),
  ]),
  own("ballot-measures", "money", "Ballot measures since 1907", "88s2-6ua9", "Public Library", "As needed", [
    byYear("date", "measures", { complete: true, compare: false }),
    top("Pass or fail", "pass_fail", "measures", { aliases: { P: "Passed", F: "Failed" }, where: "pass_fail in('P', 'F')", period: "1907 to 2024" }),
  ]),
  own("city-pensions", "money", "City pensions paid", "84zg-myyk", "Retirement System", "Annually", [
    top("By group", "member_category_for_pension", "paid", { value: "sum(retirement_benefits_paid_in_tax_year)", unit: "usd", clean: "sentence", period: "2022 tax year" }),
  ]),
  own("arts-grants", "money", "Arts Commission grants, 2004 to 2016", "mxvq-mfs5", "Arts Commission", "Annually", [
    byYear("grant_fiscal_year", "in grants", { value: "sum(grant_amount)", unit: "usd", complete: true }),
    top("By category", "grant_category", "in grants", { value: "sum(grant_amount)", unit: "usd", period: "Fiscal years 2004 to 2016" }),
  ]),
  own("airport-contracts", "money", "Airport contract opportunities", "hmh3-ff63", "San Francisco International Airport", "Annually", [
    byYear("bid_date", "opportunities", { complete: true, compare: false }),
    top("By type", "contract_type", "opportunities", { period: "2009 to 2017" }),
  ]),
  own("open-bids", "money", "Open city bids", "eshn-8t3a", "Controller", "Weekly", [
    top("By category", "category", "open bids"),
    top("By department", "department", "open bids"),
  ]),
  own("dataset-use", "money", "How often city data is used", "su99-qvi4", "DataSF", "Weekly", [
    byMonth("event_time", "downloads", { value: "sum(access_count)", where: "access_type = 'download'" }),
    top("By department", "department", "downloads", { value: "sum(access_count)", where: "access_type = 'download'", date: "event_time" }),
  ]),
  own("datasets-published", "money", "City datasets by department", "y8fp-fbf5", "DataSF", "Daily", [
    top("By department", "department_or_division", "datasets", { value: "count(distinct dataset_id)", where: "publishing_status = 'Published'" }),
  ]),
  own("city-websites", "money", "City web domains", "m26n-jhf2", "Digital Services", "Daily", [
    top("By department", "department_owner", "domains"),
  ]),

  /* Streets & services */
  own("fire-incidents", "streets", "Fire Department incidents", "wr8u-xric", "Fire Department", "Daily", [
    byYear("incident_date", "incidents", { since: "2003-01-01", where: "incident_date < '2026-01-01'" }),
    top("By type", "primary_situation", "incidents", { where: "incident_date between '2025-01-01' and '2025-12-31'", period: "2025" }),
  ], "Ends in 2025. Federal reporting rules changed on Jan. 1, 2026, and the city plans a new dataset."),
  own("fire-violations", "streets", "Fire code violations", "4zuq-2cbe", "Fire Department", "Daily", [
    byYear("violation_date", "violations"),
    top("By type", "violation_item_description", "violations", { clean: "capital", date: "violation_date" }),
  ]),
  own("fire-complaints", "streets", "Fire safety complaints", "2wsq-7wmv", "Fire Department", "Daily", [
    byYear("received_date", "complaints"),
    top("By type", "complaint_item_type_description", "complaints", { clean: "capital", date: "received_date" }),
  ]),
  own("fire-permits", "streets", "Fire permits", "893e-xam6", "Fire Department", "Daily", [
    byYear("permit_application_date", "permits", { since: "2000-01-01" }),
    top("By type", "permit_type_description", "permits", { clean: "capital", date: "permit_application_date" }),
  ]),
  own("crash-victims", "streets", "People in injury crashes", "nwes-mmgh", "Public Health", "Quarterly", [
    byYear("collision_date", "people"),
    top("By injury", "victim_degree_of_injury", "people", { date: "collision_date" }),
  ]),
  own("red-light-cameras", "streets", "Red light camera tickets", "uzmr-g2uc", "SFMTA", "Monthly", [
    byMonth("month", "tickets", { value: "sum(count)", xExpr: "month" }),
    top("By intersection", "intersection", "tickets", { value: "sum(count)", date: "month" }),
  ]),
  own("scooter-citations", "streets", "Shared bike and scooter citations", "yub4-8dgt", "SFMTA", "Monthly", [
    byMonth("created_date", "citations"),
    top("By violation", "violation_type", "citations", { date: "created_date" }),
  ]),
  own("scooter-complaints", "streets", "Shared bike and scooter complaints", "24s2-n3bu", "SFMTA", "Monthly", [
    byMonth("created_date", "complaints"),
    top("By vehicle", "device_type", "complaints", { date: "created_date" }),
  ]),
  own("bike-racks", "streets", "Bike racks", "hn4j-6fx5", "SFMTA", "Weekly", [
    byYearNumber("install_yr", "racks installed", { value: "sum(racks)", where: "install_yr > 1990" }),
    top("By neighborhood", "analysis_neighborhood", "racks", { value: "sum(racks)" }),
  ]),
  own("bike-network", "streets", "Miles of bikeway", "ygmz-vaxd", "SFMTA", "Weekly", [
    top("By class", "facility_t", "miles", { value: "sum(length)", aliases: { "CLASS I": "Off-street path (Class I)", "CLASS II": "Painted lane (Class II)", "CLASS III": "Shared route (Class III)", "CLASS IV": "Separated bikeway (Class IV)" } }),
  ]),
  own("traffic-calming", "streets", "Speed humps and other traffic calming", "abhw-ffzx", "SFMTA", "Weekly", [
    byYear("install_datetime", "installed", { since: "2000-01-01" }),
    top("By type", "tc_measure", "projects"),
  ]),
  own("stop-signs", "streets", "Stop signs", "4542-gpa3", "SFMTA", "Quarterly", [
    top("By neighborhood", "analysis_neighborhood", "signs"),
  ]),
  own("parking-meters", "streets", "Parking meters", "8vzz-qzz9", "SFMTA", "Weekly", [
    top("By cap color", "cap_color", "meters", { where: "active_meter_flag = 'M'" }),
    top("By neighborhood", "analysis_neighborhood", "meters", { where: "active_meter_flag = 'M'" }),
  ], "Active meters only."),
  own("tow-zones", "streets", "Temporary tow zones", "6r5h-j298", "SFMTA", "Daily", [
    byMonth("datetimeentered", "zones"),
    top("By reason", "category", "zones", { period: "Since December 2017" }),
  ]),
  own("taxi-trips", "streets", "Taxi trips, 2022 to 2024", "m8hk-2ipk", "SFMTA", "Monthly", [
    byMonth("start_time_local", "trips"),
    top("How riders hailed", "hail_type", "trips", { clean: "capital", period: "Dec 2022 to May 2024" }),
  ]),
  own("taxi-medallions", "streets", "Taxi medallions", "yw7x-gh5g", "SFMTA", "As needed", [
    top("By status", "medallion_operational_status", "medallions"),
    top("By holder type", "medallion_holder_type", "medallions"),
  ]),
  own("mta-resolutions", "streets", "SFMTA Board street changes, 2010 to 2020", "v5uc-gana", "SFMTA", "Weekly", [
    byYear("date", "actions", { where: "date < '2021-01-01'" }),
    top("By type", "category", "actions", { clean: "capital", where: "date < '2021-01-01'", period: "2010 to 2020" }),
  ]),
  own("street-permits", "streets", "Street use permits", "b6tj-gt35", "Public Works", "Daily", [
    byYear("approved_date", "permits", { value: "count(distinct permit_number)", since: "2000-01-01" }),
    top("By type", "permit_type", "permits", { value: "count(distinct permit_number)", date: "approved_date" }),
  ], "Each permit is counted once, even if it covers several streets."),
  own("utility-digs", "streets", "Utility excavation permits", "smdf-6c45", "Public Works", "Daily", [
    top("By utility", "utility_type", "permits"),
    top("By reason", "permit_reason", "permits"),
  ], "Permits that are active or approved and haven't ended."),
  own("pavement", "streets", "Street pavement condition", "5aye-4rtt", "Public Works", "Daily", [
    top("By street type", "functional_class", "average score", { value: "avg(pci_score)", share: false, topWord: "Highest" }),
  ], "Scored from 0 (failed) to 100 (new)."),
  own("street-trees", "streets", "Street trees", "tkzw-k3nq", "Public Works", "Daily", [
    top("By species", "species", "trees"),
    top("By neighborhood", "analysis_neighborhood", "trees"),
  ]),
  own("tree-removals", "streets", "Street tree removal notices", "qrwx-q4gg", "Public Works", "Daily", [
    byMonth("posteddate", "notices"),
    top("By species", "species", "notices", { date: "posteddate" }),
  ]),
  own("trash-cans", "streets", "Public trash cans", "5buk-jp7b", "Public Works", "Daily", [
    top("By neighborhood", "analysis_neighborhood", "cans", { where: "removeddate IS NULL" }),
  ]),
  own("public-bathrooms", "streets", "Public bathrooms and water fountains", "wfq4-upmv", "Public Utilities Commission", "Monthly", [
    top("By type", "resource_type", "places", { aliases: { restroom: "Restroom", drinking_water: "Drinking water", out_of_service: "Out of service" } }),
  ]),
  own("wireless-permits", "streets", "Wireless antenna permits", "xtj2-daw9", "Public Works", "Daily", [
    byYear("permit_approval_date", "permits", { since: "2010-01-01" }),
    top("By status", "permit_status", "permits", { clean: "sentence" }),
  ]),
  own("food-trucks", "streets", "Food truck permits", "rqzj-sfat", "Public Works", "Daily", [
    top("By status", "status", "permits", { clean: "sentence" }),
  ]),
  own("entertainment-permits", "streets", "Entertainment permits", "86e8-rfem", "Entertainment Commission", "Daily", [
    top("By neighborhood", "analysis_neighborhood", "permits"),
    top("By type", "license_type", "permits"),
  ]),
  own("film-locations", "streets", "Movies and TV filmed here", "yitu-d5am", "Film Commission", "Annually", [
    byYearNumber("release_year", "locations", { since: "1990" }),
    top("Most locations", "title", "locations"),
  ], "Counts filming locations, not titles."),
  own("library-checkouts", "streets", "Library checkouts by age", "qzz6-2jup", "Public Library", "Twice a year", [
    top("By age", "age_range", "checkouts", { value: "sum(total_checkouts)", where: "age_range != 'Null'", period: "Total checkouts by active cardholders" }),
    top("By home library", "home_library_definition", "checkouts", { value: "sum(total_checkouts)", period: "Total checkouts by active cardholders" }),
  ]),
  own("public-art", "streets", "City art collection", "r7bn-7v9c", "Arts Commission", "As needed", [
    top("By neighborhood", "analysis_neighborhood", "works"),
  ]),
  own("airport-exhibitions", "streets", "SFO Museum exhibitions", "bjtz-s8v8", "San Francisco International Airport", "Annually", [
    byYear("start_date", "exhibitions", { complete: true, compare: false }),
    top("By type", "exhibition_type", "exhibitions", { period: "1981 to 2018" }),
  ]),
  own("park-facilities", "streets", "Parks facilities", "ib5c-xgwu", "Recreation and Parks", "Daily", [
    top("By type", "facility_type", "facilities"),
    top("By neighborhood", "analysis_neighborhood", "facilities"),
  ]),
  own("youth-activities", "streets", "Activities for kids and families", "8i3s-ih2a", "Children, Youth and Their Families", "Daily", [
    top("By type", "events_category", "activities"),
  ], "Current and upcoming activities listed on Our415."),
  own("gas-equipment", "streets", "Gas equipment in city buildings", "vc6r-v7av", "Environment Department", "Weekly", [
    top("By department", "department", "pieces"),
    top("By type", "equipment_type", "pieces"),
  ]),
  own("sfo-cargo", "streets", "SFO cargo", "u397-j8nr", "San Francisco International Airport", "Monthly", [
    byMonth("activity_period_start_date", "metric tons", { value: "sum(cargo_metric_tons)", xExpr: "activity_period_start_date" }),
    top("By airline", "operating_airline", "metric tons", { value: "sum(cargo_metric_tons)", date: "activity_period_start_date" }),
  ]),
  own("sfo-landings", "streets", "SFO landings", "fpux-q53t", "San Francisco International Airport", "Quarterly", [
    byMonth("activity_period_start_date", "landings", { value: "sum(landing_count)", xExpr: "activity_period_start_date" }),
    top("By airline", "operating_airline", "landings", { value: "sum(landing_count)", date: "activity_period_start_date" }),
  ]),
  own("sfo-noise-complaints", "streets", "SFO noise reports", "q3xd-hfi8", "San Francisco International Airport", "Monthly", [
    byMonth("month_start_date", "reports", { value: "sum(total_complaints)", xExpr: "month_start_date" }),
    top("By community", "community", "reports", { value: "sum(total_complaints)", date: "month_start_date" }),
  ], "One person can file many reports."),
  own("sfo-noise-airlines", "streets", "Flights over the noise limit at SFO", "5m6g-bqm4", "San Francisco International Airport", "Monthly", [
    byMonth("month_start_date", "exceedances", { value: "sum(total_noise_exceedances)", xExpr: "month_start_date" }),
    top("By airline", "airline", "exceedances", { value: "sum(total_noise_exceedances)", date: "month_start_date" }),
  ]),
  own("sfo-late-departures", "streets", "Late-night departures from SFO", "855n-xpnm", "San Francisco International Airport", "Monthly", [
    byMonth("actual_date_time", "departures"),
    top("By airline", "airline", "departures", { date: "actual_date_time" }),
  ], "Flights that left between 1 and 5 a.m."),
  own("sfo-ground-trips", "streets", "Taxi, ride-hail and shuttle trips at SFO", "e3x5-4br3", "San Francisco International Airport", "Monthly", [
    byMonth("month", "trips", { value: "sum(revenue_trip_count)", xExpr: "month" }),
    top("By type", "permit_type", "trips", { value: "sum(revenue_trip_count)", date: "month" }),
  ]),
  own("sfo-engine-tests", "streets", "Night engine tests at SFO", "aqb8-9r2r", "San Francisco International Airport", "Monthly", [
    byMonth("month_start_date", "tests", { value: "sum(number_of_power_run_ups)", xExpr: "month_start_date" }),
    top("By airline", "airline", "tests", { value: "sum(number_of_power_run_ups)", date: "month_start_date" }),
  ]),
  own("sfo-aircraft", "streets", "Aircraft seen at SFO", "u7dr-xm3v", "San Francisco International Airport", "Monthly", [
    top("By model", "aircraft_model", "aircraft"),
  ]),
]
