import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import { createParticleTransition } from './flightParticles'
import '../styles/flight.css'
import '../styles/atmospheres.css'

const motionQuery = [
  '(prefers-reduced-motion: no-preference) and (min-height: 681px)',
  '(prefers-reduced-motion: no-preference) and (min-width: 761px) and (min-height: 561px)',
].join(', ')
const prefersMotion = () => window.matchMedia(motionQuery).matches
const subscribeToMotion = callback => {
  const media = window.matchMedia(motionQuery)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}

function FlightStage({ flightRef, scenes, onActiveChange }) {
  const stageRef = useRef(null)
  const backdropsRef = useRef(null)
  const canvasRef = useRef(null)
  const navigationRef = useRef(null)
  const [current, setCurrent] = useState(0)
  const chapters = [...new Set(scenes.map(scene => scene.chapter))]
  const navigationStops = useMemo(() => scenes.flatMap(({ chapter, stops = 1 }, sceneIndex) => (
    Array.from({ length: stops }, (_, stopIndex) => ({ chapter, sceneIndex, stopIndex, lastInScene: stopIndex === stops - 1 }))
  )), [scenes])

  useLayoutEffect(() => {
    const flight = flightRef.current
    const stage = stageRef.current
    const panels = Array.from(stage.querySelectorAll('.flight-scene'))
    const backdrops = new Map([...backdropsRef.current.children].map(layer => [layer.dataset.flightBackdrop, layer]))
    const particles = createParticleTransition(canvasRef.current)
    const last = navigationStops.length - 1
    const markers = [...flight.querySelectorAll('.flight-stop')]
    let stops = []
    let start = 0
    let index = 0
    let activePanel = 0
    let requested = 0
    let activeChapter = null
    let pinned = false
    let transitioning = false
    let frame = 0

    function goTo(next) {
      if (next < 0 || next > last) return
      window.scrollTo({ top: start + stops[next], behavior: 'instant' })
    }

    function settlePanel() {
      panels.forEach((panel, panelIndex) => {
        panel.dataset.flightState = panelIndex === activePanel ? 'current' : 'hidden'
        panel.inert = panelIndex !== activePanel
      })
      for (const [chapter, layer] of backdrops) {
        layer.dataset.backdropState = chapter === scenes[activePanel].chapter ? 'current' : 'hidden'
      }
      transitioning = false
    }

    function show(next, animated) {
      if (next === index) return
      index = next
      setCurrent(next)
      const nextPanelIndex = navigationStops[next].sceneIndex
      if (nextPanelIndex === activePanel) return

      const previousPanel = panels[activePanel]
      const nextPanel = panels[nextPanelIndex]
      const previousBackdrop = backdrops.get(scenes[activePanel].chapter)
      const nextBackdrop = backdrops.get(scenes[nextPanelIndex].chapter)
      const backdropChanges = previousBackdrop !== nextBackdrop
      activePanel = nextPanelIndex

      if (previousPanel.contains(document.activeElement)) stage.focus({ preventScroll: true })
      previousPanel.inert = true
      nextPanel.dataset.flightState = 'current'

      const finish = () => {
        previousPanel.dataset.flightState = 'hidden'
        nextPanel.inert = false
        if (backdropChanges) {
          previousBackdrop.dataset.backdropState = 'hidden'
          nextBackdrop.dataset.backdropState = 'current'
        }
        transitioning = false
        if (pinned) show(requested, true)
      }

      if (animated && particles) {
        transitioning = true
        previousPanel.dataset.flightState = 'leaving'
        if (backdropChanges) {
          previousBackdrop.dataset.backdropState = 'leaving'
          nextBackdrop.dataset.backdropState = 'entering'
        }
        particles.play(previousPanel, nextPanel, finish, backdropChanges ? undefined : 880)
      } else {
        finish()
      }
    }

    function syncScroll() {
      frame = 0
      const distance = window.scrollY - start
      const inStage = distance >= -1
      const upcoming = stops.findIndex((stop, position) => position < last && distance < (stop + stops[position + 1]) / 2)
      requested = upcoming === -1 ? last : upcoming
      const chapter = inStage ? `#${navigationStops[requested].chapter}` : null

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
      if (!frame) frame = requestAnimationFrame(syncScroll)
    }

    function measure() {
      start = window.scrollY + flight.getBoundingClientRect().top
      stops = markers.map(marker => marker.offsetTop)
    }

    function resize() {
      measure()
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
    measure()
    settlePanel()
    syncScroll()
    const layout = new ResizeObserver(resize)
    layout.observe(flight)
    if (flight.previousElementSibling) layout.observe(flight.previousElementSibling)
    window.addEventListener('scroll', queueSync, { passive: true })
    window.addEventListener('resize', resize)
    window.addEventListener('keydown', navigateWithArrows)
    return () => {
      cancelAnimationFrame(frame)
      layout.disconnect()
      particles?.cancel()
      window.removeEventListener('scroll', queueSync)
      window.removeEventListener('resize', resize)
      window.removeEventListener('keydown', navigateWithArrows)
      onActiveChange(null)
    }
  }, [flightRef, scenes, navigationStops, onActiveChange])

  const projectCount = navigationStops.filter(stop => stop.chapter === 'projects').length
  const positionOf = index => index + Math.min(index, projectCount) * 1.6

  return (
    <div className="portfolio-flight is-pinned" ref={flightRef} style={{ '--flight-length': positionOf(navigationStops.length - 1) }}>
      {navigationStops.map(({ chapter, stopIndex, lastInScene }, index) => (
        <div className="flight-stop" key={`${chapter}-${stopIndex}`} style={{ '--flight-position': positionOf(index) }}
          data-project-orbit-end={chapter === 'projects' && lastInScene ? '' : undefined}>
          {stopIndex === 0 && <div className="flight-anchor" id={chapter} />}
        </div>
      ))}
      <div className="flight-stage" ref={stageRef} tabIndex={-1}>
        <div className="flight-backdrops" ref={backdropsRef} aria-hidden="true">
          {chapters.map((chapter, index) => (
            <div className="flight-backdrop" key={chapter} data-flight-backdrop={chapter}
              data-backdrop-state={index === 0 ? 'current' : 'hidden'} />
          ))}
        </div>
        {scenes.map(({ chapter, label, content }, index) => (
          <div className={`flight-scene flight-scene-${chapter}`} key={label}
            data-flight-state={index === 0 ? 'current' : 'hidden'} inert={index !== 0}>
            {content}
          </div>
        ))}
        <canvas className="flight-particles" ref={canvasRef} aria-hidden="true" />
        <nav className="flight-controls" aria-label="Portfolio scenes">
          <button type="button" aria-keyshortcuts="ArrowLeft" aria-disabled={current === 0} onClick={() => navigationRef.current(current - 1)}><IconArrowLeft size={16} aria-hidden="true" /> Previous</button>
          <button type="button" aria-keyshortcuts="ArrowRight" aria-disabled={current === navigationStops.length - 1} onClick={() => navigationRef.current(current + 1)}>Next <IconArrowRight size={16} aria-hidden="true" /></button>
        </nav>
      </div>
    </div>
  )
}

export default function PortfolioFlight({ flightRef, scenes, onActiveChange, children }) {
  const motion = useSyncExternalStore(subscribeToMotion, prefersMotion, () => false)

  useEffect(() => {
    if (!motion) return
    const flight = flightRef.current
    const backdrops = flight.querySelector('.flight-backdrops')
    const orbit = flight.querySelector('.flight-scene-projects')
    let frame = 0

    function clearLight() {
      cancelAnimationFrame(frame)
      backdrops.style.removeProperty('--scene-pointer-glow')
      backdrops.style.removeProperty('--scene-parallax-x')
      backdrops.style.removeProperty('--scene-parallax-y')
    }

    function steerLight(event) {
      if (event.pointerType === 'touch') return
      if (orbit?.dataset.flightState === 'current' && !orbit.inert) return

      cancelAnimationFrame(frame)
      const { clientX, clientY } = event
      frame = requestAnimationFrame(() => {
        const bounds = backdrops.getBoundingClientRect()
        const x = clientX - bounds.left
        const y = clientY - bounds.top
        backdrops.style.setProperty('--scene-pointer-x', `${x}px`)
        backdrops.style.setProperty('--scene-pointer-y', `${y}px`)
        backdrops.style.setProperty('--scene-parallax-x', `${(x / bounds.width - .5) * 32}px`)
        backdrops.style.setProperty('--scene-parallax-y', `${(y / bounds.height - .5) * 20}px`)
        backdrops.style.setProperty('--scene-pointer-glow', '1')
      })
    }

    flight.addEventListener('pointermove', steerLight, { passive: true })
    flight.addEventListener('pointerleave', clearLight)
    window.addEventListener('blur', clearLight)
    return () => {
      clearLight()
      flight.removeEventListener('pointermove', steerLight)
      flight.removeEventListener('pointerleave', clearLight)
      window.removeEventListener('blur', clearLight)
    }
  }, [flightRef, motion])

  return motion
    ? <FlightStage flightRef={flightRef} scenes={scenes} onActiveChange={onActiveChange} />
    : <div className="portfolio-flight" ref={flightRef}>{children}</div>
}
