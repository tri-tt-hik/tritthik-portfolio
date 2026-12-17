import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { createStarBand } from './projectStarBand'

gsap.registerPlugin(ScrollTrigger)

const radiansPerProject = 2.58
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

function projectPoint(offset, view, angle = offset * radiansPerProject + view.angle) {
  const depth = Math.cos(angle)
  const lens = 1 / (1 - depth * (view.compact ? .09 : .19))
  return {
    x: view.x + Math.sin(angle) * view.radius * lens,
    y: view.focusY + (offset * view.pitch + (depth - Math.cos(view.angle)) * view.tilt) * lens,
    depth,
    lens,
  }
}

function paintHelix(canvas, view, width, height) {
  const context = canvas.getContext('2d')
  if (!context) return

  const density = Math.min(window.devicePixelRatio || 1, 1.5)
  canvas.width = Math.round(width * density)
  canvas.height = Math.round(height * density)
  context.scale(density, density)
  const lineLight = context.createLinearGradient(0, 0, 0, height)
  lineLight.addColorStop(0, '#69a5d700')
  lineLight.addColorStop(.24, '#81b8e656')
  lineLight.addColorStop(.50, '#efcc938f')
  lineLight.addColorStop(.79, '#81b8e665')
  lineLight.addColorStop(1, '#69a5d700')

  const axisLight = context.createLinearGradient(view.x - view.radius, 0, view.x + view.radius, 0)
  axisLight.addColorStop(0, '#75b4ec00')
  axisLight.addColorStop(.27, '#75b4ec12')
  axisLight.addColorStop(.46, '#a7d4f58c')
  axisLight.addColorStop(.55, '#f4d29199')
  axisLight.addColorStop(.74, '#9fbfe31a')
  axisLight.addColorStop(1, '#75b4ec00')

  for (const inset of [0, 5]) {
    const track = { ...view, radius: view.radius - inset }
    context.strokeStyle = lineLight
    context.lineWidth = inset ? .55 : 1.15
    context.setLineDash(inset ? [2, 6] : [])
    context.beginPath()
    for (let step = -120; step <= 120; step += 1) {
      const point = projectPoint(step / 24, track)
      if (step === -120) context.moveTo(point.x, point.y)
      else context.lineTo(point.x, point.y)
    }
    context.stroke()

    if (inset === 0) {
      context.shadowColor = '#85bbec'
      context.shadowBlur = 8
      context.lineWidth = 1.7
      context.strokeStyle = axisLight
      context.stroke()
      context.shadowBlur = 0
    }
  }
}

