import DefaultTheme from 'vitepress/theme'
import ArticleMeta from './ArticleMeta.vue'
import TagPage from './TagPage.vue'
import PostList from './PostList.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // ArticleMeta is injected right after each page's H1 by a markdown plugin
    // in config.js, so it sits under the title instead of above it.
    app.component('ArticleMeta', ArticleMeta)
    app.component('TagPage', TagPage)
    app.component('PostList', PostList)
  },
}
