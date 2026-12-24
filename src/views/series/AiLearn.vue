<script setup lang="ts">
import { aiResources } from '../../data/content'

/**
 * AI 学习资源页：博客页 AI 卡片点进来的页面。
 * 不再按章节写笔记，改成整理市面上值得看的 AI 教程 / 文档 / 课程。
 */
const total = aiResources.reduce((n, g) => n + g.items.length, 0)
</script>

<template>
  <main>
    <!-- ═══════════════ 页头 ═══════════════ -->
    <header class="relative overflow-hidden px-5 py-16 md:px-8 md:py-20">
      <div
        class="glow-orb animate-pulse-glow left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
        style="width: 440px; height: 440px; opacity: 0.16"
      />

      <div class="relative mx-auto max-w-3xl">
        <router-link
          to="/blog"
          class="inline-flex items-center gap-1.5 text-sm text-dim transition-colors hover:text-accent"
        >
          ← 返回博客
        </router-link>

        <div class="mt-8 text-center">
          <p class="eyebrow">学习资源 / AI RESOURCES</p>
          <p class="gradient-text mt-2 text-5xl font-black tracking-tight">AI</p>
          <h1 class="mt-3 text-2xl font-black tracking-tight md:text-3xl">AI 学习资源</h1>
          <p class="mt-3 text-dim">市面上值得看的 AI 教程、文档与课程</p>
          <p class="mx-auto mt-5 max-w-2xl leading-relaxed text-dim">
            按「官方文档 / 开源课程 / 系统课程 / 中文资源」分组整理，每一条都附一句适合谁看。
          </p>

          <div class="mt-7 flex flex-wrap justify-center gap-2 text-xs">
            <span class="rounded-full border border-line bg-card px-3 py-1.5 text-dim">
              共 {{ total }} 个资源
            </span>
            <span class="rounded-full border border-accent-line bg-accent-soft px-3 py-1.5 text-accent">
              持续更新
            </span>
          </div>
        </div>
      </div>
    </header>

    <!-- ═══════════════ 资源清单 ═══════════════ -->
    <section class="border-t border-line bg-bg-soft/50 px-5 py-16 md:px-8 md:py-20">
      <div class="mx-auto max-w-4xl space-y-14">
        <div v-for="g in aiResources" :key="g.group">
          <h2 class="text-xl font-bold tracking-tight">{{ g.group }}</h2>

          <ul class="mt-6 grid gap-4 md:grid-cols-2">
            <li v-for="item in g.items" :key="item.url">
              <a
                :href="item.url"
                target="_blank"
                rel="noopener noreferrer"
                class="card card-hover group flex h-full flex-col p-5"
              >
                <div class="flex items-start justify-between gap-3">
                  <h3 class="font-bold leading-snug tracking-tight transition-colors group-hover:text-accent">
                    {{ item.title }}
                  </h3>
                  <span class="shrink-0 text-sm text-faint">↗</span>
                </div>
                <p class="mt-1 text-xs font-medium text-accent">{{ item.source }}</p>
                <p class="mt-3 flex-1 text-sm leading-relaxed text-dim">{{ item.desc }}</p>
                <span class="mt-4 truncate text-xs text-faint">
                  {{ item.url.replace(/^https?:\/\//, '') }}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </main>
</template>
