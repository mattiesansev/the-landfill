import { useEffect } from "react";
import SaekSankey from "./saek/SaekSankey";
import { FLOW, TOTAL } from "./saek/saekData";

const rows = [];
const addRows = (node, depth = 0) => {
  rows.push({ ...node, depth });
  (node.children || []).forEach((child) => addRows(child, depth + 1));
};
addRows(FLOW);

// Unlisted draft: reachable only by URL, and search engines are told to skip it.
const SaekReport = () => {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <div className="saek-page">
      <p className="saek-draft">Work in progress</p>
      <h1>What happened after a sexual assault evidence kit was collected in San Francisco</h1>
      <p>
        This chart follows {TOTAL} cases from January through June 2026. Wider bands mean more cases.
      </p>
      <SaekSankey />
      <p className="saek-note">
        "No arrest recorded" and "No conviction recorded" mean our data does not list one. Cases can
        still change.
      </p>
      <details>
        <summary>See the numbers as a table</summary>
        <table>
          <thead>
            <tr><th>Outcome</th><th>Cases</th><th>Share of all cases</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td style={{ paddingLeft: r.depth * 18 }}>{r.label}</td>
                <td>{r.value}</td>
                <td>{((r.value / TOTAL) * 100).toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <p className="saek-note">
        Sources:{" "}
        <a href="https://www.sanfranciscopolice.org/semi-annual-report-police-commission-sexual-assault-evidence-11">
          SFPD evidence kit report
        </a>
        ;{" "}
        <a href="https://data.sf.gov/Public-Safety/District-Attorney-Cases-Prosecuted/dcjk-vw8q/about_data">
          District Attorney cases prosecuted
        </a>
        ; San Francisco Superior Court criminal portal.
      </p>
    </div>
  );
};

export default SaekReport;
