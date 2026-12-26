import { useEffect } from "react";
import { authors } from "../../authors/authors";
import RoundupArticleLayout from "./monthlyRoundup/RoundupArticleLayout";
import SaekSankey from "./saek/SaekSankey";
import CountBars from "./saek/CountBars";
import { ARRESTS_BY_YEAR, CHARGES_BY_YEAR, TOTAL } from "./saek/saekData";

const sum = (rows, key) => rows.reduce((n, r) => n + r[key], 0);
const rate = (part, total) => `${((part / total) * 100).toFixed(1)}%`;
const csvHref = (lines) => `data:text/csv;charset=utf-8,${encodeURIComponent(lines.join("\n"))}`;

const ARRESTS_CSV = csvHref([
  "Year of incident,Rape kits,Arrests",
  ...ARRESTS_BY_YEAR.map((r) => `${r.label},${r.total},${r.part}`),
]);

// Arrests and charges as a share of each year's own kits, with all years last.
const RATES = ARRESTS_BY_YEAR.map((r, i) => ({
  label: r.label, kits: r.total, arrests: r.part, charges: CHARGES_BY_YEAR[i].part,
}));
const ALL_YEARS = {
  label: "All years", kits: sum(RATES, "kits"), arrests: sum(RATES, "arrests"), charges: sum(RATES, "charges"),
};
const RATES_CSV = csvHref([
  "Year of incident,Rape kits,Arrests,Charges filed,Arrest rate,Charge rate",
  ...[...RATES, ALL_YEARS].map((r) =>
    [r.label, r.kits, r.arrests, r.charges, rate(r.arrests, r.kits), rate(r.charges, r.kits)].join(",")),
]);

const RateRow = ({ row }) => (
  <tr>
    <th scope="row">{row.label}</th>
    <td>{rate(row.arrests, row.kits)}</td>
    <td>{rate(row.charges, row.kits)}</td>
  </tr>
);

