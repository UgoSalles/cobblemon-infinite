import type { Router } from 'vitepress'

// Transition entre les pages : la page se dézoome, une Poké Ball tourne, puis la nouvelle page zoome.
export function installTransition(router: Router) {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const html = document.documentElement
  const el = document.createElement('div')
  el.className = 'pt-overlay'
  el.setAttribute('aria-hidden', 'true')
  el.innerHTML = '<div class="pt-zoom"><div class="pt-ball"></div></div>'
  document.body.appendChild(el)

  let busy = false
  let safety = 0
  let cleanup = 0
  const samePage = (to: string) => new URL(to, location.href).pathname === location.pathname

  const start = () => {
    clearTimeout(cleanup)
    busy = true
    html.classList.remove('pt-in')
    html.classList.add('pt-out')
    el.className = 'pt-overlay pt-on'
    safety = window.setTimeout(end, 6000)
  }
  const end = () => {
    if (!busy) return
    busy = false
    clearTimeout(safety)
    html.classList.remove('pt-out')
    html.classList.add('pt-in')
    el.className = 'pt-overlay pt-off'
    cleanup = window.setTimeout(() => {
      el.className = 'pt-overlay'
      html.classList.remove('pt-in')
    }, 650)
  }

  const before = router.onBeforeRouteChange
  router.onBeforeRouteChange = async (to) => {
    if (before && (await before(to)) === false) return false
    if (samePage(to)) return
    start()
    await new Promise((r) => setTimeout(r, 340))
  }
  const after = router.onAfterRouteChange
  router.onAfterRouteChange = async (to) => {
    if (after) await after(to)
    requestAnimationFrame(() => requestAnimationFrame(end))
  }
}
