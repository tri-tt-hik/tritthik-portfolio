import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react'

interface ParticlesProps extends ComponentPropsWithoutRef<'div'> {
  quantity?: number
  staticity?: number
  ease?: number
  size?: number
  refresh?: boolean
  color?: string
  vx?: number
  vy?: number
  paused?: boolean
  interactionRadius?: number
  repulsion?: number
}

type Star = {
  x: number; y: number; radius: number; alpha: number; phase: number
  speed: number; depth: number; offsetX: number; offsetY: number
}

export function Particles({
  className = '', quantity = 240, staticity = 70, ease = 50, size = .4,
  refresh = false, color = '#ffffff', vx = 0, vy = -.025, paused = false,
  interactionRadius = 130, repulsion = 24, ...props
}: ParticlesProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pausedRef = useRef(paused)
  const syncRef = useRef<() => void>(() => {})

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!container || !canvas || !context) return
    const surface = container.closest('section') || container
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = { x: 0, y: 0, inside: false }
    let stars: Star[] = []
    let width = 0, height = 0, frame = 0, resizeFrame = 0, previousTime = 0, elapsed = 0
    let visible = false
    let disposed = false
    let reducedMotion = preference.matches
    const rgb = color.replace('#', '')
    const fullHex = rgb.length === 3 ? rgb.split('').map(char => char + char).join('') : rgb
    const number = parseInt(fullHex, 16)
    const channels = `${(number >> 16) & 255}, ${(number >> 8) & 255}, ${number & 255}`

    const paint = (time = 0, delta = 0) => {
      context.clearRect(0, 0, width, height)
      const animated = !pausedRef.current && !reducedMotion
      const parallax = Math.min(12, 700 / Math.max(staticity, 1))
      const smoothing = 1 - Math.exp(-delta / Math.max(ease * .3, 1))
      const radiusSquared = interactionRadius * interactionRadius
      context.fillStyle = `rgb(${channels})`
      for (const star of stars) {
        if (animated) {
          star.x = (star.x + (vx + star.speed) * delta + width) % width
          star.y = (star.y + vy * star.depth * delta + height) % height
          let targetX = pointer.inside ? (pointer.x / width - .5) * parallax * star.depth : 0
          let targetY = pointer.inside ? (pointer.y / height - .5) * parallax * star.depth : 0
          if (pointer.inside) {
            const dx = star.x - pointer.x, dy = star.y - pointer.y
            const distanceSquared = dx * dx + dy * dy
            if (distanceSquared > 0 && distanceSquared < radiusSquared) {
              const distance = Math.sqrt(distanceSquared)
              const distanceFalloff = 1 - distance / interactionRadius
              const force = distanceFalloff * distanceFalloff * (3 - 2 * distanceFalloff) * repulsion * star.depth
              targetX += dx / distance * force
              targetY += dy / distance * force
            }
          }
          star.offsetX += (targetX - star.offsetX) * smoothing
          star.offsetY += (targetY - star.offsetY) * smoothing
        }
        const shimmer = .8 + Math.sin(time * .0005 * star.depth + star.phase) * .2
        context.beginPath()
        context.arc(star.x + star.offsetX, star.y + star.offsetY, star.radius, 0, Math.PI * 2)
        context.globalAlpha = star.alpha * shimmer
        context.fill()
      }
      context.globalAlpha = 1
    }

    const tick = (time: number) => {
      frame = 0
      if (disposed) return
      const delta = previousTime ? Math.min((time - previousTime) / 16.667, 2) : 1
      previousTime = time
      elapsed += delta * 16.667
      paint(elapsed, delta)
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      cancelAnimationFrame(frame)
      frame = 0
      previousTime = 0
      if (!disposed && visible && !document.hidden && !pausedRef.current && !reducedMotion) frame = requestAnimationFrame(tick)
      else paint(elapsed)
    }
    const resize = () => {
      const bounds = container.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const nextWidth = Math.max(1, bounds.width), nextHeight = Math.max(1, bounds.height)
      if (width === nextWidth && height === nextHeight && canvas.width === Math.round(width * dpr) && canvas.height === Math.round(height * dpr)) return
      width = nextWidth
      height = nextHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.max(40, Math.round(quantity * Math.min(1, width * height / 900000)))
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        radius: size + Math.random() * (Math.random() > .96 ? 1.5 : .8),
        alpha: .22 + Math.random() * .58, phase: Math.random() * Math.PI * 2,
        speed: (Math.random() - .5) * .08, depth: .5 + Math.random() * 1.5,
        offsetX: 0, offsetY: 0
      }))
      paint(elapsed)
    }
    const move = (event: PointerEvent) => {
      const bounds = container.getBoundingClientRect()
      pointer.x = event.clientX - bounds.left
      pointer.y = event.clientY - bounds.top
      pointer.inside = event.pointerType !== 'touch'
    }
    const leave = () => { pointer.inside = false }
    const onPreference = () => { reducedMotion = preference.matches; sync() }
    const resizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(resize)
    })
    const intersection = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting
      sync()
    })
    resize()
    resizeObserver.observe(container)
    intersection.observe(container)
    surface.addEventListener('pointermove', move as EventListener, { passive: true })
    surface.addEventListener('pointerleave', leave)
    preference.addEventListener('change', onPreference)
    document.addEventListener('visibilitychange', sync)
    syncRef.current = sync
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      cancelAnimationFrame(resizeFrame)
      resizeObserver.disconnect()
      intersection.disconnect()
      surface.removeEventListener('pointermove', move as EventListener)
      surface.removeEventListener('pointerleave', leave)
      preference.removeEventListener('change', onPreference)
      document.removeEventListener('visibilitychange', sync)
      syncRef.current = () => {}
    }
  }, [quantity, staticity, ease, size, refresh, color, vx, vy, interactionRadius, repulsion])

  useEffect(() => {
    pausedRef.current = paused
    syncRef.current()
  }, [paused])

  return <div ref={containerRef} className={`particle-field ${className}`} aria-hidden="true" {...props}><canvas ref={canvasRef} /></div>
}
