import type { Router } from 'vitepress'

// Les animations des cartes Légendaires ne tournent que pour les cartes visibles (page légère).
export function installFx(router: Router) {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) e.target.classList.toggle('on', e.isIntersecting)
  }, { rootMargin: '80px' })
  const scan = () => document.querySelectorAll('.mon.fx').forEach((c) => io.observe(c))
  setTimeout(scan, 500)
  const after = router.onAfterRouteChange
  router.onAfterRouteChange = async (to) => {
    if (after) await after(to)
    setTimeout(scan, 400)
  }
}
