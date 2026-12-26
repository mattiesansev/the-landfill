// Totals only, from the "SAEK 2021 - 2026" and "Sankey Statistics" tabs of the
// shared "SAEK 2026 Data" sheet (January - June 2026 rows, read Dec 25, 2026).
// Keep case numbers, dates and investigator names out of this file: it ships to
// every visitor's browser.
//
// To confirm before publishing:
// - Arrests: the summary and its case list say 10, but 11 case rows say "Arrest".
// - Motions to revoke: the case list has 3, but the summary counts 2. Only 3 makes
//   the District Attorney outcomes add up to 10 arrests.
export const TOTAL = 170;

// Each node's children add up to the node, except that a node with no
// children is an endpoint. Children are drawn top to bottom in this order.
export const FLOW = {
  id: "all", label: "All kits", value: TOTAL, color: "#4c5148",
  children: [
    {
      id: "cleared", label: "Cleared", value: 24, color: "#377d11",
      children: [
        {
          id: "arrest", label: "Arrest", value: 10, color: "#377d11",
          children: [
            { id: "charged", label: "Charges filed", value: 3, color: "#377d11" },
            { id: "revoke", label: "Motion to revoke", value: 3, color: "#0787cc" },
            { id: "discharged", label: "Discharged", value: 4, color: "#8a8f98" },
          ],
        },
        { id: "noarrest", label: "No arrest recorded", value: 14, color: "#8a8f98" },
      ],
    },
    { id: "open", label: "Open", value: 14, color: "#0787cc" },
    { id: "inactive", label: "Inactive", value: 132, color: "#8a8f98" },
  ],
};

// Kits received and arrests by year of incident. Copied from the team's Datawrapper
// chart (datawrapper.dwcdn.net/T2tFB/3/). The chart and its CSV download both use this.
export const ARRESTS_BY_YEAR = [
  { label: "2020", part: 20, total: 180 },
  { label: "2021", part: 13, total: 251 },
  { label: "2022", part: 21, total: 296 },
  { label: "2023", part: 20, total: 299 },
  { label: "2024", part: 29, total: 308 },
  { label: "2025", part: 35, total: 333 },
];

// Kits received and "Charges Filed" records by year of incident, matched by case number
// between SFPD's kit reports and the DA's "Actions Taken on Arrests Presented" dataset
// (data.sf.gov/d/czsm-3ei3, data as of Dec 21, 2026). The team's Datawrapper table
// (y6OHN) used the same counts but divided every year by all six years of kits.
//
// To confirm before publishing: both by-year charts count records, not unique kits.
// Unique kits would be 20, 13, 21, 19, 25, 26 arrested and 12, 8, 13, 13, 14, 15 charged.
export const CHARGES_BY_YEAR = [
  { label: "2020", part: 12, total: 180 },
  { label: "2021", part: 8, total: 251 },
  { label: "2022", part: 13, total: 296 },
  { label: "2023", part: 14, total: 299 },
  { label: "2024", part: 15, total: 308 },
  { label: "2025", part: 22, total: 333 },
];
