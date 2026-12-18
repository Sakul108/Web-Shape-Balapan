import './index.css'
import { useEffect } from 'react'
import { useLocation, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './components/Home'
import Vision from './components/Vision'
import Team from './components/Team'
import Stories from './components/Stories'
import Projects from './components/Projects'
import KaskiCaseStudy from './components/KaskiCaseStudy'
import Contact from './components/Contact'
import Analytics from './components/Analytics'
import MathsCaseStudy from "./components/MathsCaseStudy"

// Scroll to top on page change, unless the link points to a section
function ScrollToTop() {
  const { pathname, hash, search } = useLocation()

  useEffect(() => {
    const hasSection = hash || new URLSearchParams(search).get("section")
    if (hasSection) return

    window.scrollTo(0, 0)
  }, [pathname, hash, search])

  return null
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Analytics />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vision" element={<Vision />} />
        <Route path="/team" element={<Team />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/kaski-case-study" element={<KaskiCaseStudy />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/projects/final-ten-minutes-case-study" element={<MathsCaseStudy />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App