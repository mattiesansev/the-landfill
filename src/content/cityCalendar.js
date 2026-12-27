// Every date on the /calendar page. The page, the dial and the lists are all generated from this file.
//
// Only add dates that appear in an official document or a news report, and link it in `source`.
// `more` lists further sources, and `act.source` is the page behind the "how to take part" text.
//   status "set"       the date itself is published
//   status "expected"  no 2027 date is published yet; the timing is estimated and `basis` says from what
//
// Dates are San Francisco calendar dates, written YYYY-MM-DD.

export const CHECKED_ON = "2026-12-26" // last time these dates were compared with their sources

// The rings of the dial, from the outside in. Colors are the shared chart colors.
export const TRACKS = [
  { id: "elections", label: "Elections", color: "var(--chart-4)" },
  { id: "money", label: "Budget & taxes", color: "var(--chart-3)" },
  { id: "board", label: "Board of Supervisors", color: "var(--chart-1)" },
  { id: "agencies", label: "Transit, schools & planning", color: "var(--chart-2)" },
]

// Opens a PDF at a page, counting from the first page of the file.
const at = (source, page) => ({ ...source, url: `${source.url}#page=${page}` })

const SOURCES = {
  boardComment: {
    label: "Board rules on public comment",
    url: "https://media.api.sf.gov/documents/bag121526_agenda.pdf",
  },
  boardInfo: {
    label: "Board of Supervisors meeting information",
    url: "https://www.sf.gov/board-of-supervisors-meeting-information",
  },
  schoolComment: {
    label: "SFUSD public comment rules",
    url: "https://www.sfusd.edu/about-sfusd/board-education/public-comment-protocols",
  },
  handbook: {
    label: "Board of Supervisors Legislative Process Handbook",
    url: "https://www.sfbos.org/sites/default/files/Leg_Handbook.pdf",
  },
  boardSchedule: {
    label: "Board of Supervisors minutes, Dec. 10, 2026 (Motion M26-125)",
    url: "https://media.api.sf.gov/documents/bag121026_minutes.pdf",
  },
  boardProposedSchedule: {
    label: "2027 Board meeting schedule",
    url: "https://media.api.sf.gov/documents/bag_120826_261309_item59.pdf",
  },
  boardDec15: {
    label: "Board of Supervisors minutes, Dec. 15, 2026",
    url: "https://media.api.sf.gov/documents/bag121526_minutes.pdf",
  },
  futureElections: {
    label: "Department of Elections, future elections",
    url: "https://www.sf.gov/future",
  },
  retirement: {
    label: "Department of Elections, 2027 Retirement Board Election",
    url: "https://www.sf.gov/2027-retirement-board-election",
  },
  missionLocalBudget: {
    label: "Mission Local, Dec. 8, 2026",
    url: "https://missionlocal.org/2026/12/san-francisco-budget-deficit-millions-mayor-department-instructions/",
  },
  budget2026: {
    label: "2026 budget hearing calendar",
    url: "https://media.api.sf.gov/documents/FY2026-2027_Budget_Hearing_Calendar.pdf",
  },
  propertyTax: {
    label: "Treasurer & Tax Collector, secured property taxes",
    url: "https://sftreasurer.org/property/secured-property-taxes",
  },
  transitTax: {
    label: "SF County Transportation Authority",
    url: "https://www.sfcta.org/blogs/bay-area-voters-approve-transit-funding-measures",
  },
  sfmta: {
    label: "SFMTA 2027 meeting dates, adopted Dec. 1, 2026",
    url: "https://www.sfmta.com/reports/12-1-26-mtab-item-104-2027-mtab-meeting-schedule",
  },
  schools: {
    label: "SFUSD board meeting calendar",
    url: "https://www.sfusd.edu/about-sfusd/board-education/board-meeting-calendar-and-agendas",
  },
  schoolBoard: {
    label: "SFUSD, Board of Education",
    url: "https://www.sfusd.edu/about-sfusd/board-education",
  },
  transitBoard: {
    label: "SFMTA Board of Directors",
    url: "https://www.sfmta.com/units/board-directors",
  },
  planningCommission: {
    label: "About the Planning Commission",
    url: "https://sfplanning.org/planning-commission",
  },
  planning: {
    label: "Planning Commission hearings",
    url: "https://sfplanning.org/hearings-cpc-list",
  },
}

