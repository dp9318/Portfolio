import { useState, useEffect, useRef, useCallback } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Navigation, type AppRoute } from './components/navigation/Navigation'
import { HeroSection } from './sections/Hero/HeroSection'
import { ProjectsSection } from './sections/Projects/ProjectsSection'
import { ProjectsPage } from './sections/Projects/ProjectsPage'
import { ExperienceSection } from './sections/Experience/ExperienceSection'
import { SkillsSection } from './sections/Skills/SkillsSection'
import { EducationSection } from './sections/Education/EducationSection'
import { ContactSection } from './sections/Contact/ContactSection'
import { Footer } from './sections/Contact/Footer'
import { ThemeProvider } from './context/ThemeContext'
import { SmoothScrollProvider, useSmoothScroll } from './components/motion'
import { ScrollToTop } from './components/ui'

function normalizeRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/'
  return cleaned === '/projects' ? '/projects' : '/'
}

function AppContent() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/'
  )
  const pendingHashRef = useRef<string | null>(null)
  const { scrollTo, scrollToTop } = useSmoothScroll()

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname))
      if (window.location.hash) {
        pendingHashRef.current = window.location.hash
      }
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    document.title =
      route === '/projects'
        ? 'All Projects — Dipankar Kumar'
        : 'Dipankar Kumar — Software Engineer'

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 60)

    if (route === '/' && pendingHashRef.current) {
      const targetHash = pendingHashRef.current
      pendingHashRef.current = null
      const scrollTimer = window.setTimeout(() => {
        scrollTo(targetHash, -80)
      }, 40)
      return () => {
        window.clearTimeout(refreshTimer)
        window.clearTimeout(scrollTimer)
      }
    }

    return () => window.clearTimeout(refreshTimer)
  }, [route, scrollTo])

  const navigate = useCallback(
    (targetRoute: AppRoute, hash?: string) => {
      const nextUrl = hash ? `/${hash}` : targetRoute
      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.pushState(null, '', nextUrl)
      }

      if (targetRoute === route) {
        if (hash) {
          scrollTo(hash, -80)
        } else {
          scrollToTop()
        }
        return
      }

      pendingHashRef.current = hash ?? null
      setRoute(targetRoute)
      if (!hash) {
        scrollToTop(true)
      }
    },
    [route, scrollTo, scrollToTop]
  )

  return (
    <>
      {/* Continuous Pencil-Drawn Margin Layer */}
      <div className="sketch-journey-container" aria-hidden="true">
        <div className="sketch-journey-rail sketch-journey-left" />
        <div className="sketch-journey-rail sketch-journey-right" />
      </div>

      {/* Content layer */}
      <div className="app-wrapper">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navigation currentRoute={route} onNavigate={navigate} />
        <main id="main-content" tabIndex={-1} style={{ outline: 'none' }}>
          {route === '/projects' ? (
            <ProjectsPage onBackHome={() => navigate('/')} />
          ) : (
            <>
              <HeroSection />
              <ProjectsSection onSeeMore={() => navigate('/projects')} />
              <ExperienceSection />
              <SkillsSection />
              <EducationSection />
              <ContactSection />
            </>
          )}
        </main>
        <Footer />
      </div>
      <ScrollToTop />
    </>
  )
}

function App() {
  return (
    <ThemeProvider>
      <SmoothScrollProvider>
        <AppContent />
      </SmoothScrollProvider>
    </ThemeProvider>
  )
}

export default App