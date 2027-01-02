import { resetScroll } from './scroll'

function seek(stage: HTMLElement, distance: number) {
  const top = stage.parentElement.getBoundingClientRect().top - parseFloat(getComputedStyle(stage).top)
  resetScroll()
  window.scrollTo({ top: scrollY + top + distance, behavior: 'instant' })
  resetScroll()
}

export function jumpToProject(stage: HTMLElement, index: number) {
  if (!stage.parentElement.classList.contains('pinned')) {
    stage.scrollIntoView({ block: 'start', behavior: 'instant' })
    return
  }
  seek(stage, index * Number(stage.dataset.step) + Number(stage.dataset.hold) * .5)
}

export function watchShowcase(stage: HTMLElement, select: (index: number) => void) {
  const track = stage.parentElement
  const nav = stage.querySelector<HTMLElement>('.project-nav')
  const progress = nav.querySelector<HTMLElement>('.project-progress')
  const panels = Array.from(stage.querySelectorAll<HTMLElement>('.project-panel'))
  const motion = matchMedia('(prefers-reduced-motion: no-preference)')
  const header = document.querySelector('header')
  const bar = document.querySelector('.mobile-enquiry')
  let frame = 0, current = 0, step = 0, hold = 0, top = 0
  let overflow: number[] = []

  function update() {
    frame = 0
    if (!motion.matches) return
    const y = track.getBoundingClientRect().top
    if (y < innerHeight * .76) track.classList.add('in-view')
    const distance = Math.max(0, top - y)
    const index = Math.min(panels.length - 1, Math.floor(distance / step))
    const local = distance - index * step
    progress.style.setProperty('--travel', String(Math.min(1, distance / (step * panels.length))))
    // Use page scroll for excess copy, with a pause at each end for reading.
    const travel = Math.max(0, Math.min(1, (local - hold) / (step - 2 * hold)))
    const exit = index === panels.length - 1 ? 0 : Math.max(0, (local - step + hold * .82) / (hold * .82))
    const panel = panels[index]
    // Pull back for the zoom, then clear space on the left for lateral entries.
    panel.style.translate = (index === 0 ? 0 : -12 * exit) + '% ' + (-overflow[index] * travel) + 'px'
    panel.style.scale = String(index === 0 ? 1 - .12 * exit : 1)
    panel.style.opacity = String(1 - .75 * exit)
    if (index !== current) {
      if (panels[current].contains(document.activeElement)) {
        nav.querySelectorAll('button')[index].focus({ preventScroll: true })
      }
      current = index
      select(index)
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update)
  }
  function measure() {
    track.classList.toggle('pinned', motion.matches)
    if (!motion.matches) {
      progress.style.removeProperty('--travel')
      panels.forEach(panel => panel.removeAttribute('style'))
      return
    }
    const heights = panels.map(panel => panel.offsetHeight)
    const available = innerHeight - header.clientHeight - (bar?.clientHeight || 0) - 16
    const height = Math.min(Math.max(...heights), Math.max(100, available - nav.offsetHeight))
    top = header.clientHeight + 8 + Math.max(0, (available - height - nav.offsetHeight) / 2)
    overflow = heights.map(h => Math.max(0, h - height))
    const excess = Math.max(...overflow)
    hold = excess ? 42 : Math.max(90, innerHeight * .15)
    step = Math.round(excess ? Math.max(innerHeight * .55, excess + 150) : innerHeight * .75)
    stage.dataset.step = String(step)
    stage.dataset.hold = String(hold)
    stage.style.setProperty('--pin-top', top + 'px')
    stage.style.setProperty('--window', height + 'px')
    track.style.setProperty('--run', step * panels.length + 'px')
    schedule()
  }
  function followFocus(event: FocusEvent) {
    const target = event.target as HTMLElement
    if (!motion.matches || !target.matches(':focus-visible')) return
    const index = panels.findIndex(panel => panel.contains(target))
    if (index >= 0 && overflow[index]) seek(stage, (index + 1) * step - hold)
  }
  const size = new ResizeObserver(measure)
  size.observe(nav)
  panels.forEach(panel => size.observe(panel))
  const visible = new IntersectionObserver(([entry]) => {
    window.removeEventListener('scroll', schedule)
    if (entry.isIntersecting) {
      window.addEventListener('scroll', schedule, { passive:true })
      schedule()
    }
  })
  visible.observe(track)
  stage.addEventListener('focusin', followFocus)
  window.addEventListener('resize', measure)
  motion.addEventListener('change', measure)
  measure()
  return () => {
    visible.disconnect()
    size.disconnect()
    stage.removeEventListener('focusin', followFocus)
    window.removeEventListener('resize', measure)
    window.removeEventListener('scroll', schedule)
    motion.removeEventListener('change', measure)
    cancelAnimationFrame(frame)
  }
}