// Moments worth knowing about. `end` turns one into a period.
//   key   one of the few biggest dates of the year
//   act   what a resident can do: "speak", "watch", "vote" or "pay". Leave it out if there is nothing to do.
//   topics  ids from TOPICS
//   body    id from MEETINGS, if it happens at that body's regular meeting. It takes its time and place from there.
//   time, place  only if a source gives them
export const EVENTS = [
  {
    date: "2026-12-16",
    end: "2027-01-07",
    track: "board",
    title: "Board winter recess",
    detail: "No regular Board meetings until the new supervisors are sworn in.",
    status: "set",
    quiet: true,
    source: {
      label: "Board of Supervisors",
      url: "https://www.sf.gov/departments--board-supervisors",
    },
  },
  {
    date: "2027-01-08",
    track: "board",
    title: "Two new supervisors take office",
    topics: ["board"],
    time: "Noon",
    key: true,
    act: {
      kind: "watch",
      text: "It streams live on SFGovTV.",
      source: SOURCES.boardInfo,
    },
    detail:
      "Gary McCoy and Theo Ellington join the Board at noon, replacing Rafael Mandelman and Shamann Walton. Mandelman was Board president, so the Board also needs a new one.",
    status: "set",
    source: at(SOURCES.boardDec15, 33),
  },
  {
    date: "2027-01-11",
    end: "2027-01-29",
    track: "elections",
    title: "Retirement Board election",
    topics: ["elections"],
    place: "By mail, or City Hall, Room 48",
    act: {
      kind: "vote",
      text: "Only for members of the city pension system. Mail your ballot or drop it off at City Hall, Room 48.",
    },
    detail:
      "City workers and retirees in the pension system pick one board member. Ballots are due by 5 p.m. on January 29.",
    status: "set",
    source: SOURCES.retirement,
  },
  {
    date: "2027-01-12",
    track: "board",
    title: "First regular Board vote of 2027",
    topics: ["board", "housing"],
    body: "board",
    act: {
      kind: "speak",
      text: "Go to City Hall or call in, and speak for about two minutes during general public comment. The Board won't take comments on laws that already had a committee hearing.",
      source: at(SOURCES.boardComment, 24),
    },
    detail:
      "Ordinances that passed a first vote on December 15 need a second one. They include a $30,000 minimum penalty for misrepresenting tenant information to the city.",
    status: "expected",
    basis: "The meeting date is set, but its agenda isn't out yet, so these items could move.",
    source: at(SOURCES.boardDec15, 21),
    more: [at(SOURCES.boardProposedSchedule, 4)],
  },
  {
    date: "2027-01-26",
    track: "board",
    title: "Supervisors question the mayor",
    topics: ["board"],
    time: "2 p.m.",
    place: "City Hall, Room 250",
    act: {
      kind: "watch",
      text: "It streams live on SFGovTV. The meeting starts at 2 p.m.",
      source: SOURCES.boardInfo,
    },
    detail: "The mayor's monthly appearance at the Board. Districts 5 to 8 can submit questions.",
    status: "set",
    source: at(SOURCES.boardProposedSchedule, 4),
  },
  {
    date: "2027-02-01",
    track: "money",
    title: "Property tax: second half is due",
    topics: ["budget"],
    act: {
      kind: "pay",
      text: "Homeowners pay the Treasurer & Tax Collector.",
    },
    detail: "The second installment for 2026-27. It turns late, with a 10% penalty, after April 10.",
    status: "set",
    source: SOURCES.propertyTax,
  },
  {
    date: "2027-02-02",
    track: "board",
    title: "Hearing on a Pier 70 special tax district",
    topics: ["budget"],
    time: "3 p.m.",
    place: "City Hall, Room 250",
    act: {
      kind: "speak",
      text: "Give your view on this tax at City Hall, Room 250, or call in.",
      source: at(SOURCES.boardComment, 2),
    },
    detail: "Public hearing before the full Board at 3 p.m. on a services tax for the Pier 70 historic core.",
    status: "set",
    source: at(SOURCES.boardDec15, 14),
  },
  {
    date: "2027-02-02",
    track: "agencies",
    title: "Early version of the school assignment plan",
    topics: ["schools"],
    place: "Usually 555 Franklin Street",
    act: {
      kind: "speak",
      text: "Fill out a speaker card before the item is called.",
      source: SOURCES.schoolComment,
    },
    detail: "The Board of Education holds a study session on the design, a mock-up of the new system and what families said.",
    status: "set",
    source: SOURCES.schools,
  },
  {
    date: "2027-02-22",
    track: "money",
    title: "City departments hand in their budgets",
    topics: ["budget"],
    key: true,
    detail:
      "The mayor's office asked for $100 million in cuts starting next year and $200 million starting in 2028, to close a two-year gap of $386 million.",
    status: "set",
    source: SOURCES.missionLocalBudget,
  },
  {
    date: "2027-02-23",
    track: "agencies",
    title: "Deadline for school staffing changes",
    topics: ["schools"],
    body: "schools",
    detail: "Last Board of Education meeting to act on staffing changes tied to program shifts for 2027-28.",
    status: "set",
    source: SOURCES.schools,
  },
  {
    date: "2027-03-01",
    track: "money",
    title: "Tax cut on big property sales begins",
    topics: ["budget", "housing"],
    detail:
      "The transfer tax drops from 5.5% to 3.5% on sales of $10 million or more, and from 6% to 4% at $25 million. Single-family homes don't get the cut. The Board passed it 9 to 2 on December 15.",
    status: "set",
    source: at(SOURCES.boardDec15, 9),
  },
  {
    date: "2027-03-16",
    track: "agencies",
    title: "Near-final school assignment plan",
    topics: ["schools"],
    place: "Usually 555 Franklin Street",
    act: {
      kind: "speak",
      text: "Fill out a speaker card before the item is called.",
      source: SOURCES.schoolComment,
    },
    detail: "The Board of Education holds a study session on the proposal it is due to vote on in April.",
    status: "set",
    source: SOURCES.schools,
  },
  {
    date: "2027-03-29",
    end: "2027-04-02",
    track: "board",
    title: "Board spring recess",
    detail: "No Board or committee meetings.",
    status: "set",
    quiet: true,
    source: at(SOURCES.boardSchedule, 24),
  },
  {
    date: "2027-03-31",
    track: "money",
    title: "Updated deficit forecast",
    topics: ["budget"],
    detail: "The city revises its five-year financial plan. It shows whether the $386 million gap grew or shrank.",
    status: "expected",
    basis: "Last year's update came out on March 31.",
    source: at(SOURCES.budget2026, 1),
    more: [SOURCES.missionLocalBudget],
  },
  {
    date: "2027-04-01",
    track: "money",
    title: "Sales tax goes up by 1 percentage point",
    topics: ["budget", "transit"],
    detail: "Voters approved it in November to pay for public transit.",
    status: "set",
    source: SOURCES.transitTax,
  },
  {
    date: "2027-04-10",
    track: "money",
    title: "Last day to pay property tax without a penalty",
    topics: ["budget"],
    act: {
      kind: "pay",
      text: "Homeowners pay the Treasurer & Tax Collector.",
    },
    detail: "April 10 is a Saturday this year. Check with the Tax Collector before counting on extra time.",
    status: "set",
    source: SOURCES.propertyTax,
  },
  {
    date: "2027-04-13",
    track: "agencies",
    title: "Vote on how students are assigned to schools",
    topics: ["schools"],
    body: "schools",
    key: true,
    act: {
      kind: "speak",
      text: "Fill out a speaker card before the item is called, or watch on Zoom.",
      source: SOURCES.schoolComment,
    },
    detail: "The Board of Education is due to vote on the final student assignment policy.",
    status: "set",
    source: SOURCES.schools,
  },
  {
    date: "2027-06-01",
    track: "money",
    title: "Mayor proposes the city budget",
    topics: ["budget"],
    key: true,
    detail: "The mayor's plan goes to the Board of Supervisors, which then has two months to change and pass it.",
    status: "set",
    source: SOURCES.missionLocalBudget,
    more: [at(SOURCES.budget2026, 4)],
  },
  {
    date: "2027-06-09",
    end: "2027-06-25",
    track: "money",
    title: "Budget hearings",
    topics: ["budget"],
    place: "Last year: City Hall, Room 250",
    key: true,
    act: {
      kind: "speak",
      text: "Tell supervisors what to fund or cut. Last year one full day was set aside for public comment.",
    },
    detail: "Supervisors go through the budget department by department, with a day set aside for public comment.",
    status: "expected",
    basis: "Last year's hearings ran June 10 to 25.",
    source: at(SOURCES.budget2026, 3),
  },
  {
    date: "2027-06-22",
    track: "agencies",
    title: "Vote on the school district budget",
    topics: ["schools"],
    body: "schools",
    act: {
      kind: "speak",
      text: "Fill out a speaker card before the item is called, or watch on Zoom.",
      source: SOURCES.schoolComment,
    },
    detail: "Second reading and vote at the Board of Education.",
    status: "set",
    source: SOURCES.schools,
  },
  {
    date: "2027-07-20",
    track: "money",
    title: "First Board vote on the city budget",
    topics: ["budget", "board"],
    body: "board",
    detail: "The full Board takes the first of two votes.",
    status: "expected",
    basis: "Last year's vote was on the third Tuesday of July.",
    source: at(SOURCES.budget2026, 4),
  },
  {
    date: "2027-07-27",
    track: "money",
    title: "Final Board vote on the city budget",
    topics: ["budget", "board"],
    body: "board",
    key: true,
    act: {
      kind: "watch",
      text: "It streams live on SFGovTV. To speak about the budget, go to the June hearings.",
      source: SOURCES.boardInfo,
    },
    detail: "The last regular Board meeting before the summer recess.",
    status: "expected",
    basis: "Last year's vote was on the last Tuesday of July.",
    source: at(SOURCES.budget2026, 4),
    more: [at(SOURCES.boardSchedule, 24)],
  },
  {
    date: "2027-08-02",
    end: "2027-08-31",
    track: "board",
    title: "Board summer recess",
    detail: "No Board or committee meetings. The full Board is back on September 7.",
    status: "set",
    quiet: true,
    source: at(SOURCES.boardSchedule, 24),
  },
  {
    date: "2027-12-20",
    end: "2027-12-31",
    track: "board",
    title: "Board winter recess",
    detail: "No Board or committee meetings until January 3, 2028.",
    status: "set",
    quiet: true,
    source: at(SOURCES.boardSchedule, 24),
  },
]

