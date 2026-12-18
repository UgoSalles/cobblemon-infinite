// Petites interactions communes : agrandir une capture, déplier la description d'un mod.
export function installUI() {
  if (typeof window === 'undefined') return
  let box: HTMLElement | null = null
  const close = () => { box?.remove(); box = null }
  document.addEventListener('click', (e) => {
    const el = e.target as HTMLElement | null
    if (box) return close()
    const card = el?.closest?.('.modc')
    if (card && !el!.closest('a')) { card.classList.toggle('open'); return }
    const img = el?.closest?.('.shots img, .feat-media img, .gym-pic img, .tier-pic img, .tile:not(.link) .tile-pic img') as HTMLImageElement | null
    if (!img) return
    box = document.createElement('div')
    box.className = 'lb'
    const big = document.createElement('img')
    big.src = img.currentSrc || img.src
    // La vignette (350 px) s'affiche tout de suite, la version complète la remplace si elle existe.
    const tries = /_350\.webp$/.test(big.src) ? ['.png', '.jpeg', '.webp'].map(x => big.src.replace(/_350\.webp$/, x)) : []
    const next = () => { const u = tries.shift(); if (!u) return; const t = new Image(); t.onload = () => { big.src = u }; t.onerror = next; t.src = u }
    next()
    const cap = img.closest('figure')?.querySelector('figcaption')?.textContent || img.alt
    box.append(big)
    if (cap) { const p = document.createElement('p'); p.textContent = cap; box.append(p) }
    document.body.append(box)
  })
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close() })
}
