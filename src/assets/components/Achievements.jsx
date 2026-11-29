import { IconCode, IconTrophy, IconRollerSkating } from '@tabler/icons-react'
import { achievements } from '../data/portfolioData'

const categories = {
  research: { label: 'Research & ideas', icon: IconTrophy },
  sport: { label: 'Sport & discipline', icon: IconRollerSkating },
  coding: { label: 'Algorithms & data structures', icon: IconCode },
}

export default function Achievements({ id = 'achievements' }) {
  return (
    <section id={id} className="section achievements-section">
      <div className="section-inner">
        <div className="section-heading"><div><p className="section-label">Achievements</p><h2>Milestones.</h2></div><p>Research, roller skating,<br />and algorithmic problem solving.</p></div>
        <div className="achievements-grid">{achievements.map(item => {
          const { label, icon: Icon } = categories[item.type]
          return (
            <article key={item.title}>
              <div className="achievement-emblem" aria-hidden="true"><Icon size={48} stroke={1.15} /></div>
              <div>
                <p className="achievement-kind">{label}</p>
                <h3>{item.title}</h3>
                {item.desc && <p>{item.desc}</p>}
                {item.url && <a className="text-link" href={item.url} target="_blank" rel="noreferrer">View LeetCode profile</a>}
              </div>
            </article>
          )
        })}</div>
      </div>
    </section>
  )
}