// Regular meetings, drawn as small ticks on the dial.
const days = (year, months) =>
  Object.entries(months).flatMap(([month, list]) =>
    list.map((day) => `${year}-${month}-${String(day).padStart(2, "0")}`),
  )

// `time`, `place` and `join` describe a usual meeting.
export const MEETINGS = [
  {
    id: "board",
    topics: ["board"],
    time: "2 p.m.",
    place: "City Hall, Room 250",
    join: "Speak in person or call in, or watch on SFGovTV. Laws that already had a committee hearing aren't open for comment.",
    track: "board",
    name: "Board of Supervisors",
    source: at(SOURCES.boardSchedule, 24),
    more: [at(SOURCES.boardComment, 2)],
    dates: days(2027, {
      "01": [12, 26], "02": [2, 9, 23], "03": [2, 16, 23], "04": [6, 13, 20, 27],
      "05": [4, 11, 18, 25], "06": [8, 15, 22, 29], "07": [13, 20, 27], "09": [7, 14, 21, 28],
      "10": [5, 19, 26], "11": [2, 9, 16, 30], "12": [7, 14],
    }),
  },
  {
    id: "sfmta",
    topics: ["transit"],
    time: "1 p.m.",
    place: "City Hall, Room 400",
    join: "Open to the public. The agenda explains how to comment.",
    track: "agencies",
    name: "SFMTA (Muni and streets)",
    source: SOURCES.sfmta,
    dates: days(2027, {
      "01": [19], "02": [2, 16], "03": [2, 16], "04": [6, 20], "05": [4, 18], "06": [1, 15],
      "07": [20], "08": [3], "09": [7, 21], "10": [5, 19], "11": [2, 16], "12": [7],
    }),
  },
  {
    id: "schools",
    topics: ["schools"],
    time: "6:30 p.m.",
    place: "555 Franklin Street",
    join: "Fill out a speaker card in person, or watch on Zoom.",
    track: "agencies",
    name: "Board of Education",
    source: SOURCES.schools,
    more: [SOURCES.schoolComment],
    dates: days(2027, {
      "01": [12, 26], "02": [9, 23], "03": [9, 23], "04": [13, 27], "05": [11, 25], "06": [8, 22],
      "07": [20], "08": [10, 24], "09": [14, 28], "10": [12, 26], "11": [16, 30], "12": [14],
    }),
  },
  {
    id: "planning",
    topics: ["housing"],
    time: "Noon",
    place: "City Hall, Room 400",
    join: "Comment in person only, or watch on SFGovTV.",
    track: "agencies",
    name: "Planning Commission",
    source: SOURCES.planning,
    dates: days(2027, {
      "01": [7, 14, 21, 28], "02": [4, 11, 18, 25], "03": [4, 11, 18, 25], "04": [1, 8, 15, 22],
      "05": [6, 13, 20, 27], "06": [3, 10, 17, 24], "07": [1, 8, 15, 22], "09": [2, 9, 16, 23, 30],
      "10": [7, 14, 21, 28], "11": [4, 18], "12": [2, 9, 16],
    }),
  },
]

