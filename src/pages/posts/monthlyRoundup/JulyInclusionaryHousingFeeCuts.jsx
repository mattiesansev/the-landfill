import React from "react";
import { authors } from "../../../authors/authors";
import RoundupArticleLayout from "./RoundupArticleLayout";

const JulyInclusionaryHousingFeeCuts = () => (
  <RoundupArticleLayout
    title="S.F. Board of Supervisors slash affordable housing requirements"
    postDate="July 21, 2026"
    authors={[authors.destiny, authors.mattie]}
    stats={[
      { value: "9-2", label: "Vote to cut inclusionary housing requirements" },
      { value: "15% → 5%", label: "New flat inclusionary rate" },
    ]}
  >
    <div className="subtitle">A Flat 5% Inclusionary Rate</div>
    <p>
      In a 9-2 vote, the Board of Supervisors voted to reduce affordable housing
      requirements and fees across San Francisco. Mayor Daniel Lurie, who sponsored
      the legislation, <a href="https://www.sf.gov/news-mayor-lurie-signs-legislation-to-boost-housing-production-transformative-investment-in-affordable-housing-heading-to-november-ballot" target="_blank" rel="noopener noreferrer">celebrated the move</a> saying it will “unlock the
      construction of new homes across San Francisco”. District 11 Supervisor
      Chyanne Chen and District 10 Supervisor Shamman Walton were the only dissenting
      votes.
    </p>
    <p>
      San Francisco's Inclusionary Affordable Housing Program requires housing
      developers to include affordable units in their projects and pay fees to
      support affordable housing construction. Previously, most inclusionary rates
      were set at 15% with a .5% increase annually. This legislation lowers that rate
      to a flat 5%, with 4% set aside for low-income and 1% for moderate income
      households. Similarly, the legislation reduced development impact fees by
      67%, most of which developers can defer until the first certificate of
      occupancy is granted.
    </p>

    <div className="subtitle">Making the Financial Case</div>
    <p>
      These requirements and fees, according to a <a href="https://media.api.sf.gov/documents/Triennial_Economic_Feasibilty_Report_2026.final.pdf" target="_blank" rel="noopener noreferrer">feasibility report</a> from the
      Controller's office, hinder the construction of new housing by making
      construction financially infeasible.
    </p>
    <p>
      Feasibility, as pointed out by Supervisor Jackie Fielder, is affected by an
      array of market conditions. "If macroeconomics is the culprit," said Fielder
      during a committee meeting, "what evidence shows that cutting inclusionary
      (requirements) is the way to unlock stalled projects?"
    </p>
    <p>
      In response, Jacob Bentley from the Office of Economic and Workforce
      Development (OEWD) said that increased construction costs and interest rates
      have put pressure on development, but cutting inclusionary requirements can
      provide some relief to developers. According to the report, inclusionary fees
      could add $40,000 - $90,000 per unit. Reducing those fees, even by half, could
      move projects forward according to Bentley.
    </p>
    <p>
      "That is a significant increase in feasibility" he said in response to
      Supervisor Fielder, "which means as other conditions, if they come into
      alignment, we will get to a point much sooner where the projects are able to
      be built".
    </p>
    <p>
      These reductions, as pointed out in the feasibility report, could be made up
      by expanding the housing trust fund. If passed by voters in November, the
      housing trust fund would eventually receive $125 million annually for
      affordable housing development. While the report recommended setting the
      inclusionary rates to 10% if the housing trust fund fails, the legislation
      doesn't require the housing trust fund to pass for the new, lower rates to go
      into effect.
    </p>
    <p>
      Supervisor Bilal Mahmood pressed Bentley on this issue. "Is your office and
      the Mayor's Office supportive if the housing trust fund doesn't pass" said
      Supervisor Mahmood "that you will bring forth legislation to increase the
      inclusionary rate back up to 10%?" Bentley made a verbal commitment, saying
      that he will work with the Board of Supervisors if the housing trust fund
      measure doesn't pass in November.
    </p>

    <div className="subtitle">A Higher Rate for the Mission</div>
    <p>
      At the full Board of Supervisors, the ordinance passed with an overwhelming
      majority. Supervisors Fielder and Chan's votes were contingent on increasing
      the inclusionary rate in the Mission from 5% to 8%. In committee, Fielder
      pointed out that the Mission has one of the highest rates of displacement in
      the city and lowering the rate of affordable housing will only make
      displacement worse, especially for the Latine residents. Fielder was
      successful in raising the rate, leading her and Chan to vote yes on the
      ordinance.
    </p>
  </RoundupArticleLayout>
);

export default JulyInclusionaryHousingFeeCuts;
