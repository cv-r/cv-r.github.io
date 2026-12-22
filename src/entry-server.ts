import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory, createRouter } from 'vue-router'
import App from './App.vue'
import { routes } from './router/routes'
import { vReveal } from './directives/reveal'

/**
 * 构建期预渲染入口：scripts/prerender.mjs 会 import 它，
 * 把每个路由渲染成真实的 HTML 写进 dist/ 对应目录，
 * 这样百度收录的是带正文的静态页，而不是 <div id="app"></div> 空壳。
 */
export async function render(url: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes,
    scrollBehavior() {
      return { top: 0 }
    },
  })

  const app = createSSRApp(App)
  app.use(router)
  app.directive('reveal', vReveal)

  await router.push(url)
  await router.isReady()

  const html = await renderToString(app)
  return { html, meta: router.currentRoute.value.meta }
}