export function useProjectOrbit(sectionRef, enabled) {
  useGSAP(() => {
    if (!enabled) return

    const section = sectionRef.current
    const flight = section.closest('.portfolio-flight')
    const end = flight.querySelector('[data-project-orbit-end]')
    const field = section.querySelector('.orbit-field')
    const band = section.querySelector('.orbit-star-band')
    const path = section.querySelector('.orbit-path')
    const counter = section.querySelector('.orbit-counter')
    const cards = [...field.querySelectorAll('.orbit-position')].map(element => {
      const links = [...element.querySelectorAll('a')]
      links.forEach(link => { link.tabIndex = -1 })
      return {
        element,
        links,
        face: element.querySelector('.orbit-card'),
        lens: element.querySelector('.orbit-card-lens'),
        opacity: 1,
        visible: false,
        interactive: null,
      }
    })
    const last = cards.length - 1
    const progress = { value: 0 }
    let activeIndex = -1
    let view
    let paintBand
    let scrollingEnd = 0
    let scrolling = false

    function setScrolling(moving) {
      if (moving === scrolling) return
      scrolling = moving
      section.toggleAttribute('data-orbit-scrolling', moving)
      cards.forEach(card => {
        if (moving) {
          card.element.style.opacity = card.opacity
          card.face.style.removeProperty('opacity')
        } else {
          card.face.style.opacity = card.opacity
          card.element.style.removeProperty('opacity')
        }
      })
    }

    function clearScrolling() {
      window.clearTimeout(scrollingEnd)
      const current = cards[activeIndex]
      if (current) current.lens.style.opacity = current.opacity
      setScrolling(false)
    }

    function markScrolling() {
      setScrolling(true)
      window.clearTimeout(scrollingEnd)
      // Refreshes can update progress without starting a scrub tween.
      scrollingEnd = window.setTimeout(clearScrolling, 420)
    }

    function render() {
      const journey = progress.value * last
      const rotation = -journey * radiansPerProject
      const nextIndex = Math.round(journey)
      if (nextIndex !== activeIndex) {
        counter.textContent = `${nextIndex + 1} / ${cards.length}`
        const previous = cards[activeIndex]
        const next = cards[nextIndex]
        previous?.element.removeAttribute('data-prominent')
        previous?.links.forEach(link => { link.tabIndex = -1 })
        next.element.dataset.prominent = ''
        next.links.forEach(link => { link.tabIndex = 0 })
        activeIndex = nextIndex
      }

      cards.forEach((card, index) => {
        const { element } = card
        const offset = index - journey
        const distance = Math.abs(offset)
        const alpha = clamp(1 - distance * (view.compact ? .82 : .62), 0, 1)
        const visible = alpha > .045
        if (card.visible !== visible) {
          if (!visible && element.contains(document.activeElement)) field.focus({ preventScroll: true })
          card.visible = visible
          element.toggleAttribute('data-in-orbit', visible)
          element.inert = !visible
        }
        if (!visible) return

        const interactive = nextIndex === index || alpha > .19
        if (card.interactive !== interactive) {
          card.interactive = interactive
          element.style.pointerEvents = interactive ? '' : 'none'
        }
        const phase = index * radiansPerProject + rotation
        const point = projectPoint(offset, view, phase + view.angle)
        const prominence = Math.max(0, 1 - distance)
        const scale = (.88 + prominence * .12) * point.lens / view.frontLens
        const angle = (view.compact ? 13 : 33) * Math.sin(phase)
        const bank = -(view.compact ? 4 : 9) * Math.sin(phase)

        element.style.transform = `translate3d(${point.x}px, ${point.y}px, 0) translate(-50%, -50%) perspective(920px) rotateY(${angle}deg) rotateZ(${bank}deg) scale(${scale})`
        card.opacity = alpha
        // The lens must sit outside the card's opacity group to sample the sky.
        if (scrolling) {
          element.style.opacity = alpha
        } else {
          card.face.style.opacity = alpha
          if (index === nextIndex) card.lens.style.opacity = alpha
        }
        element.style.zIndex = Math.round(100 + point.depth * 45 + prominence * 52)
      })

      paintBand?.(rotation)
      section.style.setProperty('--orbit-progress', progress.value)
      section.style.setProperty('--orbit-drift', `${journey * -9}px`)
      section.style.setProperty('--orbit-heading-opacity', clamp(1 - journey * 2.8, 0, 1))
    }

    function measure() {
      const { clientWidth: width, clientHeight: height } = field
      if (!width || !height) return
      const compact = width <= 760
      const angle = compact ? .38 : .93
      view = {
        compact, angle,
        x: width * (compact ? .38 : .45),
        focusY: height * (compact ? .56 : .53),
        radius: Math.min(width * (compact ? .32 : .34), 460),
        pitch: height * (compact ? .26 : .27),
        tilt: height * (compact ? .04 : .11),
        frontLens: 1 / (1 - Math.cos(angle) * (compact ? .09 : .19)),
      }
      paintBand = createStarBand(band, view, width, height)
      paintHelix(path, view, width, height)
      render()
    }

    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(field)

    // The existing flight stage supplies sticky positioning and the native scroll range.
    // Its final project stop is also the final key position of the continuous orbit.
    gsap.to(progress, {
      value: 1,
      ease: 'none',
      onUpdate: () => { if (view) render() },
      scrollTrigger: {
        trigger: flight,
        start: 'top top',
        end: () => `+=${Math.max(1, end.offsetTop)}`,
        scrub: .36,
        onUpdate: markScrolling,
        onScrubComplete: clearScrolling,
      },
    })

    return () => {
      resize.disconnect()
      clearScrolling()
    }
  }, { scope: sectionRef, dependencies: [enabled], revertOnUpdate: true })
}