// Elections too far out for the dial.
export const NEXT_ELECTIONS = [
  {
    date: "2028-03-07",
    title: "Presidential primary",
    detail: "Congress, state Legislature, party committees and local ballot measures.",
    source: SOURCES.futureElections,
  },
  {
    date: "2028-11-07",
    title: "General election",
    detail:
      "Mayor, city attorney, district attorney, sheriff, treasurer, and supervisors in Districts 1, 3, 5, 7, 9 and 11.",
    source: SOURCES.futureElections,
  },
]

// The usual week when the Board is in session. Committees are where most legislation gets its public hearing.
export const WEEK = [
  {
    day: "Monday",
    items: [
      { time: "10 a.m.", name: "Rules Committee", track: "board", source: SOURCES.boardInfo },
      { time: "1:30 p.m.", name: "Land Use and Transportation Committee", track: "board", source: SOURCES.boardInfo },
    ],
  },
  {
    day: "Tuesday",
    items: [
      { time: "1 p.m.", name: "SFMTA Board", note: "1st and 3rd weeks", track: "agencies", source: SOURCES.sfmta },
      { time: "2 p.m.", name: "Full Board of Supervisors", track: "board", main: true, source: SOURCES.boardInfo },
      { time: "6:30 p.m.", name: "Board of Education", note: "2nd and 4th weeks", track: "agencies", source: SOURCES.schools },
    ],
  },
  {
    day: "Wednesday",
    items: [
      { time: "10 a.m.", name: "Budget and Finance Committee", track: "board", source: SOURCES.boardInfo },
      { time: "1:30 p.m.", name: "Budget and Appropriations Committee", track: "board", source: SOURCES.boardInfo },
    ],
  },
  {
    day: "Thursday",
    items: [
      { time: "10 a.m.", name: "Government Audit and Oversight Committee", note: "1st and 3rd weeks", track: "board", source: SOURCES.boardInfo },
      { time: "10 a.m.", name: "Public Safety and Neighborhood Services Committee", note: "2nd and 4th weeks", track: "board", source: SOURCES.boardInfo },
      { time: "Noon", name: "Planning Commission", track: "agencies", source: SOURCES.planning },
    ],
  },
]

