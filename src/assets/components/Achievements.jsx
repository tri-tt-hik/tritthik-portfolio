import { IconTrophy, IconRollerSkating } from '@tabler/icons-react'
import { achievements } from '../data/portfolioData'

export default function Achievements({ id = 'achievements' }) {
  return (
    <section id={id} className="section achievements-section">
      <div className="section-inner">
        <div className="section-heading"><div><p className="section-label">Achievements</p><h2>Beyond the code.</h2></div><p>Research, competition,<br />and competitive discipline.</p></div>
        <div className="achievements-grid">{achievements.map((item, index) => {
          const Icon = index === 0 ? IconTrophy : IconRollerSkating
          return <article key={item.title}><div className="achievement-emblem" aria-hidden="true"><Icon size={48} stroke={1.15} /></div><div><p className="achievement-kind">{index === 0 ? 'Research & ideas' : 'Sport & discipline'}</p><h3>{item.title}</h3><p>{item.desc}</p></div></article>
        })}</div>
      </div>
    </section>
  )
}
