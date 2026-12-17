import { useReducedMotion } from 'motion/react'
import { personalInfo } from '../data/portfolioData'
import FluidCodeReveal from './FluidCodeReveal/FluidCodeReveal'
import { Particles } from './magicui/Particles'
import codeImage from '../images/hover_bg.webp'

export default function Hero() {
  const reducedMotion = useReducedMotion()

  return (
    <section id="home" className="hero section">
      <Particles className="hero-stars" quantity={200} color="#e8e1ce" staticity={100} ease={65} interactionRadius={280} repulsion={100} />
      <FluidCodeReveal imageUrl={codeImage} />
      <div className="hero-legibility" aria-hidden="true" />
      <div className="section-inner hero-layout">
        <div className="hero-intro">
          <p className="hero-greeting">Hello, I’m Tritthik.</p>
          <h1 aria-label={personalInfo.name}>
            <span className="hero-name-line"><span className="hero-name-text">A S Tritthik</span></span>
            <span className="hero-name-line"><span className="hero-name-text">Thilagar<span className="name-period">.</span></span></span>
          </h1>
          <p className="hero-role">{personalInfo.role}</p>
          <p className="hero-copy">{personalInfo.tagline}</p>
          <div className="button-row hero-actions">
            <a className="button button-primary" href="#projects">Explore my work</a>
            <a className="button" href={personalInfo.resume} target="_blank" rel="noreferrer">View résumé <span className="file-type">PDF</span></a>
            <a className="text-link" href={`mailto:${personalInfo.email}`}>Contact me</a>
          </div>
        </div>
        <aside className="hero-aside" aria-label="A little about me">
          <figure className="portrait">
            <picture>
              <source type="image/webp" srcSet="/tritthik-400.webp 400w, /tritthik-800.webp 800w"
                sizes="(max-width: 640px) 80px, (max-width: 900px) 170px, (max-width: 1100px) 210px, 230px" />
              <img src="/tritthik.jpg" alt="Tritthik Thilagar" width="1420" height="1906" decoding="async" fetchPriority="high" />
            </picture>
            <figcaption>Chennai, Tamil Nadu</figcaption>
          </figure>
          <p>Studying computer science.<br />Building things that people can use.</p>
        </aside>
      </div>
      {!reducedMotion && <div className="section-inner hero-reveal-note">
        <p className="reveal-hint"><span className="pointer-hint">Move your cursor to reveal the code.</span><span className="touch-hint">Touch the background to reveal the code.</span></p>
      </div>}
      <div className="section-inner hero-footnote" aria-label="Résumé highlights">
        <span>Integrated M.Tech CSE <strong>SSN College of Engineering</strong></span>
        <span><strong>8.43</strong> CGPA</span>
        <span><strong>3+</strong> independent AI projects + internship work</span>
        <span><strong>2026</strong> ICCIDS web team</span>
      </div>
    </section>
  )
}