// Decisions to follow from start to finish. Steps run in order; one without a date shows `when` instead.
//   speak: true   residents can comment at this step
export const DECISIONS = [
  {
    id: "schools",
    question: "How should students be assigned to public schools?",
    about: "The Board of Education is rewriting the policy that decides which school a child can attend.",
    advice: "Speak on February 2 or March 16, before the final proposal is written. April 13 is the vote itself.",
    source: SOURCES.schoolComment,
    steps: [
      { date: "2026-10-13", title: "Direction set", detail: "Scheduled vote on the overall approach", source: SOURCES.schools },
      { date: "2027-02-02", title: "Early version", detail: "Study session on the design and community feedback", speak: true, source: SOURCES.schools },
      { date: "2027-03-16", title: "Near-final proposal", detail: "Study session", speak: true, source: SOURCES.schools },
      { date: "2027-04-13", title: "Final vote", detail: "Regular board meeting", speak: true, source: SOURCES.schools },
    ],
  },
  {
    id: "budget",
    question: "What will the city cut to close a $386 million gap?",
    about: "The mayor writes the budget. The Board of Supervisors can change it, and has to pass it by the end of July.",
    advice: "Speak at the June hearings, before the Board votes on the budget in July.",
    source: SOURCES.missionLocalBudget,
    more: [at(SOURCES.budget2026, 4)],
    steps: [
      { done: true, when: "Early December", title: "Mayor asks for cuts", detail: "$100 million starting next year", source: SOURCES.missionLocalBudget },
      { date: "2027-02-22", title: "Departments reply", detail: "Each hands in its budget plan", source: SOURCES.missionLocalBudget },
      { date: "2027-06-01", title: "Mayor's proposal", detail: "The full budget goes public", source: SOURCES.missionLocalBudget },
      { date: "2027-06-09", end: "2027-06-25", title: "Board hearings", detail: "Includes public comment", speak: true, expected: true, source: at(SOURCES.budget2026, 3) },
      { date: "2027-07-27", title: "Final Board vote", detail: "Second of two votes", expected: true, source: at(SOURCES.budget2026, 4) },
    ],
  },
  {
    id: "law",
    question: "Should misleading the city about tenants cost at least $30,000?",
    about:
      "A proposed law sets a $30,000 minimum penalty for misrepresenting certain tenant information. It is a good example of how most city laws get made.",
    advice:
      "The time to speak on a law is its committee hearing. The full Board won't take comments on it again, so this one has passed that point.",
    source: at(SOURCES.boardDec15, 21),
    more: [at(SOURCES.boardComment, 2)],
    steps: [
      { date: "2026-12-14", title: "Committee hearing", detail: "Land Use and Transportation Committee", speak: true, source: at(SOURCES.boardDec15, 21) },
      { date: "2026-12-15", title: "First Board vote", detail: "Passed 7 to 0, with 4 absent", source: at(SOURCES.boardDec15, 21) },
      { date: "2027-01-12", title: "Second Board vote", detail: "Needs six votes again", expected: true, source: at(SOURCES.boardProposedSchedule, 4), more: [at(SOURCES.handbook, 7)] },
      { when: "Within 10 days", title: "Mayor decides", detail: "Sign it, veto it or let it pass", source: at(SOURCES.handbook, 7) },
      { when: "About 30 days later", title: "Takes effect", detail: "If the mayor approves", source: at(SOURCES.handbook, 7) },
    ],
  },
]

