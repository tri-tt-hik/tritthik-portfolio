import { IconSchool } from '@tabler/icons-react'
import { education } from '../data/portfolioData'

export default function Education({ id = 'education' }) {
  return (
    <section id={id} className="section education-section">
      <div className="section-inner">
        <div className="section-heading"><div><p className="section-label">Education</p><h2>Academic foundation.</h2></div><IconSchool className="education-symbol" size={54} stroke={1} aria-hidden="true" /></div>
        <div className="education-list">{education.map((item, index) => <article className="education-entry" key={item.institution}>
          <div className="education-top"><span className="institution-mark" aria-hidden="true">{index === 0 ? 'SSN' : 'PSBB'}</span><p className="entry-date">{item.year}</p></div>
          <h3>{item.degree}</h3><p>{item.institution}</p><strong>{item.grade}</strong>
        </article>)}</div>
      </div>
    </section>
  )
}
