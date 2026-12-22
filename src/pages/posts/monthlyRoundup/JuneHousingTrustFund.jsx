import React from "react";
import { authors } from "../../../authors/authors";
import HousingTrustFundMap from "./HousingTrustFundMap";
import RoundupArticleLayout from "./RoundupArticleLayout";

const JuneHousingTrustFund = () => (
  <RoundupArticleLayout
    title="Expanding San Francisco's Housing Trust Fund"
    postDate="June 16, 2026"
    authors={[authors.destiny]}
    subtitle="San Francisco voters passed Proposition C in 2012, creating the Housing Trust Fund. The fund, created to support affordable housing, collects $50 million annually. Now, the Board of Supervisors is expected to send the Housing Trust Fund back to the ballot, hoping voters will expand the fund. Without voter approval the city will run out of money to fund its affordable housing projects by 2029."
  >
    <div className="subtitle">Background: Proposition C and the Housing Trust Fund</div>
    <p>
      In November 2012, voters overwhelmingly <a href="https://sfpl.org/locations/main-library/government-information-center/san-francisco-government/san-francisco-1/san-1?title_value=&description_value=&prop_letter_value=C&month=11&year=2012" target="_blank" rel="noopener noreferrer">approved Proposition C</a>, which
      created the Housing Trust Fund. Created in response to cutbacks in federal and
      state funding for affordable housing programs, the Fund has accumulated
      millions annually and provides San Francisco with <a href="https://www.sf.gov/sites/default/files/2024-05/120882%20-%20Housing%20Trust%20Fund%20Five-Year%20Report%20-%202018-2023.pdf" target="_blank" rel="noopener noreferrer">a stable funding source
      to develop affordable housing</a>.
    </p>
    <p>
      The Housing Trust Fund provided this, with an initial $20 million investment
      followed by $2.4 million annually until 2024-2025 when the contribution reached
      $50 million annually.
    </p>
    <p>
      The Fund’s impact can be seen throughout the city. 1939 Market Street began
      construction this spring and is leveraging $1.6 million from the fund. Hundreds
      of units have also been preserved through the Fund, keeping families housed in
      over thirty buildings throughout San Francisco.
    </p>
    <HousingTrustFundMap />

    <div className="subtitle">Board Vote to Expand the Fund</div>
    <p>
      Now, the Housing Trust Fund is being sent back to the ballot by the Board of
      Supervisors, who hope voters will approve an expansion of the Fund. If the
      voters approve of the expansion, $125 million would eventually be deposited
      into the fund annually. An increase in funds will increase the city’s capacity
      to leverage state and federal funds, making affordable housing projects more
      viable. Without approval, San Francisco will run out of funds to build
      affordable housing by 2029.
    </p>
    <p>
      “This may be one of the more consequential items on the ballot this November,”
      said District 7 Supervisor Myrna Melgar, who’s sponsoring the measure. District
      2 Supervisor Stephen Sherrill voiced support for Melgar’s measure. “When we
      look at problems in this city, the lack of housing at affordable levels is the
      number one problem” said Sherrill, “that’s worth setting money aside for”.
    </p>
    <p>
      Melgar is responding to a changing landscape in how affordable housing is
      funded. When the Fund was established, San Francisco received consistent
      revenues from fees paid by developers when they built new buildings. Since
      then, the construction market has cooled.
    </p>
    <p>
      “When affordable housing depends on fees it depends on a healthy market, where
      market rate housing is being produced” said Supervisor Melgar, “when the
      market goes down, as of right now, there are no fees being paid into the
      affordable housing fund”.
    </p>

    <div className="subtitle">Fiscal Guardrails and Outlook</div>
    <p>
      However, if the measure passes it will do more than just expand the Housing
      Trust Fund. Melgar included fiscal guardrails in the legislation to ensure
      that the fund “grows responsibly”. This includes a freeze for when the city
      has a budget deficit and reductions in funding allocations if there’s a
      recession.
    </p>
    <p>
      Currently San Francisco has a budget deficit, meaning the city spends more
      than it makes and the deficit is projected to increase to $1 billion in the
      next few years. Due to this the fund won’t be expanded until 2029. At that
      point the fund will gradually ramp up between 2029 - 2039 and be based on the
      growth of San Francisco’s tax base.
    </p>
    <p>
      There’s broad consensus at the Board of Supervisors for the expansion of the
      Housing Trust Fund. In past elections, broad support at the Board has
      mirrored broad support at the ballot.
    </p>
  </RoundupArticleLayout>
);

export default JuneHousingTrustFund;
