<script setup lang="ts">
import SeriesPage from '../../components/SeriesPage.vue'
import type { Chapter } from '../../data/content'

const chapters: Chapter[] = [
  { num: 1,  title: '起航：源码目录结构与设计哲学',      desc: '从克隆 Vue 3 仓库开始，理解 monorepo 结构、核心包职责、以及 Vue 的整体架构设计思路。', status: 'done' },
  { num: 2,  title: '响应式系统（上）：reactive 的实现',  desc: '深入 Proxy 劫持、依赖收集 track、触发更新 trigger，手写一个简易响应式系统。', status: 'done' },
  { num: 3,  title: '响应式系统（下）：ref、computed、watch', desc: 'ref 的值封装、computed 的惰性求值、watch 的多种重载——响应式 API 全家桶原理剖析。', status: 'writing' },
  { num: 4,  title: '虚拟 DOM：从 h 函数到 VNode 树',     desc: 'createVNode 的核心实现、VNode 的类型系统、PatchFlag 静态标记与靶向更新。', status: 'done' },
  { num: 5,  title: '渲染器（上）：mount 挂载流程',       desc: 'createRenderer → patch → mountElement，一步一步走完组件的首次渲染全流程。', status: 'writing' },
  { num: 6,  title: '渲染器（下）：update 更新与 Diff 算法', desc: '双端对比、最长递增子序列、key 的作用——从源码看 Diff 为什么这么快。', status: 'writing' },
  { num: 7,  title: '组件系统：组件的挂载、更新与卸载',     desc: 'createComponentInstance → setupComponent → setupRenderEffect，组件生命周期本质。', status: 'soon' },
  { num: 8,  title: '编译器（上）：Template 到 AST',       desc: '词法分析与语法分析——parse 阶段如何把 template 字符串变成抽象语法树。', status: 'soon' },
  { num: 9,  title: '编译器（下）：AST 到 Render 函数',    desc: 'transform 转换阶段 + generate 代码生成——编译器三部曲完整串联。', status: 'soon' },
  { num: 10, title: '调度器：nextTick 与异步更新队列',      desc: '任务调度、微任务 vs 宏任务、更新队列的批量处理，理解 Vue 的异步更新机制。', status: 'soon' },
  { num: 11, title: '内置组件：KeepAlive、Teleport、Suspense', desc: '三个特殊组件的底层实现——缓存策略、传送门原理、异步屏障。', status: 'soon' },
  { num: 12, title: 'TypeScript 类型体操：Vue 3 的类型系统', desc: '泛型推导、条件类型、重载签名——Vue 3 如何用 TS 提供一流的类型支持。', status: 'soon' },
]
</script>

<template>
  <SeriesPage
    code="VUE"
    title="Vue 3 源码"
    subtitle="从 0 到 1，逐行读一遍源码"
    intro="每章围绕一个模块，先讲原理，再手写一个简化实现，最后对照源码。读到哪里写到哪，目前完成了 12 章里的 3 章。"
    :chapters="chapters"
  />
</template>
