import { createRouter, createWebHistory } from 'vue-router'
import { SITE_URL, routes, type SeoMeta } from './routes'

/** 客户端路由切换时同步 <title> / description / canonical */
function canonicalUrl(path: string) {
  return SITE_URL + (path === '/' ? '/' : path.replace(/\/$/, ''))
}

function applySeo(route: { path: string; meta: unknown }) {
  if (typeof document === 'undefined') return
  const meta = route.meta as Partial<SeoMeta>
  if (meta.title) document.title = meta.title
  const desc = document.querySelector('meta[name="description"]')
  if (desc && meta.description) desc.setAttribute('content', meta.description)
  const canonical = document.querySelector('link[rel="canonical"]')
  if (canonical) canonical.setAttribute('href', canonicalUrl(route.path))
}

const router = createRouter({
  history: createWebHistory(),
  /**
   * 只管「回退还原」和「无 hash 时回顶部」。
   * /#anchor 的滚动由 App.vue 自己处理 —— 因为 <router-view> 上有
   * <transition mode="out-in">，此刻新视图还没挂载，这里查不到元素。
   * 详见 App.vue 的 scrollToHash。
   */
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
  routes,
})

router.afterEach((to) => applySeo(to))

export default router
