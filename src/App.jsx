import { Suspense, lazy } from "react"
import { createBrowserRouter, RouterProvider, Outlet, ScrollRestoration } from "react-router-dom"
import Home from "./pages/Home"
import Footer from "./components/Footer"
import TitleRow from "./components/TitleRow"
import Contact from "./pages/Contact"
import { articles, getSectionLabel } from "./content/articles"
import "./style.scss"

const CityCalendar = lazy(() => import("./pages/CityCalendar"))

const Layout = () => (
  <>
    <TitleRow />
    <Suspense fallback={<main className="page-loading" aria-busy="true" />}>
      <Outlet />
    </Suspense>
    <Footer />
    {/* New pages open at the top; back/forward returns to where you were. */}
    <ScrollRestoration />
  </>
)

const ArticleRoute = ({ article, Page }) => {
  const category = getSectionLabel(article.section)
  if (!category) return <Page />

  return (
    <div className="article-page">
      <div className="article-category">{category}</div>
      <Page />
    </div>
  )
}

// One route per article (plus any child routes like /post/supervisor-updates/:date),
// generated from src/content/articles.js.
const articleRoutes = articles.flatMap((article) => {
  const { slug, component: Page, childRoutes = [] } = article
  return [
    { path: `/post/${slug}`, element: <ArticleRoute article={article} Page={Page} /> },
    ...childRoutes.map(({ path, component: Child = Page }) => ({
      path: `/post/${slug}/${path}`,
      element: <ArticleRoute article={article} Page={Child} />,
    })),
  ]
})

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/calendar", element: <CityCalendar /> },
      { path: "/post/contact", element: <Contact /> },
      ...articleRoutes,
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
