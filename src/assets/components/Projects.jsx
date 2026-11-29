import { useReducedMotion } from 'motion/react'
import { detailedProjects } from '../data/projectDetails'
import ProjectWorkflow from './ProjectWorkflow'

export default function Projects({ project: selectedProject, first }) {
  const reducedMotion = useReducedMotion()
  const tilt = event => {
    if (event.pointerType !== 'mouse' || reducedMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--tilt-x', `${(event.clientY - bounds.top - bounds.height / 2) / bounds.height * -5}deg`)
    event.currentTarget.style.setProperty('--tilt-y', `${(event.clientX - bounds.left - bounds.width / 2) / bounds.width * 5}deg`)
  }
  const resetTilt = event => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }
  return (
    <section id={selectedProject ? undefined : 'projects'} className="section projects-section">
      <div className="section-inner">
        <div className="section-heading">
          <div><p className="section-label">Projects</p><h2>From models to working software.</h2></div>
          {(!selectedProject || first) && <p>Applied AI and full-stack builds.<br />The problems, the pipelines, and what I built.</p>}
        </div>
        <div className="projects-grid">
          {(selectedProject ? [selectedProject] : detailedProjects).map(project => (
            <article className={`project-card project-${project.slug}`} key={project.slug}>
              <a className="project-cover-link" href={`#/projects/${project.slug}`} aria-label={`Read about ${project.shortTitle}`} tabIndex={-1} onPointerMove={tilt} onPointerLeave={resetTilt}>
                {project.screenshots ? (
                  <figure className="project-screenshot-cover">
                    <img src={project.screenshots[0].src} alt={project.screenshots[0].alt} width={1265} height={712} />
                    <figcaption>{project.screenshots[0].caption} · Synthetic data</figcaption>
                  </figure>
                ) : <ProjectWorkflow project={project} compact />}
              </a>
              <div className="project-card-body">
                <p className="project-category">{project.category}</p>
                <h3><a href={`#/projects/${project.slug}`}>{project.shortTitle}</a></h3>
                <p className="project-summary">{project.summary}</p>
                <ul className="tech-list" aria-label={`${project.shortTitle} technologies`}>
                  {project.tech.map(tech => <li key={tech}>{tech}</li>)}
                </ul>
                <div className="project-card-links">
                  <a className="text-link" href={`#/projects/${project.slug}`}>View project details</a>
                  <a className="repo-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.shortTitle} on GitHub`}>GitHub</a>
                </div>
              </div>
              <div className="project-context-preview">
                <h4>Project context</h4>
                <p>{project.previewContext}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
