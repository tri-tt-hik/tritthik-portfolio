import { useEffect, useId, useRef } from 'react'
import gsap from 'gsap'
import './FluidCodeReveal.css'

export default function FluidCodeReveal({ imageUrl }) {
  const containerRef = useRef(null)
  const imageLayerRef = useRef(null)
  const pathRef = useRef(null)
  const id = useId().replace(/:/g, '')
  const maskId = `code-cloud-${id}`
  const featherId = `code-feather-${id}`
  const imageBlurId = `code-soften-${id}`

  useEffect(() => {
    const container = containerRef.current
    const layer = imageLayerRef.current
    const path = pathRef.current
    const section = container?.closest('section')
    if (!container || !layer || !path || !section) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reducedMotion = preference.matches
    let visible = false, running = false, hovering = false, touchTimer
    let radius = Math.min(235, section.clientWidth * .42)
    const points = Array.from({ length: 14 }, (_, index) => ({
      angle: index / 14 * Math.PI * 2, radius, velocity: 0
    }))
    const tracker = { x: section.clientWidth / 2, y: section.clientHeight / 2, opacity: 0 }
    let previousX = tracker.x, previousY = tracker.y
    gsap.set(layer, { opacity: 0 })
    const xTo = gsap.quickTo(tracker, 'x', { duration: .72, ease: 'power3.out' })
    const yTo = gsap.quickTo(tracker, 'y', { duration: .72, ease: 'power3.out' })
    const opacityTo = gsap.quickTo(tracker, 'opacity', { duration: 1.15, ease: 'sine.out' })
    const opacity = gsap.quickSetter(layer, 'opacity')

    const update = () => {
      opacity(tracker.opacity)
      if (tracker.opacity < .005 && !hovering) {
        opacity(0)
        gsap.ticker.remove(update)
        running = false
        return
      }
      const dx = tracker.x - previousX, dy = tracker.y - previousY
      previousX = tracker.x
      previousY = tracker.y
      const speed = Math.hypot(dx, dy)
      const time = performance.now() * .001
      const growth = .66 + tracker.opacity * .34
      for (let index = 0; index < points.length; index++) {
        const point = points[index]
        const dot = speed ? (Math.cos(point.angle) * dx + Math.sin(point.angle) * dy) / speed : 0
        let target = radius * growth
        target += dot > 0 ? dot * Math.min(speed * 3, 80) : dot * Math.min(speed * 2, 60)
        target -= (1 - Math.abs(dot)) * Math.min(speed * 1.3, 35)
        target += Math.sin(point.angle * 3 + time * .65) * 22 + Math.cos(point.angle * 2 - time * .4) * 14
        target = Math.max(radius * .4, Math.min(target, radius * 1.65))
        point.velocity = (point.velocity + (target - point.radius) * .09) * .76
        point.radius += point.velocity
      }
      const coords = points.map(point => ({
        x: tracker.x + Math.cos(point.angle) * point.radius * 1.2,
        y: tracker.y + Math.sin(point.angle) * point.radius * .82
      }))
      let d = `M ${coords[0].x} ${coords[0].y}`
      for (let index = 0; index < coords.length; index++) {
        const p0 = coords[(index - 1 + coords.length) % coords.length]
        const p1 = coords[index]
        const p2 = coords[(index + 1) % coords.length]
        const p3 = coords[(index + 2) % coords.length]
        d += ` C ${p1.x + (p2.x - p0.x) / 6} ${p1.y + (p2.y - p0.y) / 6}, ${p2.x - (p3.x - p1.x) / 6} ${p2.y - (p3.y - p1.y) / 6}, ${p2.x} ${p2.y}`
      }
      path.setAttribute('d', d + ' Z')
    }

    const sync = () => {
      const canRun = visible && !document.hidden && !reducedMotion
      const shouldRun = canRun && (hovering || tracker.opacity >= .005)
      if (shouldRun && !running) { gsap.ticker.add(update); running = true }
      else if (!shouldRun && running) { gsap.ticker.remove(update); running = false }
      if (!canRun) {
        hovering = false
        tracker.opacity = 0
        opacity(0)
      }
    }
    const move = event => {
      if (reducedMotion || document.hidden) return
      const bounds = container.getBoundingClientRect()
      const x = event.clientX - bounds.left, y = event.clientY - bounds.top
      if (tracker.opacity < .01) {
        tracker.x = previousX = x
        tracker.y = previousY = y
        points.forEach(point => { point.radius = radius * .66; point.velocity = 0 })
      }
      hovering = true
      xTo(x)
      yTo(y)
      opacityTo(.92)
      sync()
    }
    const leave = () => { hovering = false; opacityTo(0) }
    const down = event => { clearTimeout(touchTimer); move(event) }
    const up = event => {
      if (event.pointerType === 'touch') touchTimer = setTimeout(leave, 1200)
    }
    const onPreference = () => { reducedMotion = preference.matches; sync() }
    const resize = new ResizeObserver(() => { radius = Math.min(235, section.clientWidth * .42) })
    const intersection = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync() })
    resize.observe(section)
    intersection.observe(section)
    section.addEventListener('pointermove', move, { passive: true })
    section.addEventListener('pointerenter', move, { passive: true })
    section.addEventListener('pointerleave', leave)
    section.addEventListener('pointerdown', down, { passive: true })
    section.addEventListener('pointerup', up, { passive: true })
    section.addEventListener('pointercancel', leave)
    document.addEventListener('visibilitychange', sync)
    preference.addEventListener('change', onPreference)

    return () => {
      gsap.ticker.remove(update)
      gsap.killTweensOf(tracker)
      clearTimeout(touchTimer)
      resize.disconnect()
      intersection.disconnect()
      section.removeEventListener('pointermove', move)
      section.removeEventListener('pointerenter', move)
      section.removeEventListener('pointerleave', leave)
      section.removeEventListener('pointerdown', down)
      section.removeEventListener('pointerup', up)
      section.removeEventListener('pointercancel', leave)
      document.removeEventListener('visibilitychange', sync)
      preference.removeEventListener('change', onPreference)
    }
  }, [])

  return (
    <div className="fluid-reveal-container" ref={containerRef} aria-hidden="true">
      <svg className="fluid-reveal-svg" ref={imageLayerRef} width="100%" height="100%">
        <defs>
          <filter id={featherId} x="-50%" y="-65%" width="200%" height="230%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="34" /></filter>
          <filter id={imageBlurId} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="2.4" /></filter>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%" style={{ maskType: 'alpha' }}>
            <path ref={pathRef} d="" fill="white" filter={`url(#${featherId})`} />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`}>
          <image href={imageUrl} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" filter={`url(#${imageBlurId})`} />
          <rect width="100%" height="100%" fill="#0c1521" fillOpacity=".28" />
        </g>
      </svg>
    </div>
  )
}
