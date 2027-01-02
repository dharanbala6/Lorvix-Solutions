import type Lenis from 'lenis'

let scroll: Lenis | undefined

// Bound a wheel burst or flick to one scene, without snapping short gestures
// or trapping visitors at the beginning or end of a pinned section.
function gestureRange() {
  for (const stage of document.querySelectorAll<HTMLElement>('.pinned .work-stage, .process-stage')) {
    const style = getComputedStyle(stage)
    if (style.position !== 'sticky') continue
    const track = stage.parentElement
    const start = scrollY + track.getBoundingClientRect().top - parseFloat(style.top)
    const length = track.offsetHeight - stage.offsetHeight
    const step = Number(stage.dataset.step) || length * .28
    const offset = scrollY - start
    if (offset < -step || offset > length + step) continue
    // The process timeline starts on its title, then advances by 28% per step.
    if (!stage.dataset.step) return {
      processStep: step,
      min: offset < step * .5 ? -Infinity : scrollY - step,
      max: offset > step * 2.65 ? Infinity : scrollY + step,
    }
    const index = Math.floor((offset + .5) / step)
    // Land inside the next panel, away from its fading edge.
    return {
      processStep: 0,
      min: offset < step ? -Infinity : Math.max(scrollY - step, start + (index - .75) * step),
      max: offset >= length - step ? Infinity : Math.min(scrollY + step, start + (index + 1.45) * step),
    }
  }
}

export function enableScrolling() {
  const eligible = matchMedia('(prefers-reduced-motion: no-preference)')
  let disposed = false
  async function sync() {
    if (!eligible.matches) {
      scroll?.destroy()
      scroll = undefined
      return
    }
    // Defer the library until after the initial render.
    const library = await import('lenis').catch(() => null)
    if (!library || disposed || !eligible.matches || scroll) return
    let range: ReturnType<typeof gestureRange>
    let last = 0, started = 0, direction = 0
    scroll = new library.default({
      autoRaf: true,
      lerp: .095,
      wheelMultiplier: .82,
      syncTouch: true,
      syncTouchLerp: .105,
      touchInertiaExponent: 1.28,
      virtualScroll(data) {
        const { event, deltaY } = data
        if (event.ctrlKey || ('touches' in event && event.touches.length > 1)) return false
        if (event.type === 'touchstart') range = gestureRange()
        if (event.type === 'wheel') {
          const now = performance.now()
          if (now - last > 160 || now - started > 480 || Math.sign(deltaY) !== direction) {
            range = gestureRange()
            started = now
          }
          last = now
          direction = Math.sign(deltaY)
        }
        if (!range || !deltaY) return true
        const { min, max } = range
        const limit = (y: number) => Math.min(max, Math.max(min, y))
        // A fast flick should take time to traverse a step. Give short moves
        // a proportionally shorter duration and leave both exits unrestricted.
        if (range.processStep && Number.isFinite(deltaY > 0 ? max : min)) {
          if (event.type !== 'touchend' && event.cancelable) {
            event.preventDefault()
            const target = limit(scroll.targetScroll + deltaY)
            const fraction = Math.abs(target - scroll.animatedScroll) / range.processStep
            scroll.scrollTo(target, {
              programmatic: false,
              duration: Math.max(.16, fraction * 1.04),
              easing: t => t * (1.35 - .35 * t),
            })
          }
          // Let Lenis track touch release without adding another inertia impulse.
          data.deltaY = 0
          return true
        }
        if (event.type === 'touchend') {
          // Lenis computes the release velocity after this callback.
          const instance = scroll
          requestAnimationFrame(() => {
            if (scroll !== instance || instance.isTouching) return
            const target = limit(instance.targetScroll)
            if (target !== instance.targetScroll) instance.scrollTo(target, { programmatic: false })
          })
        } else {
          const y = scroll.targetScroll
          data.deltaY = limit(y + deltaY) - y
          if (!data.deltaY && event.cancelable) event.preventDefault()
        }
        return true
      },
      stopInertiaOnNavigate: true,
      prevent: node => node.matches('textarea,select,dialog,.mobile-menu nav,[data-lenis-prevent]'),
    })
  }
  sync()
  eligible.addEventListener('change', sync)
  window.addEventListener('hashchange', resetScroll)
  return () => {
    disposed = true
    eligible.removeEventListener('change', sync)
    window.removeEventListener('hashchange', resetScroll)
    scroll?.destroy()
    scroll = undefined
  }
}

export function resetScroll() {
  scroll?.reset()
}

// Only animate new arrivals. Content stays visible without JS or while loading.
export function revealOnScroll() {
  if (!window.IntersectionObserver) return
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  if (reduced.matches) return
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      if (!target.matches(':focus-within, :target')) target.classList.add('reveal-once')
    }
  })
  const items = document.querySelectorAll(
    '.work-title, .service-row, [data-study].split, [data-study] > .split, .story, .featured, .why li'
  )
  items.forEach(item => {
    if (item.getBoundingClientRect().top >= innerHeight) observer.observe(item)
  })
  function clear() {
    observer.disconnect()
    items.forEach(item => item.classList.remove('reveal-once'))
    reduced.removeEventListener('change', clear)
  }
  reduced.addEventListener('change', clear)
  return clear
}
