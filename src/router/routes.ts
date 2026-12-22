import type { RouteRecordRaw } from 'vue-router'

/** 站点正式域名：canonical / sitemap / og:url 都用它 */
export const SITE_URL = 'https://cv.ruiyun.online'

export interface SeoMeta {
  title: string
  description: string
}

/** 各路由的标题与描述。客户端跳转和构建期预渲染都读这里 */
export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/Home.vue'),
    meta: {
      title: '张瑞 · Rui Zhang — 全栈工程师',
      description:
        '张瑞的个人站点。做前端也做后端——Vue、React、Taro、Spring Boot，以及把 AI 放进真实的开发流程。',
    } satisfies SeoMeta,
  },
  {
    path: '/blog',
    name: 'blog',
    component: () => import('../views/Blog.vue'),
    meta: {
      title: '作品与博客 — 张瑞 · Rui Zhang',
      description:
        '张瑞的作品与博客：练己小程序（Taro + React + Spring Boot）、AI 基础启蒙、Vue 3 / React 源码阅读与算法刷题笔记。',
    } satisfies SeoMeta,
  },
  {
    path: '/series/ai-learn',
    name: 'ai-learn',
    component: () => import('../views/series/AiLearn.vue'),
    meta: {
      title: 'AI 学习路径 — 张瑞 · Rui Zhang',
      description:
        '从 0 到 1 的 AI 开发笔记：Claude Code、MCP 协议、Prompt 工程、Skills 与多 Agent 协作工作流。',
    } satisfies SeoMeta,
  },
  {
    path: '/series/vue-source',
    name: 'vue-source',
    component: () => import('../views/series/VueSource.vue'),
    meta: {
      title: 'Vue 3 源码阅读 — 张瑞 · Rui Zhang',
      description:
        '逐行读 Vue 3 源码：响应式系统、虚拟 DOM、渲染器与 Diff、编译器、调度器与 TypeScript 类型系统。',
    } satisfies SeoMeta,
  },
  {
    path: '/series/react-source',
    name: 'react-source',
    component: () => import('../views/series/ReactSource.vue'),
    meta: {
      title: 'React 源码阅读 — 张瑞 · Rui Zhang',
      description:
        '读 React 的渲染与调度：JSX、Fiber 架构、Reconciler、Hooks、Scheduler 与 Concurrent 模式。',
    } satisfies SeoMeta,
  },
  {
    path: '/series/algorithm',
    name: 'algorithm',
    component: () => import('../views/series/Algorithm.vue'),
    meta: {
      title: '算法刷题：滑动窗口题单 — 张瑞 · Rui Zhang',
      description:
        '按题型刷算法：滑动窗口定长与不定长套路、LeetCode 代表题单与解题思路整理。',
    } satisfies SeoMeta,
  },
]

