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
