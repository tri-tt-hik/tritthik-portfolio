const defaultDuration = 940
const componentEdges = '.workflow, .workflow-node, .project-screenshot-cover, .orbit-card, .experience-body, .focus-list article, .skill-group, .education-entry, .achievements-grid article, .contact-aside, .button'

function ease(start, end, progress) {
  const value = Math.max(0, Math.min(1, (progress - start) / (end - start)))
  return value * value * (3 - 2 * value)
}

function random(index, salt) {
  const value = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453
  return value - Math.floor(value)
}

function samplePanel(panel, context, bounds) {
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

  const starBand = panel.querySelector('.orbit-star-band')
  if (starBand) {
    const rect = starBand.getBoundingClientRect()
    if (visible(rect) && getComputedStyle(starBand).visibility === 'visible') {
      context.globalAlpha = .65
      context.drawImage(starBand, rect.left - left, rect.top - top, rect.width, rect.height)
      context.globalAlpha = 1
    }
  }

  while (text.nextNode()) {
    const node = text.currentNode
    const parent = node.parentElement
    if (!node.textContent.trim() || parent.closest('svg') || !visible(parent.getBoundingClientRect())) continue

    const style = getComputedStyle(parent)
    if (style.visibility !== 'visible') continue
    context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
    context.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing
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

  const pixels = context.getImageData(0, 0, width, height).data
  const stride = width < 650 ? 4 : 5
  const points = []
  for (let y = 0; y < height; y += stride) {
    for (let x = 0; x < width; x += stride) {
      const scanX = x + (Math.floor(y / stride) % 2)
      if (scanX < width && pixels[(y * width + scanX) * 4 + 3] > 45) points.push([scanX, y])
    }
  }

  const count = Math.min(points.length, 1900)
  return Array.from({ length: count }, (_, index) => {
    const [x, y] = points[Math.floor(index * points.length / count)]
    const along = random(index, 1)
    return {
      x, y,
      cloudX: width * (.08 + along * .84),
      cloudY: height * (.61 - along * .23 + (random(index, 2) + random(index, 3) - 1) * .34),
      size: .85 + random(index, 4) * 1.55,
      accent: index % 7 === 0,
    }
  })
}

export function createParticleTransition(canvas) {
  const context = canvas.getContext('2d')
  const sample = document.createElement('canvas')
  const sampleContext = sample.getContext('2d', { willReadFrequently: true })
  if (!context || !sampleContext) return null

  let frame = 0
  let clearPanels = () => {}

  function cancel() {
    cancelAnimationFrame(frame)
    context.clearRect(0, 0, canvas.width, canvas.height)
    clearPanels()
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

    const scale = Math.min(devicePixelRatio || 1, 1.5)
    canvas.width = Math.round(width * scale)
    canvas.height = Math.round(height * scale)
    sample.width = width
    sample.height = height
    context.setTransform(scale, 0, 0, scale, 0, 0)

    const outgoing = samplePanel(previous, sampleContext, { ...rect.toJSON(), width, height })
    const incoming = samplePanel(next, sampleContext, { ...rect.toJSON(), width, height })
    const theme = getComputedStyle(canvas)
    const color = theme.getPropertyValue('--flight-star').trim()
    const accent = theme.getPropertyValue('--flight-gold').trim()
    const started = performance.now()
    next.style.opacity = '0'

    clearPanels = () => {
      previous.style.removeProperty('opacity')
      next.style.removeProperty('opacity')
    }

    function draw(points, spread, alpha) {
      if (alpha <= 0) return
      context.globalAlpha = alpha
      for (let accentPass = 0; accentPass < 2; accentPass += 1) {
        context.fillStyle = accentPass ? accent : color
        context.beginPath()
        for (const star of points) {
          if (star.accent !== Boolean(accentPass)) continue
          const x = star.x + (star.cloudX - star.x) * spread
          const y = star.y + (star.cloudY - star.y) * spread
          context.rect(x, y, star.size, star.size)
        }
        context.fill()
      }
    }

    function render(now) {
      const progress = Math.min(1, (now - started) / duration)
      previous.style.opacity = String(1 - ease(.01, .27, progress))
      next.style.opacity = String(ease(.71, 1, progress))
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
