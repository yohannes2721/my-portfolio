import { useEffect, useState } from 'react'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import ProjectDetails from './pages/ProjectDetails.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'

function App() {
  const [pathname, setPathname] = useState(window.location.pathname)

  useEffect(() => {
    const handleNavigation = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', handleNavigation)
    return () => window.removeEventListener('popstate', handleNavigation)
  }, [])

  let page
  if (pathname === '/') {
    page = <Home />
  } else if (pathname === '/projects') {
    page = <ProjectsPage />
  } else if (pathname.startsWith('/projects/')) {
    page = <ProjectDetails slug={pathname.split('/').filter(Boolean).at(-1)} />
  } else {
    page = <NotFound />
  }

  return (
    <>
      <Navbar />
      {page}
      <Footer />
    </>
  )
}

export default App
