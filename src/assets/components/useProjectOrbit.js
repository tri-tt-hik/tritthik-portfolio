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
    const cards = [...field.querySelectorAll('.orbit-position')].map(element => ({
      element,
      links: [...element.querySelectorAll('a')],
    }))
    const last = cards.length - 1
    const progress = { value: 0 }
    let activeIndex = -1
    let view
    let paintBand

    function render() {
      const journey = progress.value * last
      const rotation = -journey * radiansPerProject
      const nextIndex = Math.round(journey)
      if (nextIndex !== activeIndex) {
        counter.textContent = `${nextIndex + 1} / ${cards.length}`
        cards[activeIndex]?.element.removeAttribute('data-prominent')
        cards[nextIndex].element.dataset.prominent = ''
        activeIndex = nextIndex
      }

      cards.forEach(({ element, links }, index) => {
        const offset = index - journey
        const distance = Math.abs(offset)
        const phase = index * radiansPerProject + rotation
        const point = projectPoint(offset, view, phase + view.angle)
        const prominence = Math.max(0, 1 - distance)
        const alpha = clamp(1 - distance * (view.compact ? .82 : .62), 0, 1)
        const facing = nextIndex === index
        const scale = (.88 + prominence * .12) * point.lens / view.frontLens
        const angle = (view.compact ? 13 : 33) * Math.sin(phase)
        const bank = -(view.compact ? 4 : 9) * Math.sin(phase)
        const visible = alpha > .045

        element.style.transform = `translate3d(${point.x}px, ${point.y}px, 0) translate(-50%, -50%) perspective(920px) rotateY(${angle}deg) rotateZ(${bank}deg) scale(${scale})`
        element.style.opacity = alpha
        element.style.zIndex = Math.round(100 + point.depth * 45 + prominence * 52)
        element.toggleAttribute('data-in-orbit', visible)
        element.style.pointerEvents = facing || alpha > .19 ? '' : 'none'
        element.style.setProperty('--orbit-reflection', `${50 - Math.sin(phase + .42) * 35}%`)
        element.style.setProperty('--orbit-glass-angle', `${phase * 180 / Math.PI - 32}deg`)

        // Keep the foreground links in the tab order and the visible orbiting cards clickable.
        if (!visible && element.contains(document.activeElement)) field.focus({ preventScroll: true })
        element.inert = !visible
        links.forEach(link => { link.tabIndex = facing ? 0 : -1 })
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
    const visibility = new IntersectionObserver(([entry]) => {
      section.toggleAttribute('data-orbit-in-view', entry.intersectionRatio >= .22)
    }, { threshold: .22 })
    visibility.observe(section)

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
      },
    })

    return () => {
      resize.disconnect()
      visibility.disconnect()
    }
  }, { scope: sectionRef, dependencies: [enabled], revertOnUpdate: true })
}
