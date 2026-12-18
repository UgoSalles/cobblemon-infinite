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
import { installTransition } from './transition'
import { installFx } from './fx'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, { 'not-found': () => h(NotFound) }),
  enhanceApp({ app, router }) {
    installTransition(router)
    installFx(router)
    app.component('Icon', Icon)
    app.component('Item', Item)
    app.component('Recipe', Recipe)
    app.component('RecipeTabs', RecipeTabs)
    app.component('Feature', Feature)
  }
} satisfies Theme
