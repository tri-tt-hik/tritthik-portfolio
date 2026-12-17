import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { detailedProjects } from '../data/projectDetails'
import ProjectWorkflow from './ProjectWorkflow'

export default function ProjectDetail({ project, introComplete }) {
  const reducedMotion = useReducedMotion()
  const heading = useRef(null)
  useEffect(() => {
    if (introComplete) heading.current?.focus({ preventScroll: true })
  }, [introComplete])
  const next = detailedProjects[(detailedProjects.indexOf(project) + 1) % detailedProjects.length]
  return (
    <motion.article className={`project-detail project-${project.slug}`} initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: [.22, 1, .36, 1] }}>
      <header className="section-inner project-detail-header">
        <a className="text-link back-link" href="#projects">Back to all projects</a>
        <p className="project-category">{project.category}</p>
        <h1 id="project-heading" ref={heading} tabIndex={-1}>{project.title}</h1>
        <p className="detail-deck">{project.desc}</p>
        <div className="detail-meta"><span>{project.context}</span><span>{project.role}</span></div>
        <ProjectWorkflow project={project} />
      </header>
      <div className="section-inner project-detail-layout">
        <div className="detail-main">
          <section aria-labelledby="project-context"><p className="section-label">The context</p><h2 id="project-context">{project.question}</h2><p>{project.previewContext}</p>{project.overview.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>
          {project.screenshots && <section aria-labelledby="project-screenshots">
            <h2 id="project-screenshots">Inside MedAudit AI</h2>
            <p>Application screenshots with synthetic patient and insurance records.</p>
            <div className="project-screenshot-gallery">
              {project.screenshots.map(({ src, alt, caption }) => (
                <figure key={src}>
                  <a href={src} target="_blank" rel="noreferrer" aria-label={`Open screenshot of ${caption.toLowerCase()}`}><img src={src} alt={alt} width={1265} height={712} loading="lazy" /></a>
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>}
          <section aria-labelledby="project-implementation"><h2 id="project-implementation">What I built</h2>
            <div className="implementation-list">{project.implementation.map(item => <div key={item.title}><h3>{item.title}</h3><p>{item.text}</p></div>)}</div>
          </section>
          <section aria-labelledby="project-contributions"><h2 id="project-contributions">Key contributions</h2><ul className="detail-highlights">{[...project.highlights, ...project.additionalHighlights].map(point => <li key={point}>{point}</li>)}</ul></section>
          <section className="project-result" aria-labelledby="project-result"><h2 id="project-result">The result</h2><p>{project.outcome}</p></section>
        </div>
        <aside className="detail-sidebar">
          <h2>Project at a glance</h2>
          <dl><div><dt>Focus</dt><dd>{project.category}</dd></div><div><dt>My work</dt><dd>{project.role}</dd></div></dl>
          <h3>Technologies</h3><ul className="tech-list">{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
          <a className="button button-primary" href={project.github} target="_blank" rel="noreferrer">View source on GitHub</a>
          {project.resumeGithub && <a className="text-link" href={project.resumeGithub} target="_blank" rel="noreferrer">Additional repository from résumé</a>}
          <a className="text-link" href="#contact">Ask me about this project</a>
        </aside>
      </div>
      <nav className="section-inner next-project" aria-label="More projects"><p>Another project</p><a href={`#/projects/${next.slug}`}>{next.shortTitle}</a><a className="text-link" href="#projects">Browse all projects</a></nav>
    </motion.article>
  )
}
