import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import EspInstallButton from './components/EspInstallButton.vue'
import GitHubStars from './components/GitHubStars.vue'
import SupportButton from './components/SupportButton.vue'
import USBSerialLogs from './components/USBSerialLogs.vue'

export default {
  extends: DefaultTheme,
  Layout: {
    setup() {
      return () => h(DefaultTheme.Layout, null, {
        'nav-bar-content-after': () => h(GitHubStars),
        'doc-footer-before': () => h(SupportButton),
      })
    },
  },
  enhanceApp({ app }) {
    app.component('EspInstallButton', EspInstallButton)
    app.component('USBSerialLogs', USBSerialLogs)
  },
}
