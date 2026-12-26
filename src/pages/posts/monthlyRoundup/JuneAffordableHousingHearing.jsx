import React from "react";
import { authors } from "../../../authors/authors";
import RoundupArticleLayout from "./RoundupArticleLayout";

const JuneAffordableHousingHearing = () => (
  <RoundupArticleLayout
    title="Hearing on inadequate progress on building affordable housing"
    postDate="June 8, 2026"
    authors={[authors.destiny]}
    subtitle="San Francisco has fallen behind on state mandated affordable housing goals. District 11 Supervisor Cheyenne Chen called a hearing to find out why and how the city could move forward."
  >
    <div className="subtitle">Hearing Overview and Housing Goals</div>
    <p>
      In June, the Land Use and Transportation Committee held a hearing on the state
      of affordable housing in San Francisco. The hearing, called by District 11
      Supervisor Cheynne Chen, shed light on the city’s inadequate progress in
      building affordable housing with an emphasis on equitable housing opportunities
      for vulnerable communities. Chen had requested that the Budget and Legislative
      Analyst’s (BLA) office analyze these issues and present them at committee. “It
      was clear to me that the city had been marching full speed ahead” said Chen
      during her opening remarks of the hearing, “without a coordinated strategy to
      fund our affordable housing goals”.
    </p>
    <p>
      San Francisco’s housing goals are determined and set according to the Regional
      Housing Needs Allocation (RHNA) process. This state mandated process determines
      current and future housing needs and sets goals to meet them.
    </p>
    <p>
      Every eight years new goals are set by the RHNA process. The 2023 - 2031 RHNA
      cycle is in progress, and San Francisco is behind on building the mandated
      82,000 housing units at all affordability levels. Of that, over 45,000 units
      must be affordable. To keep pace with the RHNA mandate, San Francisco was
      supposed to build nearly 31,000 housing units between 2023-2025. Only 9,500
      units have been built in that time frame.
    </p>
    <p>
      Now there’s a time crunch. San Francisco must build over 72,000 housing units
      in the next five years. If the city fails to meet the mandate the state can
      take local control of zoning, removing San Francisco’s current restrictions on
      the height and density of buildings. This mandate, however, is not funded by
      the state and relies on all cities throughout California to secure local, state
      and federal funds to make projects, especially affordable ones, financially
      viable.
    </p>

    <div className="subtitle">Affordable Housing Fees and Their Decline</div>
    <p>
      To construct affordable housing San Francisco relies on two local funding
      sources, <a href="https://sfplanning.org/project/inclusionary-affordable-housing-program" target="_blank" rel="noopener noreferrer">inclusionary requirements</a> and <a href="https://sfplanning.org/project/development-impact-fees" target="_blank" rel="noopener noreferrer">development impact fees</a>. Inclusionary
      requirements mandate developers to build affordable units in their market rate
      buildings, if they don’t, they must pay a fee to fund affordable housing.
      Meanwhile development impact fees cover city expenses for public services that
      are impacted like new construction, like transit and affordable housing.
      Together inclusionary requirements and development impact fees are known as
      affordable housing fees. According to the BLA, there’s been a steep decline in
      affordable housing fee revenue since the pandemic, even losing revenues between
      2024-2025 due to cancelled projects.
    </p>
    <p>
      The Board of Supervisors have tried to remedy San Francisco’s construction
      woes in recent years. In 2023 they passed the Temporary Fee Reduction Program,
      to lower affordable housing fees and inclusionary requirements. This program
      was informed by a <a href="https://media.api.sf.gov/documents/Triennial_Economic_Feasibilty_Report_2026.final.pdf" target="_blank" rel="noopener noreferrer">report</a> from the Controller’s office that said some
      development would become feasible if fees and requirements were lowered. When
      developers build housing, market rate and affordable units cost the same to
      construct, but they receive a lower return on investment for affordable units
      since those tenants pay less in rent. Additionally, affordable housing fees
      can add millions to construction costs. Despite reductions in both fees and
      requirements the market has failed to recover. A recent report took
      reductions even further and recommended that the Board of Supervisors drop
      inclusionary requirements to zero percent to make development feasible.
    </p>
    <figure className="image-container">
      <img src="/img/roundups/MOHCD_INCLUSIONARY_IN_LIEU_FEES.jpeg" alt="Affordable housing fees and inclusionary requirements" />
    </figure>

    <div className="subtitle">The $17.9 Billion Funding Gap</div>
    <p>
      So, how much money does the city need to fulfill their affordable housing
      mandate? According to the BLA report – $17.9 billion. Billions could be raised,
      according to the BLA, by implementing financing tools like a municipal bank
      and expanding the housing trust fund, both of which will be on the November
      2026 ballot. Other financing tools include a joint powers authority, which
      would merge the Mayor’s Office of Housing and Community Development (MOHCD)
      and the Housing Authority to pool resources from the agencies, diverting funds
      from <a href="https://ballotpedia.org/San_Francisco,_California,_Proposition_I,_Real_Estate_Transfer_Tax_(November_2020)" target="_blank" rel="noopener noreferrer">Proposition I</a> to affordable housing as intended by the measure,
      and increasing taxes. Leveraging these financing tools could bring the city
      closer to meeting its RHNA mandate and providing much needed housing to
      vulnerable communities.
    </p>
    <p>
      Supervisor Melgar spoke from her own experience coming from an immigrant
      family, one of the populations listed as vulnerable by MOHCD.
    </p>
    <p>
      “It is about access” she said as to why immigrants come to San Francisco
      “without affordable housing it’s an empty promise”.
    </p>
    <p>
      Focus groups tailored to each community echoed Melgar’s sentiment. According
      to MOHCD’s Impediments Report, immigration status was a top barrier to
      obtaining housing and housing resources for immigrants. Impediments for other
      focus groups look different. Seniors and people with disabilities expressed a
      need for accessible housing but hold off on making requests for accessible
      modifications for fear of eviction. LGBTQ+ focus groups were most concerned
      with transitional and shelter housing for transgender people.
    </p>
    <p>
      Altogether, MOHCD identified seven vulnerable communities and their specific
      needs, however MOHCD’s director said, “there will always be tradeoffs between
      certain population groups.”
    </p>
    <figure className="image-container">
      <img src="/img/roundups/Estimated_Public_Funding_Needed_to_Meet_RHNA_Goals_through_New_Construction_by_2031.png" alt="Estimated public funding needed to meet RHNA goals through new construction by 2031" />
    </figure>

    <div className="subtitle">BLA Recommendations</div>
    <p>
      While there may be tradeoffs, the BLA gave recommendations on what the city
      should do to close equity gaps. For instance, the Board of Supervisors could
      mandate extremely low-income housing to be included in all new developments
      despite economic fluctuations. Simultaneously, MOHCD could use a new reporting
      framework for their Impediments Report to make their progress more transparent
      to the public and city hall. If progress towards impediments has stalled, the
      Board could request a follow-up on those items and actions that need to be
      taken.
    </p>
    <p>
      Recommendations from the BLA could be implemented by the city, but there is no
      guarantee that they will materialize. Otherwise, the Board could implement
      tools they think would work, without recommendation from the BLA.
    </p>
  </RoundupArticleLayout>
);

export default JuneAffordableHousingHearing;
