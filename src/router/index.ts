import { createRouter, createWebHistory } from 'vue-router'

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
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/Home.vue'),
    },
    {
      path: '/blog',
      name: 'blog',
      component: () => import('../views/Blog.vue'),
    },
    {
      path: '/series/ai-learn',
      name: 'ai-learn',
      component: () => import('../views/series/AiLearn.vue'),
    },
    {
      path: '/series/vue-source',
      name: 'vue-source',
      component: () => import('../views/series/VueSource.vue'),
    },
    {
      path: '/series/react-source',
      name: 'react-source',
      component: () => import('../views/series/ReactSource.vue'),
    },
    {
      path: '/series/algorithm',
      name: 'algorithm',
      component: () => import('../views/series/Algorithm.vue'),
    },
  ],
})

export default router
