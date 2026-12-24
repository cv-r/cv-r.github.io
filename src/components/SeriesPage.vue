<script setup lang="ts">
import { computed } from 'vue'
import type { Chapter } from '../data/content'

/**
 * 三个系列页共用的版式。
 * 章节数据留在各自的视图里，这里只负责渲染，避免三份模板各改各的。
 */
const props = defineProps<{
  code: string
  title: string
  subtitle: string
  intro: string
  chapters: Chapter[]
}>()

const stats = computed(() => {
  const list = props.chapters
  return {
    total: list.length,
    done: list.filter((c) => c.status === 'done').length,
    writing: list.filter((c) => c.status === 'writing').length,
    soon: list.filter((c) => c.status === 'soon').length,
  }
})

const statusText: Record<Chapter['status'], string> = {
  done: '已完成',
  writing: '撰写中',
  soon: '计划中',
}

const statusClass: Record<Chapter['status'], string> = {
  done: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  writing: 'border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400',
  soon: 'border-line bg-bg-soft text-faint',
}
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
          <p class="eyebrow">系列 / SERIES</p>
          <p class="gradient-text mt-2 text-5xl font-black tracking-tight">{{ code }}</p>
          <h1 class="mt-3 text-2xl font-black tracking-tight md:text-3xl">{{ title }}</h1>
          <p class="mt-3 text-dim">{{ subtitle }}</p>
          <p class="mx-auto mt-5 max-w-2xl leading-relaxed text-dim">{{ intro }}</p>

          <div class="mt-7 flex flex-wrap justify-center gap-2 text-xs">
            <span class="rounded-full border border-line bg-card px-3 py-1.5 text-dim">
              共 {{ stats.total }} 章
            </span>
            <span
              class="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-emerald-600 dark:text-emerald-400"
            >
              已完成 {{ stats.done }}
            </span>
            <span
              class="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-amber-600 dark:text-amber-400"
            >
              撰写中 {{ stats.writing }}
            </span>
            <span class="rounded-full border border-line bg-bg-soft px-3 py-1.5 text-faint">
              计划中 {{ stats.soon }}
            </span>
          </div>
        </div>
      </div>
    </header>

    <!-- ═══════════════ 章节目录 ═══════════════ -->
    <section class="border-t border-line bg-bg-soft/50 px-5 py-16 md:px-8 md:py-20">
      <div class="mx-auto max-w-4xl">
        <h2 class="text-xl font-bold tracking-tight">章节目录</h2>

        <ul class="mt-8 space-y-3">
          <li v-for="ch in chapters" :key="ch.num">
            <div
              class="card flex items-start gap-4 p-5 transition-colors hover:border-accent-line"
              :class="ch.status === 'soon' ? 'opacity-70' : ''"
            >
              <span
                class="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-bold"
                :class="
                  ch.status === 'done'
                    ? 'bg-accent text-white'
                    : ch.status === 'writing'
                      ? 'accent-soft text-accent'
                      : 'border border-line bg-bg-soft text-faint'
                "
              >
                {{ String(ch.num).padStart(2, '0') }}
              </span>

              <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-2.5">
                  <h3
                    class="font-bold tracking-tight"
                    :class="ch.status === 'soon' ? 'text-dim' : 'text-ink'"
                  >
                    {{ ch.title }}
                  </h3>
                  <span
                    class="shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium"
                    :class="statusClass[ch.status]"
                  >
                    {{ statusText[ch.status] }}
                  </span>
                </div>
                <p
                  class="mt-1.5 text-sm leading-relaxed"
                  :class="ch.status === 'soon' ? 'text-faint' : 'text-dim'"
                >
                  {{ ch.desc }}
                </p>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  </main>
</template>
