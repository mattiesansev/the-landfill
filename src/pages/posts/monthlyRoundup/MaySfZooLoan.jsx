import React from "react";
import { authors } from "../../../authors/authors";
import RoundupArticleLayout from "./RoundupArticleLayout";

const MaySfZooLoan = () => (
  <RoundupArticleLayout
    title="Board of Supervisors approves loan for the SF Zoo"
    postDate="May 20, 2026"
    authors={[authors.destiny]}
    subtitle="The San Francisco Zoological Society, who maintains and operates the San Francisco Zoo, has been facing financial pressures since the pandemic. These pressures were outlined in an audit by the Budget and Legislative Analyst (BLA) Office, revealing that the Zoo has faced low revenues, little oversight, and misspent millions without approval."
  >
    <div className="subtitle">SF Zoo Financial Performance</div>
    <p>
      Due to poor financial performance and a structural deficit, the Board of
      Supervisors approved an $8.5 million loan to the San Francisco Zoological Society
      (SFZS), the non-profit operator of the San Francisco Zoo. Pitfalls in the SFZS's
      performance and poor financial condition were outlined in a Budget and
      Legislative Analyst (BLA) report commissioned by the Board. Presented at a Budget
      &amp; Finance Committee meeting, the report showed that SFZS has seen low and
      declining attendance, which is the zoo's main revenue source. Little oversight
      over expenditures has led SFZS to spend millions without approval from the City.
      This is in part due to the outdated Lease and Management agreement between the
      City and SFZS, leading to weak financial provisions, unclear expectations, and a
      failure in key agreement terms.
    </p>
    <figure className="image-container">
      <img src="/img/roundups/Zoo_Revenues_and_Expenses.png" alt="SF Zoo revenues and expenses" />
    </figure>
    <ul className="isle-modal-links">
      <li><a href="https://sfgov.legistar.com/View.ashx?M=F&ID=15432808&GUID=FE39C59A-8BD0-41BD-9FDC-BB6C34BDB06E" target="_blank" rel="noopener noreferrer">BLA report on the SF Zoo</a></li>
      <li><a href="https://sfgov.legistar.com/LegislationDetail.aspx?ID=7981134&GUID=4DF88DA7-C05B-497C-BEA4-804D4F85F93&Options=ID|Text|&Search=Zoo#" target="_blank" rel="noopener noreferrer">Finance Committee item</a></li>
    </ul>

    <div className="subtitle">SFZS Programs and Loan Approval</div>
    <p>
      In a presentation to the Board of Supervisors Budget &amp; Finance Committee,
      SFZS highlighted its programs and financial outlook. SFZS positioned itself as a
      conservation and educational organization that connects people from across the
      Bay and beyond to wildlife. Programs like the zoo's summer camp and Little
      Learners Early Childhood program have hundreds of registrants. They also
      collaborate with SFYouthworks and others to connect teens to paid internships and
      volunteer opportunities through the Leadership Fellows program. However, they
      are projecting $23 million in revenue for fiscal year 2025-2026 and $31 million
      in expenses during the same period. According to the BLA report, SFZS is
      anticipating unrealistically high revenues for the future due to the
      introduction of giant pandas.
    </p>
    <p>
      The Supervisors on the committee were mostly supportive of SFZS, especially
      Supervisor Melgar because the Zoo is in her district. Supervisor Melgar recalled
      memories of taking her kids to the Zoo's summer camp and noted the special
      century-long relationship between the zoo and the City. She also said without the
      City's financial help the SFZS would no longer be able to maintain and operate
      the Zoo, leading to $42 million in expenses for the City over the next three
      years. Supervisor Connie Chan emphasized that the next two years are crucial for
      SFZS to build a good foundation. She also said they should not solely focus on
      getting pandas to increase revenues but instead put effort into connecting with
      local conservation organizations.
    </p>
    <p>
      The $8.5 million loan to the San Francisco Zoological Society was approved by the
      full Board of Supervisors and Mayor Lurie. Oversight is baked into the loan
      agreement. The City stipulated that SFZS must make a financial sustainability
      plan, a strategic programmatic plan to improve attendance, and report quarterly
      to the City regarding these efforts. Conditions, physically and financially,
      will be closely watched over the next two years as SFZS hopefully builds a
      stable foundation.
    </p>
    <ul className="isle-modal-links">
      <li><a href="https://sfgov.legistar.com/View.ashx?M=F&ID=15432960&GUID=0D5931B7-49D8-4E4C-BF74-2AAD49085A45" target="_blank" rel="noopener noreferrer">SFZS presentation to Budget &amp; Finance Committee</a></li>
    </ul>
  </RoundupArticleLayout>
);

export default MaySfZooLoan;