const KitCaption = ({ note, csv, csvName }) => (
  <figcaption>
    {note}{" "}
    <a href={csv} download={csvName}>
      Download the data (CSV)
    </a>
    . Sources:{" "}
    <a href="https://www.sanfranciscopolice.org/sexual-assault-evidence-kit-saek-reports" target="_blank" rel="noopener noreferrer">
      SFPD evidence kit reports
    </a>
    ;{" "}
    <a href="https://data.sf.gov/d/czsm-3ei3" target="_blank" rel="noopener noreferrer">
      District Attorney actions on arrests
    </a>
    .
  </figcaption>
);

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
      <div className="saek-draft">Draft: not published</div>
      <RoundupArticleLayout
        title="SFPD faces scrutiny over sexual assault cases, promise reforms"
        subtitle="An analysis by the Bay Area Data Dump found 8% of cases from 2020 - 2025 led to an arrest."
        authors={[authors.destiny]}
      >
        <p>
          This past summer, the San Francisco Standard{" "}
          <a href="https://sfstandard.com/2026/07/20/sfpd-rape-kit-investigation/" target="_blank" rel="noopener noreferrer">
            published an investigation
          </a>{" "}
          into SFPD’s handling of sexual assault cases. According to data reviewed by the Standard,
          SFPD only cleared 14% of all sexual assault cases in 2025, one of the lowest clearance
          rates in the state.
        </p>
        <p>
          In response to the Standard’s reporting, Supervisor Myrna Melgar called a hearing to
          address the issues with SFPD’s handling of sexual assault cases and how it needs to change
          to support survivors.
        </p>
        <p>
          “We’ve read troubling stories about the experiences of survivors,” said Melgar in her
          opening remarks, “who courageously filed police reports, followed every step a victim is
          encouraged to take and were still left without any clear path to justice”.
        </p>

        <div className="subtitle">Mayor’s Office of Victim’s Rights Recommendations</div>
        <p>
          Ivy Lee, the Director of the Mayor’s Office of Victims’ Rights, started off the hearing.
          Lee choked up as she introduced herself and her office, however she remained steadfast in
          her recommendations on improving SFPD’s response to sexual assault.
        </p>
        <p>
          Her recommendations leaned heavily on properly training Special Victim’s Unit (SVU)
          investigators and patrol officers, through trauma informed avenues. Lee also emphasized
          frequent and concise communication with victims about cases as time passes. An annual
          review from independent sources, which is already done in many major cities, was also
          recommended as a tool to keep law enforcement accountable to survivors.
        </p>
        <p>
          Finally, Lee recommended a checklist every officer must go through before a case can be
          marked as inactive and shelved, ensuring that every step was taken to get the case to a
          prosecutor’s desk.
        </p>
        <p>
          “I know for many people in this chamber this is personal, this is not theoretical…”, Lee
          said as she closed out her recommendations, “and that is why we must get this right”.
        </p>

        <div className="subtitle">SFPD Promises Case Reform</div>
        <p>
          In accordance with Lee’s recommendations, SVU Captain William Toomey outlined four areas
          of change. From specialized training to staffing to communication and transparency, Toomey
          made big promises, most of which are set to be implemented in 2027. Funding, however, will
          be a major constraint.
        </p>
        <p>
          When asked about constraints, SFPD Assistant Chief Nicole Jones said that funding will be a
          major roadblock in getting these reforms implemented but she said, “we’ll do everything we
          can to get this moving”.
        </p>
        <p>
          Despite their promises of reform, Toomey and Jones both failed to address inactive cases,
          which make up the lion’s share of sexual assault cases. Inactive cases may have fragments
          of evidence – victim testimony, an identified suspect, a DNA match – which may be
          compelling evidence but is not enough for an arrest according to Toomey.
        </p>
        <p>State law disagrees.</p>

        <div className="subtitle">Probable Cause, Defined</div>
        <p>
          Under state law, a sexual assault case can be taken directly to a prosecutor based solely
          off a victim’s testimony serving as probable cause. Probable cause establishes that a crime
          has been committed and there’s evidence.
        </p>
        <p>
          In San Francisco, cases with enough evidence to establish probable cause may never make it
          to the District Attorney’s office. Instead, most cases are classified as inactive and
          shelved at SVU. Between January and June 2026, nearly 80% of cases were classified as
          inactive.
        </p>

        <figure className="saek-figure">
          <h2>What happened to {TOTAL} sexual assault evidence kits</h2>
          <div className="saek-figure-dek">
            Kits received by SFPD, January through June 2026. Wider bands mean more cases.
          </div>
          <SaekSankey />
          <figcaption>
            None of these cases had a recorded conviction. Of the three with charges filed, two are
            pending and one was dismissed. “No arrest recorded” means our data does not list one.
            Cases can still change. Sources:{" "}
            <a href="https://www.sanfranciscopolice.org/semi-annual-report-police-commission-sexual-assault-evidence-11" target="_blank" rel="noopener noreferrer">
              SFPD evidence kit report
            </a>
            ;{" "}
            <a href="https://data.sf.gov/Public-Safety/District-Attorney-Cases-Prosecuted/dcjk-vw8q/about_data" target="_blank" rel="noopener noreferrer">
              District Attorney cases prosecuted
            </a>
            ; San Francisco Superior Court criminal portal.
          </figcaption>
        </figure>

        <p>
          Cases, inactive or otherwise, rarely reach the District Attorney for an arrest and charging
          decision. An analysis by the Bay Area Data Dump of actions taken by the District Attorney’s
          office shows an 8% arrest rate for cases related to rape kits between 2020 and 2025.
        </p>
        <figure className="saek-figure saek-figure--text-width">
          <h2>Few rape kits led to an arrest</h2>
          <div className="saek-figure-dek">Rape kits received and arrests, by year of incident.</div>
          <CountBars
            rows={ARRESTS_BY_YEAR}
            totalLabel="Rape kits"
            partLabel="Arrests"
            axisLabel="Count"
          />
          <KitCaption
            note="Some kits have more than one arrest record."
            csv={ARRESTS_CSV}
            csvName="sf-rape-kit-arrests-2020-2025.csv"
          />
        </figure>
        <p>
          Not all arrests end in charges being filed, with some cases being dismissed or needing
          further investigation. Overall, 5% of rape kits have ended in charges being filed by the
          District Attorney. By year, that share ranged from about 3% to 7%.
        </p>
        <figure className="saek-figure saek-figure--text-width">
          <h2>About 8% of rape kits led to an arrest, and 5% to charges</h2>
          <div className="saek-figure-dek">Share of each year’s rape kits, by year of incident.</div>
          <table className="rate-table">
            <caption>Share of rape kits that led to an arrest and to charges, 2020 to 2025</caption>
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">Led to an arrest</th>
                <th scope="col">Led to charges</th>
              </tr>
            </thead>
            <tbody>
              {RATES.map((r) => <RateRow key={r.label} row={r} />)}
            </tbody>
            <tfoot>
              <RateRow row={ALL_YEARS} />
            </tfoot>
          </table>
          <KitCaption
            note="Based on arrest and charge records. Some kits have more than one."
            csv={RATES_CSV}
            csvName="sf-rape-kit-rates-2020-2025.csv"
          />
        </figure>
        <p>
          Based on the state definition of probable cause, more cases should be reaching the District
          Attorney. Supervisor Bilal Mahmood recognized this incongruence between state and local
          standards and emphasized it in his repeated questioning of Toomey.
        </p>
        <p>
          “If you know who the suspect is,” Mahmood asked, “then what didn’t meet the burden of
          probable cause to move those cases forward?” In response, Toomey said that an identified
          suspect isn’t enough evidence. Mahmood pushed farther, asking what evidence would be needed
          beyond a survivor’s account. Again, Toomey gave a contradictory answer.
        </p>
        <p>
          After 8 minutes of questioning without a clear response, Mahmood turned to Lee for answers.
        </p>
        <p>
          Lee pushed back on SVU’s lackluster and contradictory responses. She noted that many
          inactive cases not only have a credible victim testimony, but an identified suspect and a
          completed rape kit. This means that many cases which are sitting inactive have more than
          enough evidence to meet the burden of proof for probable cause. Lee made clear that if a
          case has sufficient evidence and is still classified as inactive by SVU, then the case is
          being held to a higher burden of proof than needed.
        </p>

        <div className="subtitle">Moving Forward</div>
        <p>
          As a result of the hearing, Mayor Daniel Lurie{" "}
          <a href="https://www.sf.gov/news-mayor-lurie-announces-sexual-assault-working-group-to-support-survivors" target="_blank" rel="noopener noreferrer">
            announced a working group
          </a>{" "}
          that will meet quarterly to discuss SVU’s progress on reforms and sexual assault cases. The
          Department on the Status of Women (DOSW) believes these meetings will act as an
          accountability mechanism, ensuring reforms are implemented as promised with oversight from
          outside departments.
        </p>
        <p>
          Assistant Captain Jones promised, after receiving approval from the City Attorney’s office,
          to review inactive cases with DOSW and the Mayor’s Office of Victim’s Rights.
        </p>
        <p>
          As for now, we will have to wait and see if SFPD is able to move the needle on clearance
          rates and reduce their number of inactive cases in 2027.
        </p>
      </RoundupArticleLayout>
    </div>
  );
};

export default SaekReport;