// Subjects readers can browse by. `who` and `what` say which body decides; `say` is where a resident gets heard.
export const TOPICS = [
  {
    id: "transit",
    label: "Muni & streets",
    who: "SFMTA Board of Directors",
    what: "Seven directors, appointed by the mayor. They set policy and approve the budget for Muni, parking, taxis, biking and walking.",
    say: "Its meetings are open to the public. Each agenda explains how to comment.",
    source: SOURCES.transitBoard,
  },
  {
    id: "schools",
    label: "Schools",
    who: "Board of Education",
    what: "Seven members, elected citywide. They set policy for the public schools and pass the school district's budget, which is separate from the city's.",
    say: "Fill out a speaker card at the meeting, before your item is called.",
    source: SOURCES.schoolBoard,
    more: [SOURCES.schoolComment],
  },
  {
    id: "housing",
    label: "Housing & building",
    who: "Planning Commission",
    what: "Seven members, appointed by the mayor and the Board president. They hold weekly hearings and approve permits that fall under the city's Planning Code. The Board of Supervisors passes housing laws.",
    say: "Comment in person at a Planning Commission hearing.",
    source: SOURCES.planningCommission,
    more: [SOURCES.planning],
  },
  {
    id: "budget",
    label: "Budget & taxes",
    who: "The mayor, then the Board of Supervisors",
    what: "The mayor proposes a budget by June 1. The Board can change it, and has to pass it by the end of July.",
    say: "Speak at the June budget hearings, before the Board votes.",
    source: SOURCES.missionLocalBudget,
    more: [at(SOURCES.budget2026, 4)],
  },
  {
    id: "board",
    label: "City laws",
    who: "Board of Supervisors",
    what: "Eleven members, one per district. A city law needs two Board votes, then goes to the mayor.",
    say: "Speak at the law's committee hearing. The full Board won't take comments on it again.",
    source: at(SOURCES.handbook, 7),
    more: [at(SOURCES.boardComment, 2)],
  },
  {
    id: "elections",
    label: "Elections",
    who: "Voters",
    what: "The next citywide election is the presidential primary on March 7, 2028. The mayor's race is that November.",
    say: "Only city pension members can vote in January's Retirement Board election.",
    source: SOURCES.futureElections,
    more: [SOURCES.retirement],
  },
]
