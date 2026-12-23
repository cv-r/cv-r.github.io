<script setup lang="ts">
import SeriesPage from '../../components/SeriesPage.vue'
import type { Chapter } from '../../data/content'

const chapters: Chapter[] = [
  { num: 1,  title: '启程：React 仓库全景图',           desc: '从克隆 React 源码开始，理解 monorepo 结构、各包职责、以及从 JSX 到屏幕像素的完整链路。', status: 'done' },
  { num: 2,  title: 'JSX & createElement：语法糖背后',   desc: 'Babel 插件如何把 JSX 编译为 createElement 调用？Virtual DOM 的本质是什么数据结构？', status: 'done' },
  { num: 3,  title: 'Fiber 架构（上）：为什么需要 Fiber', desc: '同步渲染的卡顿问题 → 时间切片 → Fiber 节点的数据结构设计——理解 React 架构的演进动机。', status: 'done' },
  { num: 4,  title: 'Fiber 架构（下）：双缓冲与工作循环', desc: 'workLoop → beginWork → completeWork，双 Fiber 树（current & workInProgress）的协作方式。', status: 'done' },
  { num: 5,  title: 'Reconciler：Diff 算法的底层实现',    desc: '单节点 Diff、多节点 Diff、key 的作用、DOM 复用策略——从原理到源码的完整对照。', status: 'done' },
  { num: 6,  title: 'Render 阶段：beginWork 与 completeWork', desc: '递的阶段（beginWork）和归的阶段（completeWork），EffectList 收集副作用的全过程。', status: 'done' },
  { num: 7,  title: 'Commit 阶段：把变化写入真实 DOM',     desc: 'mutation 前中后三个子阶段——beforeMutation、mutation、layout，以及 useLayoutEffect 的执行时机。', status: 'done' },
  { num: 8,  title: 'Hooks 原理（上）：useState & useReducer', desc: '链表存储、不可变更新、批量更新、dispatch 的实现——从源码看 Hooks 的设计精髓。', status: 'done' },
  { num: 9,  title: 'Hooks 原理（下）：useEffect & useMemo', desc: '依赖数组比较算法、Effect 的执行与清理时机、useCallback 和 useMemo 的优化原理。', status: 'writing' },
  { num: 10, title: 'Scheduler：优先级调度与时间切片',     desc: 'lane 模型、任务优先级、过期时间、中断与恢复——React 如何做到「不阻塞用户的快速响应」。', status: 'soon' },
  { num: 11, title: '事件系统：合成事件与事件委托',          desc: 'React 为什么要有自己的事件系统？插件机制、dispatch 流程、与浏览器原生事件的关系。', status: 'soon' },
  { num: 12, title: 'Concurrent 模式：并发渲染的未来',      desc: 'Suspense、startTransition、useDeferredValue——并发特性背后的架构支撑。', status: 'soon' },
  { num: 13, title: '状态管理生态：Zustand & Jotai 源码简析', desc: '对比分析主流轻量状态库的源码设计，理解不可变数据、原子化、订阅模式的区别。', status: 'soon' },
]
</script>

<template>
  <SeriesPage
    code="REACT"
    title="React 源码"
    subtitle="从 0 到 1，读 React 的渲染与调度"
    intro="从 JSX 到 Fiber，从 Hooks 到 Concurrent。每章先问「这个设计解决什么问题」，再手写一个简化版验证理解。目前完成了 13 章里的 8 章。"
    :chapters="chapters"
  />
</template>
