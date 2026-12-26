import React from "react";
import AuthorFooter from "../../components/AuthorFooter";
import ShareButton from "../../components/ShareButton";
import { authors } from "../../authors/authors";
import AffordableHousingBondMap from "./monthlyRoundup/AffordableHousingBondMap";

const SeptemberAffordableHousing = () => {
  return (
    <div className="single">
      <div className="content">
        <div className="title">
          Affordable Housing Projects see an injection of funds from recent bond sales
        </div>
        <div className="article-byline">
          <div className="article-authors">
            <AuthorFooter
              authorImageUrl={authors.destiny.photo}
              postDate="September 15, 2026"
              authorName={authors.destiny.name}
            />
          </div>
          <ShareButton />
        </div>

        <div className="subtitle">Bonds for Affordable Housing</div>
        <p>
          In September, the Board of Supervisors authorized the sale of General
          Obligation (GO) bonds to fund affordable housing across San Francisco. Issued
          from three different sources, the funds will be used to construct and preserve
          over 1,000 units of affordable housing.
        </p>
        <p>
          Funding for affordable housing in San Francisco comes from a disparate array
          of sources and is scarce. Projects compete for limited funds from the state
          and federal governments, which have only shrunk in recent years. This is where
          GO bonds come in. GO bonds are used to borrow money for projects that benefit
          residents but don't raise revenue, like affordable housing programs. However,
          the city can only borrow the money if a bond measure is approved by two-thirds
          of voters and issue new bonds as past bonds are paid off. Once passed, the
          city can issue funds from a bond in phases to projects that meet the criteria
          of a bond measure, until all funds are depleted.
        </p>

        <div className="subtitle">Funding Drives Production</div>
        <p>
          Over the last decade, funding from GO bonds and the city has increased,
          leading to increased affordable housing production. The Mayor's Office of
          Housing and Community Development (MOHCD){" "}
          <a
            href="https://sfgov.legistar.com/View.ashx?M=F&ID=15559825&GUID=E165C2A2-5EA4-4757-ABF8-82C0FCE807ED"
            target="_blank"
            rel="noopener noreferrer"
          >
            estimates
          </a>{" "}
          that 400–500 more affordable housing units are built every year as a result.
          Simultaneously, the city has also dedicated bond funds to preserving housing
          and rental subsidies.
        </p>

        <div className="isle-datawrapper">
          <iframe
            title="Affordable Housing Funding Stack"
            aria-label="Affordable Housing Funding Stack"
            id="datawrapper-chart-EsH6G"
            src="https://datawrapper.dwcdn.net/EsH6G/1/"
            scrolling="no"
            frameBorder="0"
            style={{ width: 0, minWidth: "100%", border: "none" }}
            height={176}
            data-external="1"
          />
        </div>

        <div className="subtitle">Ten Projects</div>
        <p>
          The most recent infusion of $180 million in bond funds will not only lead to
          the construction of new affordable housing, but fund housing preservation and
          rental subsidies. Use the map below to explore the ten different projects
          benefiting from the GO bonds.
        </p>
        <AffordableHousingBondMap height={380} />

        <div className="subtitle">Senior Housing in Chinatown</div>
        <p>
          From the Castro to Chinatown to Treasure Island, over half of the bond funds
          will be used to build senior housing.{" "}
          <a
            href="https://www.chinatowncdc.org/our-housing/in-development"
            target="_blank"
            rel="noopener noreferrer"
          >
            New Asia
          </a>
          , a project based in the heart of Chinatown, will have 175 affordable units
          for extremely low-income seniors. Development of New Asia is expected to
          begin in early 2027, once all local, state, and federal funding is awarded to
          the project, totaling $165 million. Over 20%, or $35 million, is from the sale
          of bonds from 2019's Affordable Housing Bond.
        </p>

        <div className="subtitle">Family Housing on Treasure Island</div>
        <p>
          On Treasure Island, a low-income housing project for families known as{" "}
          <a
            href="https://www.ptarc.com/housing/treasure-island-parcel-ic43-family-housing"
            target="_blank"
            rel="noopener noreferrer"
          >
            IC4.3
          </a>{" "}
          is receiving $25 million in bond funds. To mitigate displacement, the project
          is reserving 75 of the 150 units for families already living on Treasure
          Island. However, the project has a financing gap, meaning there's a gap
          between how much the project costs and the funds available. Without adequate
          funds, the project could be stalled, and even ineligible for state and federal
          funding. Funds from 2024's Affordable Housing Bond will provide gap financing
          to ensure the project can continue development as it awaits funding from the
          state.
        </p>

        <div className="subtitle">Preserving AIDS Housing in Hayes Valley</div>
        <p>
          In Hayes Valley, affordable housing for low-income residents with HIV/AIDS is
          being preserved. Derek Silva Community, San Francisco's largest AIDS housing
          facility, provides residents with affordable housing and wrap-around services
          like counseling and case management. However, the building is in need of
          repair. Funds from 2016's PASS Bond will support unit improvements, a seismic
          retrofit, and address electrical, plumbing, and waterproofing issues. By
          preserving Derek Silva Community, residents don't have to fear displacement or
          disrepair.
        </p>

        <div className="subtitle">What's Next</div>
        <p>
          From construction to preservation, neighborhoods across San Francisco will be
          more affordable due to the recent sale of GO bonds. As funds are depleted,
          voters can expect to see affordable housing bonds on future ballots. In the
          meantime, ten affordable housing projects will leverage bond funds, all of
          which are expected to complete construction and preservation efforts by 2030.
        </p>
      </div>
    </div>
  );
};

export default SeptemberAffordableHousing;
