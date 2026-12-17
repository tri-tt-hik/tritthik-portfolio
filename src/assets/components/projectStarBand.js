const fullTurn = Math.PI * 2
const strands = [
  { phase: 0, radius: .77, glowWidth: .8, tint: '99, 173, 255' },
  { phase: Math.PI + .28, radius: .55, glowWidth: .58, tint: '255, 202, 137' },
]
const starColors = ['#709fd8', '#b6dbff', '#edf6ff', '#ffdfab']
const turnAt = along => fullTurn * (along * 1.14 - .3)

function makeStars() {
  let seed = 74341
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const haze = () => random() + random() + random() - 1.5

  return Array.from({ length: 4800 }, (_, index) => {
    const along = random()
    const strandIndex = Math.floor(random() * strands.length)
    const strand = strands[strandIndex]
    const core = index % 3 === 0
    const spread = haze()
    const brightness = random()
    return {
      along,
      core,
      strandIndex,
      phase: turnAt(along) + strand.phase + spread * (core ? .37 : 1.17),
      radius: Math.max(.14, strand.radius + haze() * (core ? .25 : .66)),
      heightNoise: haze() * (core ? 11 : 25),
      color: strandIndex === 1 && (core || brightness > .73) ? 3 : brightness > .74 ? 2 : brightness > .34 ? 1 : 0,
      brightness,
      size: (core ? .76 : .48) + random() ** 4 * (core ? 1.8 : 1.2),
    }
  })
}

const stars = makeStars()
const bandSamplers = new WeakMap()

export function sampleStarBand(canvas) {
  return bandSamplers.get(canvas)?.() ?? []
}

function glowSprite(rgb) {
  const size = 96
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = size
  const context = sprite.getContext('2d')
  if (!context) return null
  const glow = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  glow.addColorStop(0, `rgba(${rgb}, .55)`)
  glow.addColorStop(.16, `rgba(${rgb}, .28)`)
  glow.addColorStop(.42, `rgba(${rgb}, .09)`)
  glow.addColorStop(1, `rgba(${rgb}, 0)`)
  context.fillStyle = glow
  context.fillRect(0, 0, size, size)
  return sprite
}

export function createStarBand(canvas, view, width, height) {
  const context = canvas.getContext('2d')
  if (!context) return null
  const density = Math.min(window.devicePixelRatio || 1, 1.5)
  const radius = Math.min(width * (view.compact ? .3 : .144), 204, height * .34)
  // Allow for the widest projected star, the axis tilt, and its halo.
  const extent = Math.ceil(radius * 2 + 20)
  const left = Math.max(0, Math.floor(view.x - extent))
  const right = Math.min(width, Math.ceil(view.x + extent))
  const bandWidth = right - left
  canvas.style.left = `${left}px`
  canvas.style.width = `${bandWidth}px`
  canvas.width = Math.round(bandWidth * density)
  canvas.height = Math.round(height * density)
  context.setTransform(density, 0, 0, density, -left * density, 0)

  const count = view.compact ? 2850 : stars.length
  const glow = strands.map(({ tint }) => glowSprite(tint))
  let lastRotation = Infinity

  const envelope = along => Math.sin(Math.PI * along) ** .48
  const axis = along => view.x + (along - .5) * radius * -.48
  const groups = starColors.map(() => [])
  const transitionStars = []
  for (let index = 0; index < count; index += 1) {
    const star = stars[index]
    const fade = envelope(star.along)
    const point = {
      x: axis(star.along),
      y: star.along * height + star.heightNoise * fade,
      depthHeight: fade * 14,
      reach: radius * star.radius * (.45 + .55 * fade),
      sine: Math.sin(star.phase),
      cosine: Math.cos(star.phase),
      alpha: fade * ((star.core ? .42 : .19) + star.brightness * .55),
      size: star.size,
      halo: star.core && index % 43 === 0 && star.brightness > .58 ? glow[star.strandIndex] : null,
    }
    groups[star.color].push(point)
    if (index % 13 === 0) transitionStars.push(point)
  }

  bandSamplers.set(canvas, () => {
    if (!Number.isFinite(lastRotation)) return []
    const sine = Math.sin(lastRotation)
    const cosine = Math.cos(lastRotation)
    return transitionStars.map(star => {
      const depth = star.cosine * cosine - star.sine * sine
      const horizontal = star.sine * cosine + star.cosine * sine
      return {
        x: star.x - left + horizontal * star.reach / (1 - depth * .16),
        y: star.y + star.depthHeight * depth,
      }
    })
  })

  return rotation => {
    if (Math.abs(rotation - lastRotation) < .001) return
    lastRotation = rotation
    context.clearRect(left, 0, bandWidth, height)
    context.globalCompositeOperation = 'lighter'

    for (let index = 0; index < 64; index += 1) {
      const along = (index + .5) / 64
      const fade = envelope(along)
      for (let layer = 0; layer < glow.length; layer += 1) {
        const sprite = glow[layer]
        if (!sprite) continue
        const strand = strands[layer]
        const phase = turnAt(along) + rotation + strand.phase
        const depth = Math.cos(phase)
        const reach = radius * strand.radius * (.45 + .55 * fade)
        const x = axis(along) + Math.sin(phase) * reach / (1 - depth * .16)
        const y = along * height + depth * 14 * fade
        const breadth = radius * strand.glowWidth
        const knot = .78 + .22 * Math.cos(along * 32 + layer)
        context.globalAlpha = fade * (.49 + .26 * depth) * knot * (layer ? .68 : .79)
        context.drawImage(sprite, x - breadth / 2, y - breadth / 2, breadth, breadth)
      }
    }

    const sine = Math.sin(rotation)
    const cosine = Math.cos(rotation)
    for (let group = 0; group < groups.length; group += 1) {
      context.fillStyle = starColors[group]
      for (const star of groups[group]) {
        const depth = star.cosine * cosine - star.sine * sine
        const horizontal = star.sine * cosine + star.cosine * sine
        const perspective = 1 / (1 - depth * .16)
        const x = star.x + horizontal * star.reach * perspective
        const y = star.y + star.depthHeight * depth
        const size = star.size * perspective
        context.globalAlpha = star.alpha * (.78 + depth * .22)
        context.fillRect(x, y, size, size)

        if (star.halo) {
          context.drawImage(star.halo, x - 17, y - 17, 34, 34)
          context.globalAlpha *= .45
          context.fillRect(x - 3, y + .2, 7, .65)
          context.fillRect(x + .2, y - 3, .65, 7)
        }
      }
    }

    context.globalAlpha = 1
    context.globalCompositeOperation = 'source-over'
  }
}
