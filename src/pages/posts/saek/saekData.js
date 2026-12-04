// Totals only, from "SAEK 2026 Data.xlsx". Keep case numbers, dates and
// investigator names out of this file: it ships to every visitor's browser.
// Includes one case number that appears on two rows (both inactive).
export const TOTAL = 157;

// Each node's children add up to the node, except that a node with no
// children is an endpoint. Children are drawn top to bottom in this order.
export const FLOW = {
  id: "all", label: "All cases", value: TOTAL, color: "#4a5568",
  children: [
    {
      id: "cleared", label: "Cleared", value: 20, color: "#0f9d76",
      children: [
        {
          id: "arrest", label: "Arrest", value: 8, color: "#0f9d76",
          children: [
            // The 2 comes from the Statistics tab; the case rows do not say which arrests.
            { id: "convicted", label: "Conviction", value: 2, color: "#0f9d76" },
            { id: "noconviction", label: "No conviction recorded", value: 6, color: "#8a8f98" },
          ],
        },
        { id: "noarrest", label: "No arrest recorded", value: 12, color: "#8a8f98" },
      ],
    },
    { id: "open", label: "Open", value: 14, color: "#2a78d6" },
    { id: "inactive", label: "Inactive", value: 123, color: "#8a8f98" },
  ],
};
