import React from "react";
import { authors } from "../../../authors/authors";
import RoundupArticleLayout from "./RoundupArticleLayout";

const MayFinancialIncentivesHousing = () => (
  <RoundupArticleLayout
    title="Performance of Financial Incentives for Housing"
    postDate="May 13, 2026"
    authors={[authors.destiny]}
    subtitle="In 2023 the Board of Supervisors passed a temporary fee reduction program to provide a financial incentive to developers to build housing. To understand if the program and other incentives have helped increase housing production, Supervisor Connie Chan commissioned a report from the Budget and Legislative Analyst's Office."
  >
    <div className="subtitle">BLA Report Findings</div>
    <p>
      Called by Supervisor Chan, this hearing reviewed the Budget and Legislative
      Analyst's (BLA) report on financial incentives for housing in San Francisco. The
      report, commissioned by Chan's office, analyzed the impact of the temporary fee
      reduction program and other financial incentives for developers to spur housing
      production in the city. Implemented in 2023, the City government hoped incentives
      to build housing would offset the chill effect of high construction costs and
      interest rates. While the incentives may have softened the decline in production,
      the BLA found that the financial incentives were not successful and reduced City
      revenues.
    </p>
    <p>
      In their report, the BLA compared housing production between 2019 and 2024 in
      California's ten largest cities. San Francisco ranked last, only building 127
      units per 100,000 residents. The BLA attributed this stark difference to a
      decline in rents during this period, causing developers to shy away from
      building. It is too early to evaluate, but the BLA noted the artificial
      intelligence boom has caused a steep increase in rents, which might inspire
      developers to build. However, as of 2026 the Planning Department and Controller
      found that there was an $80,000 to $308,000 feasibility gap per unit of
      residential housing. Even if all development impact and inclusionary housing
      fees were eliminated, a large feasibility gap would remain.
    </p>
    <figure className="image-container">
      <img
        src="/img/roundups/Financial_Incentives_Housing_Building_Permits_Issued.png"
        alt="Housing building permits issued"
      />
    </figure>
    <ul className="isle-modal-links">
      <li><a href="https://sfgov.legistar.com/View.ashx?M=F&ID=15437642&GUID=C9FCC0BD-2450-4516-A107-410D4F85CFC2" target="_blank" rel="noopener noreferrer">BLA report on financial incentives for housing</a></li>
    </ul>

    <div className="subtitle">Policy Options</div>
    <p>
      To combat macro and microeconomic pressures on the housing market the BLA offered
      the Board of Supervisors several policy options. The Board could request an
      evaluation of all development impact and inclusionary fees and the extent to
      which they constrict the housing market from the Controller and Planning
      Department. Additionally, the BLA suggested a forecast analysis of rents and
      condo prices should be included in the same report to contextualize costs and
      benefits of waivers. The BLA report noted that the Board has not always requested
      or followed rigorous analysis before implementing policy. They also stressed
      that extending the temporary fee reduction program could lead to substantial
      loss in revenue for the City due to the recent increase in rents. If the Board
      does extend the program, they could consider implementing a new tax to make up
      for lost revenue. How these policy recommendations will impact housing
      development in San Francisco has yet to be seen, but they could be a guideline
      for what the Supervisors decide to do.
    </p>
  </RoundupArticleLayout>
);

export default MayFinancialIncentivesHousing;
