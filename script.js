const mouse = { x: innerWidth / 2, y: innerHeight / 2, dir: 'right' }

const updateMouse = e => {
  const p = e.touches?.[0] ?? e
  const x = p?.clientX ?? p?.pageX ?? 0
  mouse.dir = x < mouse.x ? 'left' : 'right'
  mouse.x = x
  mouse.y = p?.clientY ?? p?.pageY ?? 0
}

;['pointermove', 'pointerdown', 'touchmove'].forEach(type =>
  addEventListener(type, updateMouse, { passive: true })
)

const canvas = document.querySelector('#test')
const ctx = canvas.getContext('2d')

let w = canvas.width = innerWidth
let h = canvas.height = innerHeight

let ticker = 0
let lastTime = 0
const fpsInterval = 10

const tags = []
const maxLines = 12

class Tag {
  constructor({ ind }) {
    this.ind = ind
    this.x = w / 2
    this.y = h / 2
    this.lastX = this.x
    this.lastY = this.y
    this.tilt = 8 + ind / 2
    this.color = 200 + ind
  }

  update() {
    const ax = (mouse.x - this.lastX) * 0.008 * this.tilt
    const ay = (mouse.y - this.lastY) * 0.008 * this.tilt

    this.x += ax
    this.y += ay

    ctx.strokeStyle = `hsla(${this.color + Math.cos(ticker) * this.ind * 0.1}, 80%, 40%, .5)`
    ctx.beginPath()
    ctx.moveTo(this.lastX, this.lastY)
    ctx.lineTo(this.x, this.y)
    ctx.stroke()

    this.lastX = this.x
    this.lastY = this.y
  }
}

const init = () => {
  tags.length = 0
  for (let i = 0; i < maxLines; i++) {
    tags.push(new Tag({ ind: i }))
  }
}

const animate = time => {
  requestAnimationFrame(animate)
  if (time - lastTime < fpsInterval) return
  lastTime = time

  ticker += 0.1

  for (const tag of tags) tag.update()

  ctx.fillStyle = 'rgba(255,255,255,.1)'
  ctx.fillRect(0, 0, w, h)
}

addEventListener('resize', () => {
  w = canvas.width = innerWidth
  h = canvas.height = innerHeight
})

init()
requestAnimationFrame(animate)
