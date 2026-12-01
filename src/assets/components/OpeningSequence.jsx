import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import './OpeningSequence.css'

export default function OpeningSequence({ children, complete, onComplete }) {
  const scope = useRef(null)

  useGSAP(() => {
    const opening = scope.current
    const hasHero = Boolean(opening.querySelector('.hero h1'))
    const root = document.documentElement
    const previousRestoration = window.history.scrollRestoration
    const previousScrollbarWidth = root.style.getPropertyValue('--opening-scrollbar-width')
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let active = true

    root.style.setProperty('--opening-scrollbar-width', `${window.innerWidth - root.clientWidth}px`)
    root.classList.add('intro-running')
    window.history.scrollRestoration = 'manual'
    window.scrollTo({ top: 0, behavior: 'instant' })

    const unlock = () => {
      root.classList.remove('intro-running')
      if (previousScrollbarWidth) root.style.setProperty('--opening-scrollbar-width', previousScrollbarWidth)
      else root.style.removeProperty('--opening-scrollbar-width')
      window.history.scrollRestoration = previousRestoration
    }

    const finish = () => {
      unlock()
      onComplete(true)
    }

    const timeline = gsap.timeline({ paused: true, onComplete: finish })
    if (media.matches || !hasHero) {
      timeline.to(opening, { '--opening-name': 1, '--opening-reveal': 1, duration: media.matches ? .15 : 1.2 })
    } else {
      timeline.to(opening, { '--opening-name': 1, duration: 1.9, ease: 'power2.inOut' }, .4)
        .to(opening, { '--opening-reveal': 1, duration: 1.6, ease: 'power2.inOut' }, 2.9)
    }

    // Use the final typeface so the real heading never changes shape mid-reveal.
    document.fonts.ready.then(() => { if (active) timeline.play() })

    const skip = event => {
      if (event.key === 'Escape' || media.matches) timeline.progress(1)
    }
    window.addEventListener('keydown', skip)
    media.addEventListener('change', skip)

    return () => {
      active = false
      timeline.kill()
      window.removeEventListener('keydown', skip)
      media.removeEventListener('change', skip)
      unlock()
    }
  }, { scope, dependencies: [onComplete] })

  return (
    <div ref={scope} className="opening-sequence" data-intro-complete={complete}>
      <div className="site-content" inert={!complete}>
        {children}
      </div>
    </div>
  )
}
