import DefaultTheme from 'vitepress/theme'
import ThemeLayout from './ThemeLayout.vue'
import HomeLanding from './HomeLanding.vue'
import EeiLanding from './EeiLanding.vue'
import MceLanding from './MceLanding.vue'
import './custom.css'
import './subject-eei101.css'
import './subject-mce201.css'

export default {
  extends: DefaultTheme,
  Layout: ThemeLayout,
  enhanceApp({ app }) {
    app.component('HomeLanding', HomeLanding)
    app.component('EeiLanding', EeiLanding)
    app.component('MceLanding', MceLanding)
  }
}
