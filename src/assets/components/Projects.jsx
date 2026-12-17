import { useEffect, useId, useRef } from 'react'
import { IconArrowDown, IconArrowUpRight } from '@tabler/icons-react'
import { detailedProjects } from '../data/projectDetails'
import ProjectWorkflow from './ProjectWorkflow'
import { useProjectOrbit } from './useProjectOrbit'
import glassDisplacement from '../images/project-glass-displacement.png?inline'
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

function ProjectCard({ project }) {
  const reflection = useRef(null)
  const reflectionFrame = useRef(0)
  const hoverMotion = useRef(null)

  useEffect(() => {
    hoverMotion.current = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    return () => cancelAnimationFrame(reflectionFrame.current)
  }, [])

  function moveReflection({ pointerType, currentTarget, clientX, clientY }) {
    if (pointerType !== 'mouse' || !hoverMotion.current?.matches) return
    cancelAnimationFrame(reflectionFrame.current)
    reflectionFrame.current = requestAnimationFrame(() => {
      if (!reflection.current || currentTarget.closest('[data-orbit-scrolling]')) return
      const bounds = currentTarget.getBoundingClientRect()
      const x = (clientX - bounds.left - bounds.width / 2) * .32
      const y = (clientY - bounds.top - bounds.height / 2) * .19
      reflection.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
    })
  }

  return (
    <article className={`orbit-card project-${project.slug}`} onPointerMove={moveReflection}
      onPointerLeave={() => cancelAnimationFrame(reflectionFrame.current)}>
      <span className="orbit-card-reflection" aria-hidden="true"><span ref={reflection} /></span>
      <ProjectPreview project={project} />
      <div className="orbit-card-body">
        <p className="orbit-category">{project.category}</p>
        <h3><a className="orbit-project-link" href={`#/projects/${project.slug}`}>{project.shortTitle}</a></h3>
        <p className="orbit-summary">{project.summary}</p>
        <ul className="orbit-tech" aria-label="Technologies">
          {project.tech.map(tech => <li key={tech}>{tech}</li>)}
        </ul>
        <div className="orbit-card-footer">
          <span className="orbit-card-action" aria-hidden="true">View project <IconArrowUpRight size={15} /></span>
          <a className="orbit-repo" href={project.github} target="_blank" rel="noreferrer"
            aria-label={`${project.shortTitle} on GitHub`}>GitHub</a>
        </div>
      </div>
    </article>
  )
}

export default function Projects({ orbital = false }) {
  const sectionRef = useRef(null)
  const refractionId = `project-glass-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  useProjectOrbit(sectionRef, orbital)

  return (
    <section ref={sectionRef} id={orbital ? undefined : 'projects'} aria-labelledby="projects-heading"
      style={orbital ? { '--orbit-lens-distortion': `url("#${refractionId}")` } : undefined}
      className={`projects-section project-orbit${orbital ? ' is-orbital' : ''}`}>
      {orbital && <svg className="orbit-lens-filter" aria-hidden="true" width="0" height="0">
        <defs>
          <filter id={refractionId} x="0" y="0" width="1" height="1"
            filterUnits="objectBoundingBox" primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
            <feImage href={glassDisplacement} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="bevel" />
            <feDisplacementMap in="SourceGraphic" in2="bevel" scale=".067" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>}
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
          <div className="orbit-position" key={project.slug}>
            <span className="orbit-card-lens" aria-hidden="true" />
            <ProjectCard project={project} />
          </div>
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
