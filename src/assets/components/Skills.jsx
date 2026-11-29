import { IconCode, IconBrain, IconStack, IconWorld, IconPlugConnected, IconDatabase } from '@tabler/icons-react'
import { skills } from '../data/portfolioData'

const groups = [
  { label: 'Programming languages', items: skills.languages, icon: IconCode },
  { label: 'Machine learning & AI', items: skills.aiml, icon: IconBrain },
  { label: 'Frameworks & libraries', items: skills.frameworks, icon: IconStack },
  { label: 'Web technologies', items: skills.web, icon: IconWorld },
  { label: 'Backend & integrations', items: skills.backend, icon: IconPlugConnected },
  { label: 'Big data & tools', items: skills.tools, icon: IconDatabase }
]

export default function Skills({ id = 'skills' }) {
  return (
    <section id={id} className="section skills-section">
      <div className="section-inner">
        <div className="section-heading"><div><p className="section-label">Technical skills</p><h2>Tools I work with.</h2></div><p>Across model development,<br />web interfaces, and backend systems.</p></div>
        <div className="skills-grid">{groups.map(group => {
          const Icon = group.icon
          return <article className="skill-group" key={group.label}><div className="skill-heading"><Icon size={28} stroke={1.25} aria-hidden="true" /><h3>{group.label}</h3></div><ul className="skill-list">{group.items.map(item => <li key={item}>{item}</li>)}</ul></article>
        })}</div>
      </div>
    </section>
  )
}
