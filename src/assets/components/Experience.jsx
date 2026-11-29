import { IconBuildingHospital, IconWorld } from '@tabler/icons-react'
import { experience } from '../data/portfolioData'

export default function Experience({ id = 'experience' }) {
  return (
    <section id={id} className="section experience-section">
      <div className="section-inner">
        <div className="section-heading"><div><p className="section-label">Experience</p><h2>Building for real workflows.</h2></div><p>Clinical teams, business operations,<br />and an international academic audience.</p></div>
        <div className="experience-list">
          {experience.map((item, index) => {
            const Icon = index === 0 ? IconBuildingHospital : IconWorld
            return (
              <article className="experience-entry" key={item.company}>
                <div className="experience-date"><Icon size={32} stroke={1.25} aria-hidden="true" /><p>{item.year}</p><span>{index === 0 ? 'Hospital operations' : 'Academic web'}</span></div>
                <div className="experience-body">
                  <h3>{item.role}</h3><p className="experience-company">{item.company}</p><p>{item.desc}</p>
                  <details className="experience-details" open={Boolean(id)}>
                    <summary>Responsibilities and contributions</summary>
                    <ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
                    {item.github && <a className="text-link" href={item.github} target="_blank" rel="noreferrer">View internship repository</a>}
                  </details>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
