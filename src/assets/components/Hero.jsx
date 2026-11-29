import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { useReducedMotion } from 'motion/react'
import gsap from 'gsap'
import { personalInfo } from '../data/portfolioData'
import FluidCodeReveal from './FluidCodeReveal/FluidCodeReveal'
import { Particles } from './magicui/Particles'
import codeImage from '../images/hover_bg.jpg'

export default function Hero() {
  const sectionRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } })
      entrance.from('.hero-greeting', { opacity: 0, y: 12, duration: .65 }, .1)
        .from('.hero-name-text', { yPercent: 110, duration: 1.15, stagger: .12, ease: 'power4.out' }, .18)
        .from('.hero-role, .hero-copy, .hero-actions', { opacity: 0, y: 18, duration: .8, stagger: .1 }, .65)
        .from('.hero-aside', { opacity: 0, y: 18, duration: 1 }, .5)
        .from('.hero-footnote, .hero-reveal-note', { opacity: 0, duration: .8, stagger: .1 }, 1)
    })
    return () => media.revert()
  }, { scope: sectionRef })

  return (
    <section id="home" className="hero section" ref={sectionRef}>
      <Particles className="hero-stars" quantity={175} color="#e8e1ce" staticity={100} ease={65} interactionRadius={280} repulsion={100} />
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
          <figure className="portrait"><img src="/tritthik.jpg" alt="Tritthik Thilagar" width="1420" height="1906" fetchPriority="high" /><figcaption>Chennai, Tamil Nadu</figcaption></figure>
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
