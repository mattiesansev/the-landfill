import React from "react";
import AuthorFooter from "../../components/AuthorFooter";
import ShareButton from "../../components/ShareButton";
import { authors } from "../../authors/authors";

const SeptemberPermittingContract = () => {
  return (
    <div className="single">
      <div className="content">
        <div className="title">
          Lurie's New Permitting System: A Costly Contract Under Scrutiny
        </div>
        <p className="dek">
          Lurie promised a new permitting system, but his administration's methods of getting there put his administration in hot water.
        </p>
        <div className="article-byline">
          <div className="article-authors">
            <AuthorFooter
              authorImageUrl={authors.destiny.photo}
              postDate="September 22, 2026"
              authorName={authors.destiny.name}
            />
          </div>
          <ShareButton />
        </div>
        <p>
          Reviewing and approving contracts is typically an unnewsworthy process. The
          Supervisors on the Budget and Finance committee review the cost and services,
          then ask the Board of Supervisors for approval.
        </p>
        <p>
          Before reaching committee, the department seeking services typically asks for
          Request for Proposals (RFP) to find a vendor. The Airport Commission recently
          initiated a RFP process, known as a competitive bid, to find a vendor to manage
          ground transportation at San Francisco International Airport. Three vendors
          submitted RFPs, which required them to submit past projects, qualifications,
          cost estimates, and other evaluation criteria. The Airport Commission reviewed
          the RFPs, chose the best fit, and received approval from the Board. This is the
          standard flow of approval.
        </p>
        <p>Bypassing the RFP process is rare but it does happen.</p>
        <p>
          Last February, Mayor Daniel Lurie announced his initiative to overhaul San
          Francisco's permitting system and gave a one-year timeline to get the project
          off the ground. With such a tight deadline, Permit SF and the Mayor's Office,
          the departments leading Lurie's permitting effort, bypassed the RFP process.
          Instead, vendors were asked to submit requests for information (RFI), a tool
          used to gather data on vendors for future procurement.
        </p>
        <p>
          Unlike RFPs, the RFI process doesn't have safeguards in place to deter vendor
          favoritism and cannot ensure that the city is receiving the best price. This
          is because RFIs don't require vendors to submit past projects, qualifications,
          cost estimates, and other evaluation criteria; thus, they cannot be compared.
          As a result, the Mayor's Office received a competitive bid waiver, which waives
          the competitive process if only one vendor can deliver a certain software.
        </p>
        <p>
          By October, OpenGov was awarded a one-year contract for $5.9 million to create
          a new permitting system and launch 15 permits. That same month, a{" "}
          <a
            href="https://sfstandard.com/2025/10/15/san-francisco-daniel-lurie-ned-segal-opengov-technology-contract/"
            target="_blank"
            rel="noopener noreferrer"
          >
            SF Standard article
          </a>{" "}
          revealed that the process was non-competitive, and OpenGov executives had
          donated to Mayor Lurie's non-profit Tipping Point.
        </p>
        <p>
          Scrutiny abounded, prompting Supervisor Jackie Fielder to call for a hearing
          and a policy analysis of the contract, prior to a multi-year contract renewal
          in October 2026. While no violations were found in relation to the RFI process
          or OpenGov's ties to Mayor Lurie, the analysis did reveal red flags and risks.
          During an over four-hour hearing, Supervisor Fielder pressed Director of
          Permit SF Liz Watty on these issues.
        </p>

        <div className="subtitle">Hearing</div>
        <p>
          One issue was cost. An average contract for new software that bypassed the
          competitive process cost the city $740,000 annually. Comparatively, OpenGov's
          contract is $5.9 million a year, <strong>eight times larger than the typical
          contract</strong>. Elizabeth Watty, Director of Permit SF, said that the
          contract amount is below average when compared to similar contracts in Los
          Angeles, San Jose, and other cities. Watty also acknowledged that while large
          contracts don't typically use waivers, it's not illegal to do so.
        </p>
        <p>
          “As somebody who runs a regulatory agency legally permissible matters to me,”
          said Watty during the hearing, “but we were trying to do things fast, we were
          trying to do things differently.”
        </p>

        <figure className="image-container">
          <picture>
            <source
              media="(max-width: 600px)"
              srcSet="/img/roundups/Liz_Watty_Screenshot_Vertical.png"
            />
            <img
              src="/img/roundups/Liz_watty_screenshot_fullscreen.png"
              alt="Permit SF Director Liz Watty speaking during the hearing"
            />
          </picture>
        </figure>

        <p>
          A key to moving fast, according to Watty, is having leeway to define the
          contract as time goes on. Ideally, a scope of work, deliverables, and timeline
          are defined in a contract as accountability mechanisms to ensure OpenGov
          delivers accordingly. Without these mechanisms, the city risks, according to
          the City Attorney, not receiving what was promised by OpenGov.
        </p>
        <p>
          Fielder pressed Watty on why such an expensive contract would lack a scope and
          concrete deliverables. According to Watty, nimbleness is key since there are
          so many permit types, variables, and interconnected pieces across city
          departments. To account for this, Watty believes defining the scope and
          deliverables in six-to-nine-month intervals is the best way to stay nimble and
          implement quickly.
        </p>
        <p>
          With intervals in mind, Fielder asked why the contract would need to be
          extended to five years when it could be reviewed yearly. “If we only have one
          year then who gets in this year?” asked Watty. Watty argues that without a
          five-year contract there would be no certainty that the project would ever be
          completed and may cause infighting between departments over which permits get
          delivered. An extended contract would ensure that 150 permits would be
          delivered over the five-year period.
        </p>
        <p>
          In the first year of the contract, OpenGov was expected to implement new
          permitting software and launch fifteen permits. Just five were digitized and
          made available to customers.
        </p>

        <div className="subtitle">Outcome</div>
        <p>
          With the BLA's recommendations in mind, Supervisor Chyanne Chen was able to
          negotiate with the Mayor's Office for a shorter contract. The contract was
          extended for only three years, totaling $7 million annually. Funds for the
          third year will also be held on reserve until budget season, when performance
          metrics will be reviewed to determine if the funds should be released.
          Additionally, a termination clause was added to the contract, allowing the
          city to exit the contract at will.
        </p>
        <p>
          These amendments were received well at the full Board of Supervisors. Budget
          and Finance Chair Supervisor Matt Dorsey expressed that scrutiny on a contract
          like this, especially at the outset, bodes well for the project's success. He
          expressed enthusiastic support for the amendments to the contract, as did most
          Supervisors.
        </p>
        <p>
          “You gotta date a little bit before you get married,” mused Supervisor Bilal
          Mahmood, “this amended contract allows us to keep dating for a little bit
          longer before we enter into a strictly monogamous relationship with the
          vendor.”
        </p>
      </div>
    </div>
  );
};

export default SeptemberPermittingContract;
