import { useEffect, useSyncExternalStore } from 'react'
import './assets/styles/global.css'
import './assets/styles/presentation.css'
import Navbar from './assets/components/Navbar'
import Hero from './assets/components/Hero'
import About from './assets/components/About'
import Education from './assets/components/Education'
import Experience from './assets/components/Experience'
import Skills from './assets/components/Skills'
import Projects from './assets/components/Projects'
import ProjectDetail from './assets/components/ProjectDetail'
import Achievements from './assets/components/Achievements'
import Contact from './assets/components/Contact'
import Footer from './assets/components/Footer'
import { detailedProjects } from './assets/data/projectDetails'
import CosmicBackground from './assets/components/CosmicBackground'

const subscribe = callback => {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}
const getHash = () => window.location.hash

function App() {
  const hash = useSyncExternalStore(subscribe, getHash, () => '')
  const isDetail = hash.startsWith('#/projects/')
  const project = detailedProjects.find(item => hash === `#/projects/${item.slug}`)

  useEffect(() => {
    document.title = project
      ? `${project.shortTitle} | Tritthik Thilagar`
      : 'Tritthik Thilagar | AI & Full-Stack Developer'
    const frame = requestAnimationFrame(() => {
      if (isDetail) {
        window.scrollTo({ top: 0, behavior: 'instant' })
        document.getElementById('project-heading')?.focus({ preventScroll: true })
      } else if (/^#[a-z-]+$/.test(hash)) {
        document.getElementById(hash.slice(1))?.scrollIntoView()
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [hash, isDetail, project])

  return (
    <>
      <CosmicBackground />
      <a className="skip-link" href="#main-content" onClick={event => {
        event.preventDefault()
        const main = document.getElementById('main-content')
        main?.focus({ preventScroll: true })
        main?.scrollIntoView()
      }}>Skip to content</a>
      <Navbar isDetail={isDetail} />
      <main id="main-content" tabIndex={-1}>
        {isDetail ? (
          project ? <ProjectDetail key={project.slug} project={project} /> : (
            <section className="section section-inner missing-project">
              <h1 id="project-heading" tabIndex={-1}>Project not found</h1>
              <p>Choose one of my projects to see its full details.</p>
              <a className="button" href="#projects">Browse projects</a>
            </section>
          )
        ) : (
          <>
            <Hero />
            <Projects />
            <Experience />
            <About />
            <Skills />
            <Education />
            <Achievements />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}

export default App
