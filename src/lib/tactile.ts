import { createWater } from './water'

const motion = matchMedia('(prefers-reduced-motion: reduce)')
const canvas = document.createElement('canvas')
canvas.ariaHidden = 'true'
canvas.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9998'
let water: ReturnType<typeof createWater> | undefined
let frame = 0, last = 0, tick = 0
let move: PointerEvent | Touch
let press: PointerEvent
let previous: [number, number]
let card: HTMLElement

function release() {
  card?.style.removeProperty('--tilt')
  card?.style.removeProperty('--spot')
  card = null
  move = null
}

function tilt(point: MouseEvent | Touch) {
  const next = (point.target as Element)?.closest?.<HTMLElement>('#work .sample,.service-row')
  if (next !== card) release()
  card = next
  if (!card) return
  const box = card.getBoundingClientRect()
  const u = (point.clientX - box.left) / box.width
  const v = (point.clientY - box.top) / box.height
  const strength = (card.matches('.sample') ? 4 : 1) / Math.max(.5, Math.hypot(u-.5,v-.5))
  card.style.setProperty('--tilt', 'perspective(1200px) rotateX(' + (v-.5)*strength + 'deg) rotateY(' + (.5-u)*strength + 'deg)')
  card.style.setProperty('--spot', u*100 + '% ' + v*100 + '%')
}

function stop() {
  cancelAnimationFrame(frame)
  frame = tick = 0
  previous = press = null
  release()
  canvas.remove()
}

function draw(now: number) {
  frame = 0
  const moving = !!move
  const point = move || press
  move = null
  if (moving && 'pointerType' in point) tilt(point)
  if (water === undefined) water = createWater(canvas)
  if (!water) { press = null; return }

  const tap = press
  press = null
  const pos: [number, number] = point && [point.clientX, innerHeight-point.clientY]
  const from = tap ? [tap.clientX,innerHeight-tap.clientY] : previous
  const stroke = pos && from && Math.hypot(pos[0]-from[0],pos[1]-from[1]) > 2
  if (tap || stroke) last = now
  if (pos && (tap || stroke || !previous)) previous = pos
  if (!tap && !stroke && (!tick || now-last >= 680)) {
    if (tick) previous = null
    tick = 0
    canvas.remove()
    return
  }

  if (!canvas.isConnected) { water.reset(); document.body.append(canvas) }
  // Fixed steps keep propagation speed independent of display refresh rate.
  const dt = 1000/120
  if (!tick) tick = now-dt
  tick = Math.max(tick,now-4*dt)
  let force = tap ? .95 : stroke ? .34 : 0
  while (now-tick >= dt-.01) {
    water.step(from,pos,force)
    force = 0
    tick += dt
  }
  if (force) { water.step(from,pos,force); tick = now }
  water.paint(Math.min(1,(680-now+last)/250))
  frame = requestAnimationFrame(draw)
}

function input(e: PointerEvent | TouchEvent) {
  if (motion.matches) return
  if ('touches' in e) move = e.touches[0]
  else {
    if (e.type === 'pointerdown') press = e
    move = e
  }
  if (!frame) frame = requestAnimationFrame(draw)
}

for (const type of ['pointerdown','pointermove','touchmove']) window.addEventListener(type,input,{passive:true})
for (const type of ['pointerup','pointercancel','touchend','touchcancel','blur']) window.addEventListener(type,release)
window.addEventListener('scroll', () => { if (card) release() })
document.documentElement.addEventListener('pointerleave', () => { previous = null; release() })
motion.onchange = stop
window.addEventListener('resize',stop)
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); stop(); water = null })
canvas.addEventListener('webglcontextrestored', () => { water = undefined })
