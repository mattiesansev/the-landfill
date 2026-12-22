import React from "react";
import { authors } from "../../../authors/authors";
import RoundupArticleLayout from "./RoundupArticleLayout";

const JulyHousingFirstReform = () => (
  <RoundupArticleLayout
    title="S.F. Board of Supervisors move away from Housing First policies"
    postDate="July 14, 2026"
    authors={[authors.destiny, authors.mattie]}
    stats={[
      { value: "2 years", label: "Time Supervisor Dorsey spent on the legislation" },
      { value: "Drug-free", label: "New requirement for city-funded PSH sites" },
    ]}
  >
    <div className="subtitle">Ending Housing First</div>
    <p>
      For two years District 6 Supervisor Matt Dorsey has worked on legislation to
      reform San Francisco's housing for residents with a history of homelessness.
      Known as Permanent Supportive Housing (PSH), this program provides low barrier,
      affordable housing to residents exiting homelessness. This approach, known as
      <a href="https://www.hcd.ca.gov/grants-funding/active-funding/docs/housing-first-fact-sheet.pdf" target="_blank" rel="noopener noreferrer"> Housing First</a>, views housing as essential to improving someone's quality of
      life and doesn't make sobriety a prerequisite to accessing it.
    </p>
    <p>
      In July, the Board of Supervisors voted to move away from Housing First
      policies. Introduced by Supervisor Dorsey, who previously struggled with
      substance abuse, the legislation mandates all new city funded PSH sites be
      drug-free. The legislation says this new policy will reduce returns to
      homelessness and increase housing stability.
    </p>
    <p>
      "In San Francisco today virtually all permanent supportive housing for people
      exiting homelessness allows illicit drugs on site with no meaningful
      consequences tied to tenancy," said Dorsey during a committee meeting in April.
    </p>

    <div className="subtitle">The New Eviction Standard</div>
    <p>
      Now, the consequence for drug use is eviction. If a resident relapses or has
      engaged in drug use more than once they will be evicted. Prior to eviction, the
      city must offer them shelter or an alternate housing placement to prevent them
      from returning to homelessness.
    </p>
    <p>
      The reason for this policy, according to Supervisor Dorsey, is to meet the
      demand for drug-free housing from PSH residents.
    </p>
    <p>
      According to Dorsey PSH residents "have sounded the alarm that drug tolerant
      facilities can be destabilizing and dangerous" over the past two years.
    </p>
    <p>
      A survey of residents hasn't been conducted to quantify demand, but the
      legislation says that some residents may "prefer to avoid the myriad of harms
      and risks associated with living in a residential community where the use of
      illicit drugs is expressly tolerated". While the harms and risks are mentioned
      many times in the legislation, what they are isn't expressly stated.
    </p>

    <div className="subtitle">What's Next</div>
    <p>
      Residents will be surveyed over the next few months to assess their interest in
      living in drug-free PSH. By next spring the Department of Homelessness and
      Supportive Housing (HSH), in collaboration with the Controller's Office, will
      report on the results of the survey and outline strategies to meet demand.
    </p>
  </RoundupArticleLayout>
);

export default JulyHousingFirstReform;
