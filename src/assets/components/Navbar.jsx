import { useEffect, useRef, useState } from 'react'
import { LayoutGroup, motion, useReducedMotion } from 'motion/react'
import ThemeToggle from './ThemeToggle'

const links = [
  ['Home', '#home'], ['Projects', '#projects'], ['Experience', '#experience'], ['About', '#about'],
  ['Skills', '#skills'], ['Education', '#education'], ['Certifications', '#certifications'],
  ['Achievements', '#achievements'], ['Contact', '#contact']
]

export default function Navbar({ isDetail, activeFlight }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const [hovered, setHovered] = useState(null)
  const menuButton = useRef(null)
  const reducedMotion = useReducedMotion()
  const selected = isDetail ? '#projects' : activeFlight || active

  useEffect(() => {
    if (isDetail) return
    let observer
    const observeSections = () => {
      observer?.disconnect()
      const top = Math.min(120, window.innerHeight * .18)
      const bottom = Math.max(0, window.innerHeight - top - 40)
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => { if (entry.isIntersecting) setActive(`#${entry.target.id}`) })
      }, { rootMargin: `-${top}px 0px -${bottom}px 0px` })
      document.querySelectorAll('main section[id]').forEach(section => observer.observe(section))
    }
    observeSections()
    window.addEventListener('resize', observeSections)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', observeSections)
    }
  }, [isDetail])

  useEffect(() => {
    if (!open) return
    const close = event => {
      if (event.key === 'Escape') {
        setOpen(false)
        setHovered(null)
        menuButton.current?.focus()
      }
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  const closeMenu = href => {
    setOpen(false)
    setHovered(null)
    setActive(href)
  }

  return (
    <motion.header className="site-header"
      initial={reducedMotion ? false : { opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .8, ease: [.22, 1, .36, 1] }}>
      <div className="header-inner">
        <a className="wordmark" href="#home" aria-label="Tritthik, home" onClick={() => closeMenu('#home')}>tritthik<span>.</span></a>
        <LayoutGroup id="glass-navigation">
          <nav id="primary-navigation" className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Primary navigation" onPointerLeave={() => setHovered(null)}>
            {links.map(([label, href]) => (
              <a key={href} href={href}
                onClick={() => closeMenu(href)}
                onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(href) }}
                onFocus={() => setHovered(href)}
                onBlur={() => setHovered(null)}
                aria-current={selected === href ? 'location' : undefined}>
                {(hovered || selected) === href && <motion.span className="nav-selection" layoutId="active-navigation" aria-hidden="true"
                  transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 34 }} />}
                <span className="nav-label">{label}</span>
              </a>
            ))}
          </nav>
        </LayoutGroup>
        <div className="header-actions">
          <ThemeToggle />
          <button ref={menuButton} className="menu-toggle" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(value => !value)}>{open ? 'Close' : 'Menu'}</button>
        </div>
      </div>
    </motion.header>
  )
}
