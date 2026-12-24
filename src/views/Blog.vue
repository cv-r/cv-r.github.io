<script setup lang="ts">
import { ref, computed } from 'vue'
import { posts, seriesList } from '../data/content'

/**
 * 博客页：只放「系列教程」和「随笔」。
 * 作品详情已拆到独立页面 /works（Works.vue），不再和写作揉在一起。
 */
const articleTags = [...new Set(posts.map((p) => p.tag))]
const activeTag = ref('全部')
const filteredPosts = computed(() =>
  activeTag.value === '全部' ? posts : posts.filter((p) => p.tag === activeTag.value),
)
</script>

<template>
  <main>
    <!-- ═══════════════ 页头 ═══════════════ -->
    <header class="relative overflow-hidden px-5 py-20 md:px-8 md:py-28">
      <div
        class="glow-orb animate-pulse-glow left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
        style="width: 480px; height: 480px; opacity: 0.16"
      />

      <div class="relative mx-auto max-w-3xl text-center">
        <p class="eyebrow">写作 / WRITING</p>
        <h1 class="mt-3 text-4xl font-black tracking-tight md:text-5xl">
          我写的<span class="gradient-text">东西</span>
        </h1>
        <p class="mx-auto mt-5 max-w-xl leading-relaxed text-dim">
          自己读过的东西，以及一些当时没想清楚的地方。作品在独立页面
          <router-link to="/works" class="font-medium text-accent hover:underline">/works</router-link>。
        </p>
      </div>
    </header>

    <!-- ═══════════════ 系列 ═══════════════ -->
    <section class="border-t border-line bg-bg-soft/50 px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-6xl">
        <p class="eyebrow text-center">系列 / SERIES</p>
        <h2 class="mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">系列教程</h2>

        <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <!-- 有 href 的卡片直接跳外链（Vue / React 源码 → GitHub），其余走站内路由 -->
          <component
            :is="s.href ? 'a' : 'router-link'"
            v-for="s in seriesList"
            :key="s.title"
            :href="s.href"
            :target="s.href ? '_blank' : undefined"
            :rel="s.href ? 'noopener noreferrer' : undefined"
            :to="s.href ? undefined : s.route"
            class="card card-hover group flex flex-col overflow-hidden"
          >
            <div class="h-1 bg-gradient-to-r from-accent to-accent-2" />
            <div class="flex flex-1 flex-col p-6">
              <div class="flex items-start justify-between gap-2">
                <span class="gradient-text text-3xl font-black tracking-tight">{{ s.code }}</span>
                <span
                  v-if="s.href"
                  class="mt-1 text-sm text-faint transition-colors group-hover:text-accent"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </div>
              <h3 class="mt-3 text-lg font-bold tracking-tight transition-colors group-hover:text-accent">
                {{ s.title }}
              </h3>
              <p class="mt-2 flex-1 text-sm leading-relaxed text-dim">{{ s.desc }}</p>

              <div v-if="s.chapterCount" class="mt-5">
                <div class="flex items-center justify-between text-xs text-faint">
                  <span>进度</span>
                  <span>{{ s.doneCount }} / {{ s.chapterCount }}</span>
                </div>
                <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-bg-soft">
                  <div
                    class="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                    :style="{
                      width: `${((s.doneCount ?? 0) / (s.chapterCount ?? 1)) * 100}%`,
                    }"
                  />
                </div>
              </div>

              <span
                v-else
                class="mt-5 w-fit rounded-full border border-line bg-bg-soft px-2.5 py-1 text-xs text-faint"
              >
                {{ s.badge }}
              </span>
            </div>
          </component>
        </div>
      </div>
    </section>

    <!-- ═══════════════ 随笔 ═══════════════ -->
    <section class="border-t border-line px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-6xl">
        <p class="eyebrow text-center">随笔 / NOTES</p>
        <h2 class="mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">随笔记</h2>

        <div class="mt-8 flex flex-wrap justify-center gap-2">
          <button
            v-for="t in ['全部', ...articleTags]"
            :key="t"
            type="button"
            class="cursor-pointer rounded-full border px-4 py-1.5 text-sm transition-colors"
            :class="
              activeTag === t
                ? 'accent-soft font-medium text-accent'
                : 'border-line bg-card text-dim hover:text-ink'
            "
            @click="activeTag = t"
          >
            {{ t }}
          </button>
        </div>

        <div class="mt-10 grid gap-4 md:grid-cols-2">
          <article v-for="post in filteredPosts" :key="post.title" class="card card-hover p-6">
            <div class="flex items-start justify-between gap-4">
              <h3 class="font-bold leading-snug tracking-tight">{{ post.title }}</h3>
              <span
                class="shrink-0 rounded-full border border-accent-line bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent"
              >
                {{ post.tag }}
              </span>
            </div>
            <p class="mt-3 text-sm leading-relaxed text-dim">{{ post.excerpt }}</p>
            <p class="mt-4 text-xs text-faint">{{ post.date }}</p>
          </article>
        </div>

        <p v-if="filteredPosts.length === 0" class="py-16 text-center text-dim">
          该分类下还没有文章
        </p>
      </div>
    </section>
  </main>
</template>
