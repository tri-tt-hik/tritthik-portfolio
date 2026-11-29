import { IconArrowUpRight, IconCertificate } from '@tabler/icons-react'
import affectiveComputing from '../../../certifications/NOC26CS61S75030097204993084.pdf?url'
import cyberSecurity from '../../../certifications/NPTEL25CS120S55390653310940134.pdf?url'
import responsibleAi from '../../../NOC26CS145S668006779.pdf?url'

const certificates = [
  { title: 'Responsible & Safe AI Systems', term: 'Jul–Oct 2026', pdf: responsibleAi },
  { title: 'Affective Computing', term: 'Jan–Apr 2026', pdf: affectiveComputing },
  { title: 'Practical Cyber Security for Cyber Security Practitioners', term: 'Jul–Oct 2025', pdf: cyberSecurity },
]

export default function Certifications({ id = 'certifications' }) {
  return (
    <section id={id} className="section certifications-section" aria-labelledby="certifications-heading">
      <div className="section-inner">
        <div className="section-heading">
          <div><p className="section-label">NPTEL</p><h2 id="certifications-heading">Certifications</h2></div>
        </div>
        <ul className="certification-grid">
          {certificates.map(({ title, term, pdf }) => (
            <li key={title}>
              <a className="certification-card" href={pdf} target="_blank" rel="noreferrer"
                aria-label={`View certificate PDF for ${title} (opens in a new tab)`}>
                <IconCertificate className="certification-icon" size={32} stroke={1.3} aria-hidden="true" />
                <div>
                  <p className="certification-term">{term} <span aria-hidden="true">·</span> 12-week course</p>
                  <h3>{title}</h3>
                </div>
                <span className="certification-action">View certificate PDF <IconArrowUpRight size={16} stroke={1.6} aria-hidden="true" /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
