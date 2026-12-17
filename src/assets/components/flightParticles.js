import { sampleStarBand } from './projectStarBand'

const defaultDuration = 940
const fadeEase = 'cubic-bezier(.3333, 0, .6667, 1)'
const componentEdges = '.workflow, .workflow-node, .project-screenshot-cover, .orbit-card, .experience-body, .focus-list article, .skill-group, .education-entry, .achievements-grid article, .contact-aside, .button'

function ease(start, end, progress) {
  const value = Math.max(0, Math.min(1, (progress - start) / (end - start)))
  return value * value * (3 - 2 * value)
}

function random(index, salt) {
  const value = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453
  return value - Math.floor(value)
}

function samplePanel(panel, context, bounds, scale) {
  const { left, top, width, height } = bounds
  const bottom = Math.min(top + height, panel.getBoundingClientRect().bottom)
  const visible = rect => rect.width > 0 && rect.height > 0 && rect.right > left && rect.left < left + width
    && rect.bottom > top && rect.top < bottom
  const text = document.createTreeWalker(panel, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  context.clearRect(0, 0, width, height)
  context.save()
  context.beginPath()
  context.rect(0, 0, width, bottom - top)
  context.clip()
  context.textBaseline = 'middle'
  context.fillStyle = '#fff'
  context.strokeStyle = '#ffffffb0'
  context.lineWidth = 1 / scale

  while (text.nextNode()) {
    const node = text.currentNode
    const parent = node.parentElement
    const content = node.textContent.trim()
    if (!content || parent.closest('svg')) continue

    const style = getComputedStyle(parent)
    if (style.visibility !== 'visible') continue
    range.selectNodeContents(node)
    const lines = range.getClientRects()
    if (![...lines].some(visible)) continue

    context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
    context.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing
    if (lines.length === 1) {
      const rect = lines[0]
      context.fillText(content.replace(/\s+/g, ' '), rect.left - left, (rect.top + rect.bottom) / 2 - top)
      continue
    }

    for (const word of node.textContent.matchAll(/\S+/g)) {
      range.setStart(node, word.index)
      range.setEnd(node, word.index + word[0].length)
      const rect = range.getBoundingClientRect()
      if (visible(rect)) {
        context.fillText(word[0], rect.left - left, (rect.top + rect.bottom) / 2 - top, rect.width)
      }
    }
  }

  for (const element of panel.querySelectorAll(componentEdges)) {
    const rect = element.getBoundingClientRect()
    if (visible(rect) && getComputedStyle(element).visibility === 'visible') {
      context.strokeRect(rect.left - left, rect.top - top, rect.width, rect.height)
    }
  }
  context.restore()

  const { width: sampleWidth, height: sampleHeight } = context.canvas
  const pixels = context.getImageData(0, 0, sampleWidth, sampleHeight).data
  const stride = Math.max(2, Math.round((width < 650 ? 4 : 5) * scale))
  const points = []
  for (let y = 0; y < sampleHeight; y += stride) {
    const stagger = Math.floor(y / stride) % 2
    for (let x = stagger; x < sampleWidth; x += stride) {
      const pixel = y * sampleWidth + x
      if (pixels[pixel * 4 + 3] > 45) points.push(pixel)
    }
  }

  const band = panel.querySelector('.orbit-star-band')
  const bandPoints = band ? sampleStarBand(band) : []
  const bandBounds = bandPoints.length ? band.getBoundingClientRect() : null
  const count = Math.min(points.length, 1900 - bandPoints.length)
  const groups = [[], []]
  function addPoint(x, y, index) {
    const along = random(index, 1)
    groups[index % 7 === 0 ? 1 : 0].push({
      x, y,
      cloudX: width * (.08 + along * .84),
      cloudY: height * (.61 - along * .23 + (random(index, 2) + random(index, 3) - 1) * .34),
      size: .85 + random(index, 4) * 1.55,
    })
  }
  for (let index = 0; index < count; index += 1) {
    const pixel = points[Math.floor(index * points.length / count)]
    addPoint((pixel % sampleWidth) / scale, Math.floor(pixel / sampleWidth) / scale, index)
  }
  bandPoints.forEach((point, index) => {
    const x = point.x + bandBounds.left - left
    const y = point.y + bandBounds.top - top
    if (x >= 0 && x < width && y >= 0 && y < height) addPoint(x, y, count + index)
  })
  return groups
}

export function createParticleTransition(canvas) {
  const context = canvas.getContext('2d')
  const sample = document.createElement('canvas')
  const sampleContext = sample.getContext('2d', { willReadFrequently: true })
  if (!context || !sampleContext) return null

  let frame = 0
  let fades = []

  function cancel() {
    cancelAnimationFrame(frame)
    if (fades.length) {
      context.clearRect(0, 0, canvas.width, canvas.height)
      canvas.removeAttribute('data-playing')
      fades.forEach(fade => fade.cancel())
      fades = []
    }
  }

  function play(previous, next, finish, duration = defaultDuration) {
    cancel()
    const rect = canvas.getBoundingClientRect()
    const width = Math.floor(rect.width)
    const height = Math.floor(rect.height)
    if (!width || !height) {
      finish()
      return
    }

    const scale = Math.min(devicePixelRatio || 1, 1.25)
    const canvasWidth = Math.round(width * scale)
    const canvasHeight = Math.round(height * scale)
    if (canvas.width !== canvasWidth) canvas.width = canvasWidth
    if (canvas.height !== canvasHeight) canvas.height = canvasHeight
    context.setTransform(scale, 0, 0, scale, 0, 0)

    const sampleScale = Math.min(.64, 960 / width, 660 / height)
    const sampleWidth = Math.ceil(width * sampleScale)
    const sampleHeight = Math.ceil(height * sampleScale)
    if (sample.width !== sampleWidth) sample.width = sampleWidth
    if (sample.height !== sampleHeight) sample.height = sampleHeight
    sampleContext.setTransform(sampleScale, 0, 0, sampleScale, 0, 0)
    const bounds = { left: rect.left, top: rect.top, width, height }
    const outgoing = samplePanel(previous, sampleContext, bounds, sampleScale)
    const incoming = samplePanel(next, sampleContext, bounds, sampleScale)
    const theme = getComputedStyle(canvas)
    const colors = ['--flight-star', '--flight-gold'].map(name => theme.getPropertyValue(name).trim())
    const timing = { duration, fill: 'both' }
    const started = performance.now()
    fades = [
      previous.animate([
        { opacity: 1, offset: 0 }, { opacity: 1, offset: .01, easing: fadeEase },
        { opacity: 0, offset: .27 }, { opacity: 0, offset: 1 },
      ], timing),
      next.animate([
        { opacity: 0, offset: 0 }, { opacity: 0, offset: .71, easing: fadeEase }, { opacity: 1, offset: 1 },
      ], timing),
    ]
    fades.forEach(fade => { fade.startTime = started })
    canvas.setAttribute('data-playing', '')

    function draw(groups, spread, alpha) {
      if (alpha <= 0) return
      context.globalAlpha = alpha
      for (let group = 0; group < groups.length; group += 1) {
        context.fillStyle = colors[group]
        context.beginPath()
        for (const star of groups[group]) {
          const x = star.x + (star.cloudX - star.x) * spread
          const y = star.y + (star.cloudY - star.y) * spread
          context.rect(x, y, star.size, star.size)
        }
        context.fill()
      }
    }

    function render(now) {
      const progress = Math.min(1, (now - started) / duration)
      context.clearRect(0, 0, width, height)
      draw(outgoing, ease(.06, .53, progress), .86 * ease(0, .18, progress) * (1 - ease(.36, .61, progress)))
      draw(incoming, 1 - ease(.45, .95, progress), .86 * ease(.38, .57, progress) * (1 - ease(.76, 1, progress)))

      if (progress < 1) {
        frame = requestAnimationFrame(render)
      } else {
        cancel()
        finish()
      }
    }

    frame = requestAnimationFrame(render)
  }

  return { play, cancel }
}
