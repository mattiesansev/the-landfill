import React, { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import rentControlCover from "/src/rent_control.jpeg"
import supervisorCover from "/src/img/RepsMap.png"
import { authors } from "../authors/authors";
import landfillCover from "/src/header.jpg"
import aboutUsCover from "../img/group.jpg"
import ReactGA from 'react-ga4';
import { useLocation } from 'react-router-dom';
import Logo from "../img/logo_transparent.png"
import treeArticleCover from "../img/cover_tree_article.png"

ReactGA.initialize('G-NR2T70PVBG');

const CATEGORIES = {
  ALL: "all",
  HISTORICAL: "historical",
  POLITICS: "politics",
  FIELD_NOTES: "field-notes"
};

const Home = () => {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || CATEGORIES.ALL;

  useEffect(() => {
    ReactGA.send({ hitType: 'pageview', page: location.pathname });
  }, [location]);

  const posts = [
    {
      id: "how-board-works",
      title: "How the Board of Supervisors Works",
      desc: "Dive into how the board of supervisors functions in San Francisco",
      img: "/img/city_hall_cover.jpg",
      authors: [authors.mattie],
      category: CATEGORIES.POLITICS
    },
    {
      id: "opengov-permitting-contract",
      title: "Lurie's New Permitting System: A Costly Contract Under Scrutiny",
      desc: "A hearing examined the cost, deliverables, and oversight of the OpenGov contract behind San Francisco's permitting overhaul.",
      img: "/img/roundups/sf_permit_building_sf_gov.jpg",
      authors: [authors.destiny],
      category: CATEGORIES.POLITICS
    },
    {
      id: "affordable-housing-go-bonds",
      title: "How San Francisco's Bond Sales Will Fund Affordable Housing",
      desc: "Three bond sources are helping fund construction, preservation, and rental support for more than 1,000 affordable homes.",
      img: "/img/roundups/1939_Market_Street_Affordable_Housing.png",
      authors: [authors.destiny],
      category: CATEGORIES.POLITICS
    },
    {
      id: "public-bank-ballot-measure",
      title: "S.F. Voters will vote to create a public bank this fall",
      desc: "The Board of Supervisors voted 9-2 to place a proposed San Francisco public bank on the November ballot.",
      img: "/img/roundups/sf_public_bank_jackie_fielder_insta.jpg",
      authors: [authors.destiny, authors.mattie],
      category: CATEGORIES.POLITICS
    },
    {
      id: "housing-first-psh-reform",
      title: "S.F. Board of Supervisors move away from Housing First policies",
      desc: "New city-funded permanent supportive housing sites will be required to be drug-free under legislation approved by the Board.",
      img: "/img/city_hall_cover.jpg",
      authors: [authors.destiny, authors.mattie],
      category: CATEGORIES.POLITICS
    },
    {
      id: "inclusionary-housing-fee-cuts",
      title: "S.F. Board of Supervisors slash affordable housing requirements",
      desc: "The Board voted to lower inclusionary housing requirements to 5% and reduce development impact fees.",
      img: "/img/roundups/1939_Market_Street_Affordable_Housing.png",
      authors: [authors.destiny, authors.mattie],
      category: CATEGORIES.POLITICS
    },
    {
      id: "landmark-designation-update-july",
      title: "Landmark Designation Program Update",
      desc: "District 8 approved 21 residential landmark designations, while District 11 advanced a historic designation.",
      img: "/img/city_hall_cover.jpg",
      authors: [authors.destiny, authors.mattie],
      category: CATEGORIES.POLITICS
    },
    {
      id: "affordable-housing-hearing",
      title: "Hearing on inadequate progress on building affordable housing",
      desc: "A hearing examined San Francisco's affordable housing shortfall, funding needs, and options to meet state housing goals.",
      img: "/img/roundups/MOHCD_INCLUSIONARY_IN_LIEU_FEES.jpeg",
      authors: [authors.destiny],
      category: CATEGORIES.POLITICS
    },
    {
      id: "expanding-housing-trust-fund",
      title: "Expanding San Francisco's Housing Trust Fund",
      desc: "The Board is seeking voter approval to expand the Housing Trust Fund as the city faces a projected shortage of affordable housing funds.",
      img: "/img/roundups/1939_Market_Street_Affordable_Housing.png",
      authors: [authors.destiny],
      category: CATEGORIES.POLITICS
    },
    {
      id: "sf-pretrial-services",
      title: "San Francisco Pretrial Services",
      desc: "The Superior Court wants pretrial services transferred to Adult Probation, prompting questions about data, cost, and client support.",
      img: "/img/roundups/sf_pretrial_sf_chronicle.jpg",
      authors: [authors.destiny],
      category: CATEGORIES.POLITICS
    },
    {
      id: "drug-court-investigation",
      title: "Investigation of San Francisco's Drug Court",
      desc: "A hearing explored the drug court's diversion practices, outcomes, and capacity after a San Francisco Chronicle investigation.",
      img: "/img/city_hall_cover.jpg",
      authors: [authors.destiny],
      category: CATEGORIES.POLITICS
    },
    {
      id: "commission-streamlining",
      title: "Commission Streamlining Taskforce - Boards, Commissions, and Advisory Body Eliminations",
      desc: "The Board voted to eliminate 46 commissions, boards, and advisory bodies, drawing divided reactions from the public.",
      img: "/img/roundups/sf_zoo_kqed.jpg",
      authors: [authors.destiny],
      category: CATEGORIES.POLITICS
    },
    {
      id: "financial-incentives-housing",
      title: "Performance of Financial Incentives for Housing",
      desc: "A Budget and Legislative Analyst report found that San Francisco's housing incentives had not overcome feasibility gaps or protected city revenue.",
      img: "/img/roundups/Financial_Incentives_Housing_Building_Permits_Issued.png",
      authors: [authors.destiny],
      category: CATEGORIES.POLITICS
    },
    {
      id: "sf-zoo-loan",
      title: "Board of Supervisors approves loan for the SF Zoo",
      desc: "The Board approved an $8.5 million loan to the San Francisco Zoological Society, with new financial and program oversight requirements.",
      img: "/img/roundups/Zoo_Revenues_and_Expenses.png",
      authors: [authors.destiny],
      category: CATEGORIES.POLITICS
    },
    {
      id: "urban-forestry-history",
      title: "The History of San Francisco's Urban Forest",
      desc: "San Francisco’s urban forest has taken many different shapes over the past century. From sand dunes and sidewalks to a budding urban forest, this article follows the story of the City’s urban forest and its past, present, and future.",
      img: treeArticleCover,
      authors:[authors.destiny],
      category: CATEGORIES.HISTORICAL
    },
    {
      id: "bay-area-landfills",
      title:
        "An analysis and visualization of abandoned and illegal landfills across the Bay Area",
      desc: "We researched and visualized all of the abandoned landfills across the bay area.",
      img: landfillCover,
      authors: [authors.mattie, authors.destiny, authors.nick, authors.maggie],
      category: CATEGORIES.HISTORICAL
    },
    {
      id: "rent-control-analysis",
      title: "Rent control, taxes, and community uproar in San Francisco",
      desc: "A timeline and history of rent control since the 1970s.",
      img: rentControlCover,
      authors: [authors.mattie, authors.destiny, authors.nick, authors.maggie],
      category: CATEGORIES.HISTORICAL
    },
    {
      id: "supervisor-updates",
      title: "What is my district supervisor up to?",
      desc: "Weekly recaps of SF Board of Supervisors meetings - votes, debates, and decisions that affect your neighborhood.",
      img: supervisorCover,
      imgFit: "contain",
      authors: [authors.mattie],
      category: CATEGORIES.POLITICS
    },
    {
      id: "about",
      title: "Learn more about our team!",
      desc: "Curious to learn about the people who put this site together?",
      img: aboutUsCover,
      imgPosition: "50% 15%",
      authors: [],
      category: CATEGORIES.ALL
    },
  ];

  const filteredPosts = activeCategory === CATEGORIES.ALL
    ? posts
    : posts.filter(post => post.category === activeCategory);

  return (
    <div className="home">
      <div className="section-header">
        <Link to="/" className="logo-link">
          <img src={Logo} alt="The Bay Area Data Dump" className="home-logo" />
        </Link>
        <h1 className="section-heading">The Bay Area Data Dump</h1>
        <p className="section-subheading">
          The Bay Area Data Dump is a local news blog run by four San Francisco
          residents and enthusiasts. Come hang out with us while we write about
          anything and everything that we find interesting about the Bay Area,
          from abandoned landfills to scenic bus routes!
        </p>
      </div>
      <div className="posts">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <div className="post" key={post.id}>
              <Link className="link" to={`/post/${post.id}`}>
                <div className="img" style={post.imgFit ? { background: '#e2eef3' } : undefined}>
                  <img src={post.img} alt="" style={{ objectFit: post.imgFit, objectPosition: post.imgPosition }} />
                </div>
                <div className="content">
                  <div className="title">{post.title}</div>
                  <div className="description">{post.desc}</div>
                </div>
              </Link>
            </div>
          ))
        ) : (
          <div className="no-posts">
            <p>We're hard at work here! Come back soon :)</p>
          </div>
        )}
      </div>
    </div>
  );
};
export default Home;
