import { useEffect, useRef } from 'react'
import { useTheme } from '../../context/ThemeContext'

const palettes = {
  dark: ['#a7d2fa', '#dce7f9', '#ddbc7e'],
  light: ['#5079a7', '#596996', '#9b773a'],
}

const stars = Array.from({ length: 108 }, (_, index) => {
  const random = offset => {
    const value = Math.sin((index + 1) * 12.9898 + offset * 78.233) * 43758.5453
    return value - Math.floor(value)
  }
  const depth = random(3)

  return {
    along: random(0) * 1.24 - .12,
    spread: (random(1) + random(2) - 1) * .28,
    depth,
    radius: .45 + depth ** 3 * 1.35,
    brightness: .14 + random(4) * .39,
    color: index % 5 === 0 ? 2 : index % 3 === 0 ? 1 : 0,
    phase: random(5) * Math.PI * 2,
  }
})

const frameInterval = 1000 / 30

export default function GalacticBand({ flightRef }) {
  const canvasRef = useRef(null)
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    const flight = flightRef.current
    const context = canvas.getContext('2d')
    if (!context || !flight) return

    const palette = palettes[theme]
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = { x: 0, y: 0, strength: 0 }
    const target = { x: 0, y: 0, strength: 0 }
    let onScreen = false
    let frame = 0
    let lastPaint = 0
    let width = 0
    let height = 0

    function paint(time, step) {
      const ease = 1 - Math.exp(-step / 145)
      pointer.x += (target.x - pointer.x) * ease
      pointer.y += (target.y - pointer.y) * ease
      pointer.strength += (target.strength - pointer.strength) * ease

      context.clearRect(0, 0, width, height)
      const count = width < 640 ? 60 : stars.length
      const reach = Math.min(210, width * .2)
      const reachSquared = reach * reach
      const intensity = theme === 'dark' ? .76 : .55

      for (let index = 0; index < count; index += 1) {
        const star = stars[index]
        const drift = time * (.09 + star.depth * .11)
        const arc = .59 - .41 * star.along + .12 * Math.sin(star.along * 4 + .3)
        let x = width * star.along + Math.sin(drift + star.phase) * (5 + star.depth * 16)
        let y = height * (arc + star.spread) + Math.cos(drift + star.phase) * (4 + star.depth * 11)
        let light = star.brightness * (.89 + .11 * Math.sin(time * .75 + star.phase))

        const dx = x - pointer.x
        const dy = y - pointer.y
        const distanceSquared = dx * dx + dy * dy
        if (pointer.strength > .01 && distanceSquared < reachSquared) {
          const falloff = (1 - Math.sqrt(distanceSquared) / reach) ** 2 * pointer.strength
          const push = falloff * (.22 + star.depth * .58)
          x += dx * push
          y += dy * push
          light += falloff * .27
        }

        context.fillStyle = palette[star.color]
        context.globalAlpha = Math.min(1, light * intensity)
        context.beginPath()
        context.arc(x, y, star.radius, 0, Math.PI * 2)
        context.fill()

        if (star.radius > 1.65 && index % 3 === 0) {
          context.globalAlpha *= .29
          context.fillRect(x - 4, y - .4, 8, .8)
          context.fillRect(x - .4, y - 4, .8, 8)
        }
      }
    }

    function animate(now) {
      const elapsed = now - lastPaint
      if (elapsed >= frameInterval) {
        paint(now / 1000, Math.min(elapsed, 100))
        lastPaint = now - (elapsed % frameInterval)
      }
      frame = requestAnimationFrame(animate)
    }

    function syncAnimation() {
      cancelAnimationFrame(frame)
      if (!onScreen || document.hidden) return

      lastPaint = performance.now()
      if (reducedMotion.matches) {
        pointer.strength = 0
        target.strength = 0
        paint(0, 0)
      } else {
        paint(lastPaint / 1000, 0)
        frame = requestAnimationFrame(animate)
      }
    }

    function resize() {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      syncAnimation()
    }

    function movePointer(event) {
      if (!onScreen || reducedMotion.matches || event.pointerType === 'touch') return
      target.x = event.clientX
      target.y = event.clientY
      if (target.strength === 0 && pointer.strength < .01) {
        pointer.x = target.x
        pointer.y = target.y
      }
      target.strength = 1
    }

    function releasePointer() {
      target.strength = 0
    }

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      if (!onScreen) releasePointer()
      syncAnimation()
    })
    observer.observe(flight)
    resize()
    reducedMotion.addEventListener('change', syncAnimation)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', movePointer, { passive: true })
    document.documentElement.addEventListener('pointerleave', releasePointer)
    window.addEventListener('blur', releasePointer)
    document.addEventListener('visibilitychange', syncAnimation)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      reducedMotion.removeEventListener('change', syncAnimation)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', movePointer)
      document.documentElement.removeEventListener('pointerleave', releasePointer)
      window.removeEventListener('blur', releasePointer)
      document.removeEventListener('visibilitychange', syncAnimation)
    }
  }, [flightRef, theme])

  return <canvas className="galactic-band" ref={canvasRef} />
}
