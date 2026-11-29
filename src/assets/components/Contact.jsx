import { personalInfo } from '../data/portfolioData'

export default function Contact({ id = 'contact' }) {
  return (
    <section id={id} className="section contact-section">
      <div className="section-inner contact-layout">
        <div><p className="section-label">Contact</p><h2>Let us build<br />something practical.</h2><p className="contact-copy">Based in {personalInfo.location}. Open to AI, computer vision, full-stack, and conference or product web work.</p><a className="contact-email" href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a></div>
        <div className="contact-aside">
          <dl><div><dt>Phone</dt><dd><a href={`tel:${personalInfo.phone.replaceAll(' ', '')}`}>{personalInfo.phone}</a></dd></div><div><dt>Location</dt><dd>{personalInfo.location}</dd></div></dl>
          <div className="contact-socials"><a href={personalInfo.github} target="_blank" rel="noreferrer">GitHub</a><a href={personalInfo.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={personalInfo.resume} target="_blank" rel="noreferrer">Résumé PDF</a></div>
        </div>
      </div>
    </section>
  )
}
