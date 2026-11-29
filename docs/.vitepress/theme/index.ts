import DefaultTheme from 'vitepress/theme'
import ThemeLayout from './ThemeLayout.vue'
import HomeLanding from './HomeLanding.vue'
import EeiLanding from './EeiLanding.vue'
import MceLanding from './MceLanding.vue'
import DicLanding from './DicLanding.vue'
import AeeLanding from './AeeLanding.vue'
import SubjectLanding from './SubjectLanding.vue'
import SlideViewer from './SlideViewer.vue'
import InteractiveLab from './InteractiveLab.vue'
import './custom.css'
import './subject-eei101.css'
import './subject-mce201.css'
import './subject-dic201.css'
import './subject-aee301.css'
import './subject-ebs211.css'
import './subject-ebs311.css'
import './subject-peb301.css'
import './subject-los201.css'
import './subject-dgt302.css'
import './subject-msa201.css'

export default {
  extends: DefaultTheme,
  Layout: ThemeLayout,
  enhanceApp({ app }) {
    app.component('HomeLanding', HomeLanding)
    app.component('EeiLanding', EeiLanding)
    app.component('MceLanding', MceLanding)
    app.component('DicLanding', DicLanding)
    app.component('AeeLanding', AeeLanding)
    app.component('SubjectLanding', SubjectLanding)
    app.component('SlideViewer', SlideViewer)
    app.component('InteractiveLab', InteractiveLab)
  }
}
