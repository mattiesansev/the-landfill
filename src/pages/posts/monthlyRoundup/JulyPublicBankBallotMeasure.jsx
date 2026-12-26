import React from "react";
import { authors } from "../../../authors/authors";
import RoundupArticleLayout from "./RoundupArticleLayout";

const JulyPublicBankBallotMeasure = () => (
  <RoundupArticleLayout
    title="S.F. Voters will vote to create a public bank this fall"
    postDate="July 7, 2026"
    authors={[authors.destiny, authors.mattie]}
    subtitle="San Francisco voters will decide whether to create a public bank that will address financial disparities and fill market gaps in three key areas: affordable housing, small businesses, and green infrastructure."
  >
    <div className="subtitle">A Public Bank Heads to the Ballot</div>
    <p>
      In a 9-2 vote, the San Francisco Board of Supervisors placed the Public Bank
      on the November ballot. Promoted as an institution that will address financial
      disparities and fill market gaps, the Public Bank will be a non-profit that
      provides lending opportunities to underserved communities and sectors,
      eventually.
    </p>
    <p>
      If the measure passes in November, it will create a framework for a Municipal
      Finance Corporation (MFC), which will eventually transition into a Public Bank.
      Once established, the bank will address financial disparities in three key
      areas: affordable housing, small businesses, and green infrastructure.
    </p>
    <p>
      All three areas have historically been underserved, and in many cases,
      communities have been actively discriminated against by financial institutions.
    </p>

    <div className="subtitle">Closing the Capital Gap</div>
    <p>
      Supervisor Melgar, who co-sponsored the legislation, <a href="https://sanfrancisco.granicus.com/player/clip/52756?view_id=10&meta_id=1250902&redirect=true" target="_blank" rel="noopener noreferrer">referenced</a> a recent <a href="https://www.bankingdive.com/news/wells-fargo-agrees-110-million-lending-hiring-discrimination-settlement/820631/" target="_blank" rel="noopener noreferrer">settlement involving Wells Fargo</a>, which was sued due to racial
      discrimination in their lending practices. Melgar's point was <a href="https://sanfrancisco.granicus.com/player/clip/52756?view_id=10&meta_id=1250902&redirect=true" target="_blank" rel="noopener noreferrer">echoed by</a> Supervisor Bilal Mahmood. "If you talk to small businesses today, if you
      talk to immigrants, if you talk to people of color, if you talk to the
      unbanked," Mahmood said, "one of the primary challenges they face is access to
      capital." Without access to capital in the private market, these communities
      can't buy homes or start businesses and turn to high interest predatory loans
      as a result.
    </p>
    <p>Access, however, is not the only barrier.</p>
    <p>
      A <a href="https://media.api.sf.gov/documents/rwg051823_PublicBankFinal.pdf" target="_blank" rel="noopener noreferrer">viability study</a> of the Public Bank found that there's a gap between
      what San Franciscans need and what banks actually offer. In the private
      market, banks make more profit when they are financing larger loans, thus they
      have little incentive to provide smaller loans and financial services.
    </p>

    <div className="subtitle">How the Bank Would Work</div>
    <p>
      The Public Bank would provide more robust options. In partnership with
      community development financial institutions (CDFIs) and community financial
      institutions (CFIs), the Public Bank could provide low interest loans and
      other financial products to businesses and residents. For local businesses,
      the bank could provide startup capital to cover the initial costs of opening a
      business at a low interest. Affordable housing developers could leverage gap
      financing to pay for unexpected increases in construction and labor costs.
      Homeowners could apply for short-term loans to transition their appliances
      from gas to electric.
    </p>
    <p>
      The measures' main sponsor Supervisor Chyanne Chen is hopeful that the Public
      Bank will address these disparities. "We can fill those market gaps", said
      Supervisor Chen at a Board of Supervisors meeting, "we can build a Public Bank
      that is both financially profitable and socially transformative."
    </p>
  </RoundupArticleLayout>
);

export default JulyPublicBankBallotMeasure;
