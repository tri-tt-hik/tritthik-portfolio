import { useRef } from 'react'
import { IconArrowDown, IconArrowUpRight } from '@tabler/icons-react'
import { detailedProjects } from '../data/projectDetails'
import ProjectWorkflow from './ProjectWorkflow'
import { useProjectOrbit } from './useProjectOrbit'
import './Projects.css'

const illustratedPreviews = {
  'monet-style-transfer': 'A garden photograph blends into an Impressionist painting',
  'real-time-deepfake-detection': 'A face in a film frame with visual analysis marks',
  'driver-assistance': 'Cars on a night road with object detection boxes',
}

function ProjectPreview({ project }) {
  const screenshot = project.screenshots?.[0]
  const illustration = illustratedPreviews[project.slug]

  if (!screenshot && !illustration) return <ProjectWorkflow project={project} compact />

  return (
    <figure className={`orbit-preview${screenshot ? ' orbit-preview-screenshot' : ''}`}>
      <img src={screenshot?.src ?? `/projects/previews/${project.slug}.webp`}
        alt={screenshot?.alt ?? illustration} decoding="async" />
      <figcaption>{screenshot ? `${screenshot.caption} · Synthetic data` : 'Project illustration'}</figcaption>
    </figure>
  )
}

function moveGlassHighlight(event) {
  if (event.pointerType !== 'mouse') return
  const card = event.currentTarget
  const { left, top, width, height } = card.getBoundingClientRect()
  card.style.setProperty('--glass-pointer-x', `${(event.clientX - left) / width * 100}%`)
  card.style.setProperty('--glass-pointer-y', `${(event.clientY - top) / height * 100}%`)
}

function ProjectCard({ project }) {
  return (
    <article className={`orbit-card project-${project.slug}`} onPointerMove={moveGlassHighlight}>
      <span className="orbit-glass-flow" aria-hidden="true"><span className="orbit-glass-trails" /></span>
      <ProjectPreview project={project} />
      <div className="orbit-card-body">
        <p className="orbit-category">{project.category}</p>
        <h3><a className="orbit-project-link" href={`#/projects/${project.slug}`}>{project.shortTitle}</a></h3>
        <p className="orbit-summary">{project.summary}</p>
        <ul className="orbit-tech" aria-label="Technologies">
          {project.tech.map(tech => <li key={tech}>{tech}</li>)}
        </ul>
        <div className="orbit-card-footer">
          <span aria-hidden="true">View project <IconArrowUpRight size={16} /></span>
          <a className="orbit-repo" href={project.github} target="_blank" rel="noreferrer"
            aria-label={`${project.shortTitle} on GitHub`}>GitHub</a>
        </div>
      </div>
    </article>
  )
}

export default function Projects({ orbital = false }) {
  const sectionRef = useRef(null)
  useProjectOrbit(sectionRef, orbital)

  return (
    <section ref={sectionRef} id={orbital ? undefined : 'projects'} aria-labelledby="projects-heading"
      className={`projects-section project-orbit${orbital ? ' is-orbital' : ''}`}>
      <header className="orbit-heading">
        <p>Projects</p>
        <h2 id="projects-heading">From models to<br className="orbit-heading-break" /> working software.</h2>
        <p>Applied AI and full-stack builds.</p>
      </header>
      <div className="orbit-field" tabIndex={orbital ? -1 : undefined}>
        {orbital && <>
          <canvas className="orbit-path" aria-hidden="true" />
          <canvas className="orbit-star-band" aria-hidden="true" />
        </>}
        {detailedProjects.map(project => (
          <div className="orbit-position" key={project.slug}><ProjectCard project={project} /></div>
        ))}
      </div>
      {orbital && <div className="orbit-indicator">
        <IconArrowDown size={16} aria-hidden="true" />
        <div className="orbit-meter" aria-hidden="true" />
        <span>Scroll to orbit</span>
        <span className="orbit-counter" aria-hidden="true">1 / {detailedProjects.length}</span>
      </div>}
    </section>
  )
}
