import React from "react";
import { authors } from "../../../authors/authors";
import LandmarkMapJuly2026 from "./LandmarkMapJuly2026";
import RoundupArticleLayout from "./RoundupArticleLayout";

const JulyLandmarkDesignationUpdate = () => (
  <RoundupArticleLayout
    title="Landmark Designation Program Update"
    postDate="July 28, 2026"
    authors={[authors.destiny, authors.mattie]}
    stats={[
      { value: "21", label: "D8 Residential Designations (Phase 2)" },
      { value: "1", label: "D11 Historical Designation (Phase 1)" },
    ]}
  >
    <div className="subtitle">The Landmark Designation Program, Continued</div>
    <p>
      Last fall, Mayor Lurie passed his Family Zoning Plan (FZP) to build more
      housing in San Francisco. The plan clears the path for development with
      initiatives like raised city building height limits, incentives for
      developers, and less restriction on residential density. Not all land is
      open to development, however. The Family Zoning Plan has built in
      protections – under the Landmark Designation Program (LDP) - to preserve
      buildings of historical and architectural significance. Several districts
      have begun the LDP process since its creation, including Districts 3 and 8,
      whose LDP progress we reported on back in <a href="/post/monthly-roundup/2026-04">April</a>.
    </p>
    <p>
      Each supervisor district individually enters the Landmark Designation
      Program's several phases. During phase 1, buildings of historical
      significance are recommended to be a part of the LDP. Then in the next
      phase, residential buildings of architectural significance are recommended.
    </p>

    <div className="subtitle">District 8 and District 11's Progress</div>
    <p>
      Different districts are at different phases of the process. This month,
      District 8 entered phase 2 of the process, with 21 residential designations
      approved by the board. District 11 entered phase 1, and one historical
      designation was recommended and approved.
    </p>

    <div className="subtitle">New Designations on the Map</div>
    <LandmarkMapJuly2026 />
  </RoundupArticleLayout>
);

export default JulyLandmarkDesignationUpdate;
