import React from "react";
import { authors } from "../../../authors/authors";
import RoundupArticleLayout from "./RoundupArticleLayout";

const MayCommissionStreamlining = () => (
  <RoundupArticleLayout
    title="Commission Streamlining Taskforce - Boards, Commissions, and Advisory Body Eliminations"
    postDate="May 20, 2026"
    authors={[authors.destiny]}
    subtitle="San Francisco voters passed Proposition E in 2024 to create a Commission Streamlining Task Force to make the administration of city government more efficient. A year and a half later the task force presented its recommendations to the Board of Supervisors to eliminate 46 boards, commissions, and advisory bodies."
  >
    <div className="subtitle">The Task Force's Recommendations</div>
    <p>
      Typically, most votes at the full Board of Supervisors are uninteresting. Votes
      tend to be unanimous and there's rarely a split vote. This norm was subverted in
      May when the Board voted six to four to approve the elimination of 46 of 152
      commissions, boards, and advisory bodies. These eliminations were recommended to
      the Board by the Commission Streamlining Task Force which was created by 2024's
      Proposition E to improve the administration of City government. Boards,
      commissions and advisory bodies, also known as bodies, exist to give City
      government advice and create policy but they cannot make any decisions for the
      City.
    </p>
    <p>
      A body like the Urban Forestry Council was created to develop an urban forest
      plan and oversee the City's urban forest. The task force chose to eliminate the
      Urban Forestry Council because it fulfilled its original mandate and its
      responsibilities overlap with City functions. Other bodies like the Advisory
      Council on Human Rights and the Delinquency Prevention Commission have been
      inactive for 15 years, thus the task force voted unanimously to eliminate them.
      According to the head of the task force the decision to eliminate these bodies,
      and many others, was uncontroversial.
    </p>
    <ul className="isle-modal-links">
      <li><a href="https://sfgov.legistar.com/View.ashx?M=F&ID=15297536&GUID=E1FCAFB5-4D6C-47E0-87BC-37DF0009D0D0" target="_blank" rel="noopener noreferrer">Task force recommendations</a></li>
    </ul>

    <div className="subtitle">Public and Board Reaction</div>
    <p>
      However, the public, like the Board of Supervisors, were split on the removal of
      some bodies. The Shelter Monitoring Committee received support from commenters
      who said its members conduct inspections of shelters and elevate marginalized
      voices. Similarly, others asked to preserve the Shelter Grievance Committee,
      which tracks if due process is being followed in San Francisco's shelters.
      According to the task force the role of the Shelter Grievance Committee will be
      filled by City staff. However, Jennifer Friedenbach of the Coalition of
      Homelessness said that City staff do not have time to investigate complaints nor
      the trust of shelter residents. Conversely, other commenters said eliminating
      the 46 bodies will create efficiencies and make City government more accessible
      to residents who are not political insiders. Despite comments objecting to some
      of the eliminations, Mayor Daniel Lurie signed legislation to eliminate 46
      bodies on May 29.
    </p>
  </RoundupArticleLayout>
);

export default MayCommissionStreamlining;
