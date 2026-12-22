import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom"
import Home from "./pages/Home"
import Footer from "./components/Footer"
import "./style.scss"
import LandfillMap from "./pages/posts/LandfillMap"
import AboutUs from "./pages/AboutUs"
import TitleRow from "./components/TitleRow"
import Contact from "./pages/Contact";
import Parcels from "./pages/posts/RentControl"
import SupervisorUpdates from "./pages/posts/SupervisorUpdates"
import WeeklyReport from "./pages/posts/WeeklyReport"
import UrbanForestryHistory from "./pages/posts/UrbanForestryHistory"
import MonthlyRoundup from "./pages/posts/MonthlyRoundup"
import HowBoardWorks from "./pages/posts/HowBoardWorks"
import AffordableHousingBonds from "./pages/posts/AffordableHousingBonds"
import SeptemberPermittingContract from "./pages/posts/SeptemberPermittingContract"
import SeptemberAffordableHousing from "./pages/posts/SeptemberAffordableHousing"
import MayDrugCourtInvestigation from "./pages/posts/monthlyRoundup/MayDrugCourtInvestigation"
import MayCommissionStreamlining from "./pages/posts/monthlyRoundup/MayCommissionStreamlining"
import MayFinancialIncentivesHousing from "./pages/posts/monthlyRoundup/MayFinancialIncentivesHousing"
import MaySfZooLoan from "./pages/posts/monthlyRoundup/MaySfZooLoan"
import JuneAffordableHousingHearing from "./pages/posts/monthlyRoundup/JuneAffordableHousingHearing"
import JuneHousingTrustFund from "./pages/posts/monthlyRoundup/JuneHousingTrustFund"
import JunePretrialServices from "./pages/posts/monthlyRoundup/JunePretrialServices"
import JulyPublicBankBallotMeasure from "./pages/posts/monthlyRoundup/JulyPublicBankBallotMeasure"
import JulyHousingFirstReform from "./pages/posts/monthlyRoundup/JulyHousingFirstReform"
import JulyInclusionaryHousingFeeCuts from "./pages/posts/monthlyRoundup/JulyInclusionaryHousingFeeCuts"
import JulyLandmarkDesignationUpdate from "./pages/posts/monthlyRoundup/JulyLandmarkDesignationUpdate"

const Layout = () => {
  return (
    <>
      <TitleRow />
      <Outlet />
      <Footer />
    </>
  )
}
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/post/bay-area-landfills",
        element: <LandfillMap />,
      },
      {
        path: "/post/about",
        element: <AboutUs />,
      },
      {
        path:"/post/contact",
        element: <Contact/>
      },
      {
        path: "/post/rent-control-analysis",
        element: <Parcels />
      },
      {
        path: "/post/supervisor-updates",
        element: <SupervisorUpdates />
      },
      {
        path: "/post/supervisor-updates/:date",
        element: <WeeklyReport />
      },
      {
        path: "/post/urban-forestry-history",
        element: <UrbanForestryHistory/>
      },
      {
        path: "/post/monthly-roundup",
        element: <MonthlyRoundup />
      },
      {
        path: "/post/monthly-roundup/:month",
        element: <MonthlyRoundup />
      },
      {
        path: "/post/drug-court-investigation",
        element: <MayDrugCourtInvestigation />
      },
      {
        path: "/post/commission-streamlining",
        element: <MayCommissionStreamlining />
      },
      {
        path: "/post/financial-incentives-housing",
        element: <MayFinancialIncentivesHousing />
      },
      {
        path: "/post/sf-zoo-loan",
        element: <MaySfZooLoan />
      },
      {
        path: "/post/affordable-housing-hearing",
        element: <JuneAffordableHousingHearing />
      },
      {
        path: "/post/expanding-housing-trust-fund",
        element: <JuneHousingTrustFund />
      },
      {
        path: "/post/sf-pretrial-services",
        element: <JunePretrialServices />
      },
      {
        path: "/post/public-bank-ballot-measure",
        element: <JulyPublicBankBallotMeasure />
      },
      {
        path: "/post/housing-first-psh-reform",
        element: <JulyHousingFirstReform />
      },
      {
        path: "/post/inclusionary-housing-fee-cuts",
        element: <JulyInclusionaryHousingFeeCuts />
      },
      {
        path: "/post/landmark-designation-update-july",
        element: <JulyLandmarkDesignationUpdate />
      },
      {
        path: "/post/how-board-works",
        element: <HowBoardWorks />
      },
      {
        path: "/post/affordable-housing-bonds",
        element: <AffordableHousingBonds />
      },
      {
        path: "/post/opengov-permitting-contract",
        element: <SeptemberPermittingContract />
      },
      {
        path: "/post/affordable-housing-go-bonds",
        element: <SeptemberAffordableHousing />
      },
    ],
  },
])
function App() {
  return (
    <div className="app">
      <div className="container">
        <RouterProvider router={router} />
      </div>
    </div>
  )
}

export default App
