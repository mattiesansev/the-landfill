import React from "react";
import { authors } from "../../../authors/authors";
import RoundupArticleLayout from "./RoundupArticleLayout";

const MayDrugCourtInvestigation = () => (
  <RoundupArticleLayout
    title="Investigation of San Francisco's Drug Court"
    postDate="May 6, 2026"
    authors={[authors.destiny]}
    subtitle="In 2025, a man who committed a violent crime requested a diversion from jail and into drug court, inspiring the San Francisco Chronicle to investigate the court. Their investigation led Supervisor Matt Dorsey to call a public hearing on the matter to hear the perspectives of the District Attorney, Public Defender, and the Department of Public Health on the effectiveness of the program."
  >
    <div className="subtitle">The Chronicle's Investigation</div>
    <p>
      In October 2025, Troy McAlister asked to be diverted from prosecution and into San
      Francisco's drug court. Originally, the drug court program offered an avenue for
      defendants who committed low-level crimes to receive treatment for substance use
      without being prosecuted and sent to jail. The program's scope was broadened by a
      2018 state law, which allowed defendants diagnosed with a mental health disorder
      to be admitted and allowed for diversions without agreement from the prosecution.
      McAlister was charged with vehicular manslaughter in 2020 after killing two
      pedestrians while driving under the influence of methamphetamine and alcohol. His
      request for diversion was contentious and ultimately not accepted by Judge Michael
      Begert; however, it did lead the San Francisco Chronicle to investigate the
      program.
    </p>
    <p>
      According to the Chronicle's analysis, cases diverted to drug court tripled
      between 2023 and 2025. Cases diverted to the drug court totaled 516 in 2023 and
      1,909 in 2025; cases approved were 180 and 608 respectively. Some of these
      diversions, according to court records from 2025 reviewed by the Chronicle, were
      for defendants who committed serious crimes. However, the Chronicle did not cite
      how many individuals who committed violent crimes were diverted and approved for
      the program.
    </p>
    <p>
      To fill the gap in the Chronicle's analysis, the Bay Area Data Dump reviewed
      incident data from 2023 to 2025 from the San Francisco Police Department. Our
      analysis found that there were 4,137 drug offense incidents in 2024 and 6,709 in
      2025, a 62% increase. Simultaneously, violent crime decreased from 10,749
      incidents in 2024 to 9,173 in 2025, a 15% decrease. Furthermore, drug offense
      incidents increased by 58% between 2023 and 2025. While the Chronicle drew a
      connection between an increase in drug court petitions to the admittance of mental
      health diversions for violent crime, the data could recommend that the uptick in
      drug court petitions could be due to a 58% increase in drug related incidents.
      However, even our analysis doesn't paint the full picture. We will analyze data
      from San Francisco's Superior Court to understand how many drug court diversions
      were requested for violent crimes versus low-level crimes.
    </p>
    <ul className="isle-modal-links">
      <li><a href="https://www.sfchronicle.com/crime/article/troy-mcalister-judge-mental-health-diversion-21073321.php" target="_blank" rel="noopener noreferrer">Troy McAlister SF Chronicle article</a></li>
      <li><a href="https://www.sfchronicle.com/sf/article/drug-court-crime-san-francisco-21233358.php" target="_blank" rel="noopener noreferrer">SF Chronicle drug court investigation</a></li>
      <li><a href="https://data.sfgov.org/Public-Safety/Police-Department-Incident-Reports-2018-to-Present/wg3w-h783/about_data" target="_blank" rel="noopener noreferrer">SFPD Incident Data (2018–Present)</a></li>
      <li><a href="https://webapps.sftc.org/crimportal/crimportal.dll?&SessionID=0779301951C9992E8E6F4F66E7D890EC9B3BC48C" target="_blank" rel="noopener noreferrer">SF Superior Court data</a></li>
    </ul>

    <div className="subtitle">Public Hearing Testimony</div>
    <p>
      Due to the Chronicle's investigation, Supervisor Matt Dorsey called a public
      hearing to examine the program's diversion criteria and implications for public
      safety, among other things. The hearing featured testimony from the District
      Attorney's Office, Public Defender's Office, and the Department of Public Health.
      District Attorney Brooke Jenkins, whose office prosecutes drug court cases, said
      she was appalled by the large influx of diversions due to the abuse of mental
      health diversions allowed by the 2018 state law. “This has allowed violent
      offenders to be admitted into the program,” Jenkins stated, “which is destructive
      to the program and reduces its effectiveness while impacting public safety.”
      Additionally, Jenkins cited data that shows more participants were sent back to
      criminal court in the last three years than have graduated from the program in
      the same time frame. The Department of Public Health echoed this, stating that
      the rate of self-discharge is high and only 10% of participants graduate every
      year.
    </p>
    <p>
      The Public Defender's Office, which typically represents drug court cases,
      disagreed with Jenkins' remarks. Most cases admitted into drug court, according
      to Deputy Public Defender Aaron Morgan, are for low-level crime. Additionally, no
      one is admitted into the program without an assessment of needs, a tailored
      treatment plan, and a determination that the individual will not pose a risk to
      the community. “Diversion through the drug court provides more accountability
      than a guilty plea,” public defender Anita Nabha said. Nabha also recognized
      that the City has not properly invested in the program, waning its effectiveness.
      Currently, the Department of Public Health, who manages drug court cases, is
      struggling to handle 400 clients, despite only being staffed to serve 260; one
      case manager is handling 90 cases due to understaffing.
    </p>
    <ul className="isle-modal-links">
      <li><a href="https://sanfrancisco.granicus.com/player/clip/52421?view_id=10&meta_id=1240530&redirect=true" target="_blank" rel="noopener noreferrer">Hearing testimony (Granicus)</a></li>
      <li><a href="https://sfgov.legistar.com/View.ashx?M=F&ID=15476738&GUID=3D167958-1165-42C9-883E-86D0D5A452B2" target="_blank" rel="noopener noreferrer">Department of Public Health presentation</a></li>
    </ul>

    <div className="subtitle">Conclusion</div>
    <p>
      To conclude the hearing Supervisor Matt Dorsey spoke of potential changes that
      could be made to drug court. To make the court more successful, he suggested that
      individuals should plead guilty before being diverted. Anita Nabha, vehemently
      opposed Dorsey's suggestion. “If we care about public safety in our community,
      we need to be evidence based and not just fearmongering”, she said. Supervisor
      Dorsey closed the hearing by referencing recovery traditions, all of which rely
      on accountability and responsibility to heal. This led him to question if a plea
      or something that gives the City more leverage is needed for the program to be
      successful. Whether or not that is a good decision should depend on expanding the
      Department of Public Health's capacity to manage cases, a transparent approval
      process, and analysis of how many petitions are granted for individuals who have
      committed violent crime.
    </p>
  </RoundupArticleLayout>
);

export default MayDrugCourtInvestigation;
