import { IconBrain, IconEye, IconCode } from '@tabler/icons-react'
import { focusAreas, personalInfo } from '../data/portfolioData'
import DomainOrbit from './DomainOrbit'

const icons = [IconBrain, IconEye, IconCode]

export default function About({ id = 'about' }) {
  return (
    <section id={id} className="section about-section">
      <div className="section-inner">
        <div className="about-layout">
          <div className="about-identity">
            <p className="section-label">About me</p>
            <h2>Engineering useful AI into clean web experiences.</h2>
            <DomainOrbit />
          </div>
          <div className="about-copy">
            <p className="lead-copy">{personalInfo.summary}</p>
            <p>{personalInfo.background}</p>
            <p>{personalInfo.approach}</p>
          </div>
        </div>
        <div className="focus-list">
          {focusAreas.map((area, index) => {
            const Icon = icons[index]
            return <article key={area.title}><Icon className="focus-icon" size={30} stroke={1.3} aria-hidden="true" /><h3>{area.title}</h3><p>{area.desc}</p></article>
          })}
        </div>
      </div>
    </section>
  )
}
