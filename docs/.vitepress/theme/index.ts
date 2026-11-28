import DefaultTheme from 'vitepress/theme'
import ThemeLayout from './ThemeLayout.vue'
import HomeLanding from './HomeLanding.vue'
import EeiLanding from './EeiLanding.vue'
import './custom.css'
import './subject-eei101.css'

export default {
  extends: DefaultTheme,
  Layout: ThemeLayout,
  enhanceApp({ app }) {
    app.component('HomeLanding', HomeLanding)
    app.component('EeiLanding', EeiLanding)
  }
}
