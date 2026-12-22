import React from "react";
import { authors } from "../../../authors/authors";
import RoundupArticleLayout from "./RoundupArticleLayout";

const JunePretrialServices = () => (
  <RoundupArticleLayout
    title="San Francisco Pretrial Services"
    postDate="June 11, 2026"
    authors={[authors.destiny]}
    subtitle="The San Francisco Pretrial Diversion Project is contracted by the city to provide pretrial services as an alternative to cash bail and detention. After nearly fifty years of partnership, the Superior Court of San Francisco has requested all pretrial services be transferred to the city’s Adult Probation Department. Transitioning pretrial services will take time, and according to many SF Pretrial advocates, be detrimental to clients."
  >
    <div className="subtitle">What Is SF Pretrial?</div>
    <p>
      Typically, when an individual is arrested, they either must wait in jail until
      their trial or provide cash bail to await trial outside of jail. So, while an
      individual is technically innocent until proven guilty, they’re still
      incarcerated without a guilty verdict. To rectify this the San Francisco
      Pretrial Diversion Project, known as SF Pretrial, has worked with the Sheriff’s
      Department on alternatives to incarceration.
    </p>
    <p>
      For nearly fifty years, SF Pretrial has provided alternatives to incarceration
      with the goal of improving individual outcomes and avoiding future arrests. In
      collaboration with law enforcement agencies, SF Pretrial created public safety
      and risk assessments to determine if an individual can await trial outside of
      jail. If the individual passes the assessment, they can be enrolled in one of
      SF Pretrial’s diversion or supervision programs.
    </p>
    <p>
      A client could be enrolled in a program like Pretrial Diversion (PTD) which
      pairs them with a case manager and treatment plan. Once complete a client’s
      misdemeanor charges will be dropped by the Superior Court. Clients can also be
      placed in release programs that provide support for meeting all court dates,
      connecting to housing services, and treatment plans at varying levels of
      intensity.
    </p>

    <div className="subtitle">Dispute Over Data</div>
    <p>
      Now, after five decades of developing programs and assessments, SF Pretrial is
      entering their last contract with the city. At the request of the Superior
      Court, pretrial services are now being shifted to the city’s Adult Probation
      Department.
    </p>
    <p>
      The reason, according to Court Executive Officer Brandon Riley, is due to a lack
      of transparency, accountability, and oversight. This mainly stems from a
      dispute over data. An analysis of SF Pretrial’s work by the Sheriff’s
      Department indicated over 90% of clients in diversion programs made their court
      dates and were not arraigned on new charges. “This is a pretty stable statistic
      going back several years” according to Nick Manard of the Budget and
      Legislative Analyst Office.
    </p>
    <p>
      According to the Superior Court, none of the statistics in relation to SF
      Pretrial are stable. The Court found in 2025 court appearances hovered around
      80% while those not arraigned on new charges were closer to 70%. As the Board
      of Supervisors pointed out at committee, it is rare for two city departments
      to have opposing data.
    </p>
    <p>
      “Are you aware the Sheriff’s Department and the Public Defender’s Officer
      dispute your data and your interpretation of the work of pre-trial?” said
      Supervisor Walton during the Superior Courts budget review. Supervisor Connie
      Chan also pushed back, stating she fundamentally disagrees with the transfer of
      pretrial services. In response, Brandon Riley of the Superior Court said their
      data is “honest and true”.
    </p>

    <div className="subtitle">Transition and Public Comment</div>
    <p>
      The cost of moving pretrial services to the Adult Probation Department was
      also questioned, since the transition will increase costs to the city by $4
      million annually. This increased cost, according to Riley, will result in
      better quality work. Riley’s claim was disputed during public comment. “How
      will city hall explain this to its constituents as costs increase while public
      safety outcomes decrease?” said Cassie Dibble of the ACLU of Northern
      California.
    </p>
    <p>
      SF Pretrial advocates warned the transition will upend decades of community
      and trust building with pretrial clients. “A law enforcement agency will
      never possess the neutrality that SF Pretrial possesses, and clients will
      never trust Adult Probation because they have already been harmed by the
      justice system” said a case manager with SF Pretrial. Her sentiment was
      applauded by the audience, and a throughline in the rest of public comment.
    </p>

    <div className="subtitle">Board Action</div>
    <p>
      A transition plan has yet to be seen, even by the Sheriff’s Department. “Based
      on the one meeting I had with the adult probation chief” said Sheriff Miyamoto,
      “they were looking towards a model for public safety assessments at the front
      end of pretrial diversion that relied on technology”. Since there was no plan,
      Sheriff Miyamoto expressed support for a deliberate and thoughtful transition
      process that allows his department to keep providing pretrial services.
      However, SF Pretrial CEO David Moore said that his organization “is not
      inclined to participate in a peaceful transition”.
    </p>
    <p>
      To ensure a smooth transition the Board of Supervisors approved a one-year
      contract between the Sheriff’s Department and SF Pretrial and put two years of
      funds for the contract on reserve. If the transition of pretrial services to
      the Adult Probation Department takes longer than a year, the Sheriff’s
      Department can request those funds be released from reserve so pretrial
      services can continue to be provided.
    </p>
  </RoundupArticleLayout>
);

export default JunePretrialServices;
