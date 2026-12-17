import { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import './assets/styles/global.css'
import './assets/styles/presentation.css'
import Navbar from './assets/components/Navbar'
import Hero from './assets/components/Hero'
import About from './assets/components/About'
import Education from './assets/components/Education'
import Certifications from './assets/components/Certifications'
import Experience from './assets/components/Experience'
import Skills from './assets/components/Skills'
import Projects from './assets/components/Projects'
import Achievements from './assets/components/Achievements'
import Contact from './assets/components/Contact'
import Footer from './assets/components/Footer'
import { detailedProjects } from './assets/data/projectDetails'
import CosmicBackground from './assets/components/CosmicBackground'
import PortfolioFlight from './assets/components/PortfolioFlight'
import OpeningSequence from './assets/components/OpeningSequence'

const ProjectDetail = lazy(() => import('./assets/components/ProjectDetail'))

const subscribe = callback => {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}
const getHash = () => window.location.hash

const scenes = [
  {
    chapter: 'projects',
    label: 'Projects',
    stops: detailedProjects.length,
    content: <Projects orbital />,
  },
  { chapter: 'experience', label: 'Experience', content: <Experience id={null} /> },
  { chapter: 'about', label: 'About', content: <About id={null} /> },
  { chapter: 'skills', label: 'Skills', content: <Skills id={null} /> },
  { chapter: 'education', label: 'Education', content: <Education id={null} /> },
  { chapter: 'certifications', label: 'Certifications', content: <Certifications id={null} /> },
  { chapter: 'achievements', label: 'Achievements', content: <Achievements id={null} /> },
  { chapter: 'contact', label: 'Contact', content: <><Contact id={null} /><Footer /></> },
]

function App() {
  const flightRef = useRef(null)
  const [activeFlight, setActiveFlight] = useState(null)
  const [introComplete, setIntroComplete] = useState(false)
  const hash = useSyncExternalStore(subscribe, getHash, () => '')
  const isDetail = hash.startsWith('#/projects/')
  const project = detailedProjects.find(item => hash === `#/projects/${item.slug}`)

  useEffect(() => {
    document.title = project
      ? `${project.shortTitle} | Tritthik Thilagar`
      : 'Tritthik Thilagar | AI & Full-Stack Developer'
    if (!introComplete) return
    const frame = requestAnimationFrame(() => {
      if (isDetail) {
        window.scrollTo({ top: 0, behavior: 'instant' })
        if (!project) document.getElementById('project-heading')?.focus({ preventScroll: true })
      } else if (/^#[a-z-]+$/.test(hash)) {
        const target = document.getElementById(hash.slice(1))
        target?.scrollIntoView({ behavior: target.classList.contains('flight-anchor') ? 'instant' : 'auto' })
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [hash, isDetail, project, introComplete])

  return (
    <OpeningSequence complete={introComplete} onComplete={setIntroComplete}>
      <CosmicBackground flightRef={isDetail ? null : flightRef} showAurora={Boolean(project)} orbitActive={activeFlight === '#projects'} />
      <a className="skip-link" href="#main-content" onClick={event => {
        event.preventDefault()
        const main = document.getElementById('main-content')
        main?.focus({ preventScroll: true })
        main?.scrollIntoView()
      }}>Skip to content</a>
      <Navbar isDetail={isDetail} activeFlight={activeFlight} />
      <main id="main-content" tabIndex={-1}>
        {isDetail ? (
          project ? <Suspense fallback={null}>
            <ProjectDetail key={project.slug} project={project} introComplete={introComplete} />
          </Suspense> : (
            <section className="section section-inner missing-project">
              <h1 id="project-heading" tabIndex={-1}>Project not found</h1>
              <p>Choose one of my projects to see its full details.</p>
              <a className="button" href="#projects">Browse projects</a>
            </section>
          )
        ) : (
          <>
            <Hero />
            <PortfolioFlight flightRef={flightRef} scenes={scenes} onActiveChange={setActiveFlight}>
              <Projects />
              <Experience />
              <About />
              <Skills />
              <Education />
              <Certifications />
              <Achievements />
              <Contact />
              <Footer />
            </PortfolioFlight>
          </>
        )}
      </main>
      {isDetail && <Footer />}
    </OpeningSequence>
  )
}

export default App
