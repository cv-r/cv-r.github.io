import type { RouteRecordRaw } from 'vue-router'
// 首页同步引入：它承担首屏，不能等异步 chunk —— 否则导航和页脚先出来，中间内容后插入
import Home from '../views/Home.vue'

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
    component: Home,
    meta: {
      title: '张瑞 · Rui Zhang — 全栈工程师',
      description:
        '张瑞的个人站点。做前端也做后端——Vue、React、Taro、Spring Boot，以及把 AI 放进真实的开发流程。',
    } satisfies SeoMeta,
  },
  {
    path: '/works',
    name: 'works',
    component: () => import('../views/Works.vue'),
    meta: {
      title: '作品 — 张瑞 · Rui Zhang',
      description:
        '张瑞的作品：练己小程序（Taro + React + Spring Boot，AI 全流程开发）、AI 基础启蒙 Transformer Explorer、npm 开源工具包。',
    } satisfies SeoMeta,
  },
  {
    path: '/blog',
    name: 'blog',
    component: () => import('../views/Blog.vue'),
    meta: {
      title: '博客与系列 — 张瑞 · Rui Zhang',
      description:
        '张瑞的写作与系列教程：Vue 3 源码、React 源码、算法刷题、AI 学习资源与工程随笔。',
    } satisfies SeoMeta,
  },
  {
    path: '/experience',
    name: 'experience',
    component: () => import('../views/Experience.vue'),
    meta: {
      title: '经历 — 张瑞 · Rui Zhang',
      description:
        '张瑞的经历：C 端交易与 B 端管理、线下阵地数字化、配置化页面体系与 UI 组件库、医疗 AI 辅助诊断平台，以及完整的技能清单。',
    } satisfies SeoMeta,
  },
  {
    path: '/series/ai-learn',
    name: 'ai-learn',
    component: () => import('../views/series/AiLearn.vue'),
    meta: {
      title: 'AI 学习资源 — 张瑞 · Rui Zhang',
      description:
        '精选 AI 教程与学习资源：Anthropic / OpenAI 官方文档、Prompt 工程指南、大模型课程与中文入门教程。',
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

