import { Suspense } from "react"
import { createBrowserRouter, RouterProvider, Outlet, ScrollRestoration } from "react-router-dom"
import Home from "./pages/Home"
import Footer from "./components/Footer"
import TitleRow from "./components/TitleRow"
import Contact from "./pages/Contact"
import { articles } from "./content/articles"
import "./style.scss"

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

// One route per article (plus any child routes like /post/supervisor-updates/:date),
// generated from src/content/articles.js.
const articleRoutes = articles.flatMap(({ slug, component: Page, childRoutes = [] }) => [
  { path: `/post/${slug}`, element: <Page /> },
  ...childRoutes.map(({ path, component: Child = Page }) => ({
    path: `/post/${slug}/${path}`,
    element: <Child />,
  })),
])

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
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
