import { useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import { createParticleTransition } from './flightParticles'
import '../styles/flight.css'

const motionQuery = '(prefers-reduced-motion: no-preference)'
const prefersMotion = () => window.matchMedia(motionQuery).matches
const subscribeToMotion = callback => {
  const media = window.matchMedia(motionQuery)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}

function FlightStage({ flightRef, scenes, onActiveChange }) {
  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const navigationRef = useRef(null)
  const [current, setCurrent] = useState(0)

  useLayoutEffect(() => {
    const flight = flightRef.current
    const stage = stageRef.current
    const panels = Array.from(stage.querySelectorAll('.flight-scene'))
    const particles = createParticleTransition(canvasRef.current)
    const last = panels.length - 1
    const markers = [...flight.querySelectorAll('.flight-stop')]
    const readStops = () => markers.map(marker => marker.offsetTop)
    let stops = readStops()
    let index = 0
    let requested = 0
    let activeChapter = null
    let pinned = false
    let transitioning = false
    let frame = 0

    function goTo(next) {
      if (next < 0 || next > last) return
      const start = window.scrollY + flight.getBoundingClientRect().top
      window.scrollTo({ top: start + stops[next], behavior: 'instant' })
    }

    function settlePanel() {
      panels.forEach((panel, panelIndex) => {
        panel.dataset.flightState = panelIndex === index ? 'current' : 'hidden'
        panel.inert = panelIndex !== index
      })
      transitioning = false
    }

    function show(next, animated) {
      if (next === index) return
      const previousPanel = panels[index]
      const nextPanel = panels[next]
      index = next
      setCurrent(next)

      if (previousPanel.contains(document.activeElement)) stage.focus({ preventScroll: true })
      previousPanel.inert = true
      nextPanel.dataset.flightState = 'current'

      const finish = () => {
        previousPanel.dataset.flightState = 'hidden'
        nextPanel.inert = false
        transitioning = false
        if (pinned) show(requested, true)
      }

      if (animated && particles) {
        transitioning = true
        previousPanel.dataset.flightState = 'leaving'
        particles.play(previousPanel, nextPanel, finish)
      } else {
        finish()
      }
    }

    function syncScroll() {
      const { top } = flight.getBoundingClientRect()
      const inStage = top <= 1
      const upcoming = stops.findIndex((stop, position) => position < last && -top < (stop + stops[position + 1]) / 2)
      requested = upcoming === -1 ? last : upcoming
      const chapter = inStage ? `#${scenes[requested].chapter}` : null

      if (chapter !== activeChapter) {
        activeChapter = chapter
        onActiveChange(chapter)
      }

      if (!inStage && transitioning) {
        particles.cancel()
        settlePanel()
      }

      if (!transitioning) show(requested, pinned && inStage)
      pinned = inStage
    }

    function queueSync() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(syncScroll)
    }

    function resize() {
      stops = readStops()
      queueSync()
    }

    function navigateWithArrows(event) {
      if (!pinned || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable], [role="slider"]')) return
      const step = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0
      if (!step) return
      event.preventDefault()
      if (!event.repeat && !transitioning) goTo(index + step)
    }

    navigationRef.current = goTo
    settlePanel()
    syncScroll()
    window.addEventListener('scroll', queueSync, { passive: true })
    window.addEventListener('resize', resize)
    window.addEventListener('keydown', navigateWithArrows)
    return () => {
      cancelAnimationFrame(frame)
      particles?.cancel()
      window.removeEventListener('scroll', queueSync)
      window.removeEventListener('resize', resize)
      window.removeEventListener('keydown', navigateWithArrows)
      onActiveChange(null)
    }
  }, [flightRef, scenes, onActiveChange])

  const projectCount = scenes.filter(scene => scene.chapter === 'projects').length
  const positionOf = index => index + Math.min(index, projectCount) * 1.6

  return (
    <div className="portfolio-flight is-pinned" ref={flightRef} style={{ '--flight-length': positionOf(scenes.length - 1) }}>
      {scenes.map(({ chapter, label }, index) => (
        <div className="flight-stop" key={label} style={{ '--flight-position': positionOf(index) }}>
          {scenes[index - 1]?.chapter !== chapter && <div className="flight-anchor" id={chapter} />}
        </div>
      ))}
      <div className="flight-stage" ref={stageRef} tabIndex={-1}>
        {scenes.map(({ chapter, label, content }, index) => (
          <div className={`flight-scene flight-scene-${chapter}`} key={label}
            data-flight-state={index === 0 ? 'current' : 'hidden'} inert={index !== 0}>
            {content}
          </div>
        ))}
        <canvas className="flight-particles" ref={canvasRef} aria-hidden="true" />
        <nav className="flight-controls" aria-label="Portfolio scenes">
          <button type="button" aria-keyshortcuts="ArrowLeft" aria-disabled={current === 0} onClick={() => navigationRef.current(current - 1)}><IconArrowLeft size={16} aria-hidden="true" /> Previous</button>
          <button type="button" aria-keyshortcuts="ArrowRight" aria-disabled={current === scenes.length - 1} onClick={() => navigationRef.current(current + 1)}>Next <IconArrowRight size={16} aria-hidden="true" /></button>
        </nav>
      </div>
    </div>
  )
}

export default function PortfolioFlight({ flightRef, scenes, onActiveChange, children }) {
  const motion = useSyncExternalStore(subscribeToMotion, prefersMotion, () => false)

  return motion
    ? <FlightStage flightRef={flightRef} scenes={scenes} onActiveChange={onActiveChange} />
    : <div className="portfolio-flight" ref={flightRef}>{children}</div>
}
