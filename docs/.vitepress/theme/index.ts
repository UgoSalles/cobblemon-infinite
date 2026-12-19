import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './custom.css'
import Icon from './Icon.vue'
import Item from './Item.vue'
import Recipe from './Recipe.vue'
import RecipeTabs from './RecipeTabs.vue'
import Feature from './Feature.vue'
import NotFound from './NotFound.vue'
import Breadcrumb from './Breadcrumb.vue'
import ReadingUI from './ReadingUI.vue'
import MobileBar from './MobileBar.vue'
import HomeStats from './HomeStats.vue'
import Banner from './Banner.vue'
import Types from './Types.vue'
import Tile from './Tile.vue'
import Gym from './Gym.vue'
import LevelCap from './LevelCap.vue'
import Tier from './Tier.vue'
import OreMap from './OreMap.vue'
import ArmorBars from './ArmorBars.vue'
import DexFilter from './DexFilter.vue'
import './modern.css'
import './visual.css'
import './visual-icons.css'
import './install.css'
import { installUI } from './ui'
import { installTransition } from './transition'
import { installFx } from './fx'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'not-found': () => h(NotFound),
    'doc-before': () => [h(Breadcrumb), h(Banner)],
    'layout-top': () => h(ReadingUI),
    'layout-bottom': () => h(MobileBar),
    'home-hero-after': () => h(HomeStats)
  }),
  enhanceApp({ app, router }) {
    installTransition(router)
    installFx(router)
    installUI()
    if (typeof window !== 'undefined') {
      document.addEventListener('pointermove', (e) => {
        const c = (e.target as HTMLElement | null)?.closest?.('.VPFeature, .modc, .tile') as HTMLElement | null
        if (!c) return
        const r = c.getBoundingClientRect()
        c.style.setProperty('--mx', e.clientX - r.left + 'px')
        c.style.setProperty('--my', e.clientY - r.top + 'px')
      }, { passive: true })
    }
    app.component('Icon', Icon)
    app.component('Item', Item)
    app.component('Recipe', Recipe)
    app.component('RecipeTabs', RecipeTabs)
    app.component('Feature', Feature)
    for (const [n, c] of Object.entries({ Types, Tile, Gym, LevelCap, Tier, OreMap, ArmorBars, DexFilter })) app.component(n, c)
  }
} satisfies Theme
