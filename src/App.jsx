import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Projects from './pages/Projects.jsx'
import ProjectDetails from './pages/ProjectDetails.jsx'
import Services from './pages/Services.jsx'
import Contact from './pages/Contact.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight
      setProgress(scrollable > 0 ? window.scrollY / scrollable : 0)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
  )
}

function RouteEffects({ pathname }) {
  const observerRef = useRef(null)
  const mutationRef = useRef(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      const elements = document.querySelectorAll('[data-reveal]')
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    observerRef.current?.disconnect()
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observerRef.current?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )

    const observeElements = () => {
      document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach(
        (element) => observerRef.current?.observe(element)
      )
    }

    observeElements()
    mutationRef.current?.disconnect()
    mutationRef.current = new MutationObserver(observeElements)
    mutationRef.current.observe(document.querySelector('main') ?? document.body, {
      childList: true,
      subtree: true,
    })

    return () => {
      observerRef.current?.disconnect()
      mutationRef.current?.disconnect()
    }
  }, [pathname])

  return null
}

export default function App() {
  const { pathname } = useLocation()

  return (
    <>
      <ScrollProgress />
      <ScrollToTop />
      <RouteEffects pathname={pathname} />
      <Navbar />
      <main className="route-enter" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
