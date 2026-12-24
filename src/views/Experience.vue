<script setup lang="ts">
import { experience } from '../data/content'
import SkillGroups from '../components/SkillGroups.vue'

/**
 * 经历详情页（二级页面）。
 * 首页 #experience 只放紧凑卡片（标题 / 方向 / 标签），
 * 完整的职责说明和技能清单收敛到这里。
 */
</script>

<template>
  <main>
    <!-- ═══════════════ 页头 ═══════════════ -->
    <header class="relative overflow-hidden px-5 py-20 md:px-8 md:py-24">
      <div
        class="glow-orb animate-pulse-glow left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
        style="width: 480px; height: 480px; opacity: 0.16"
      />

      <div class="relative mx-auto max-w-3xl text-center">
        <router-link
          to="/"
          class="inline-flex items-center gap-1.5 text-sm text-dim transition-colors hover:text-accent"
        >
          ← 返回首页
        </router-link>

        <div class="mt-8">
          <p class="eyebrow">经历 / EXPERIENCE</p>
          <h1 class="mt-3 text-4xl font-black tracking-tight md:text-5xl">
            做过的事，<span class="gradient-text">都在这里</span>
          </h1>
          <p class="mx-auto mt-5 max-w-xl leading-relaxed text-dim">
            四段经历，每段写清楚负责什么、用什么做的；下面是完整的技能清单。
          </p>
        </div>
      </div>
    </header>

    <!-- ═══════════════ 经历详情 ═══════════════ -->
    <section class="border-t border-line bg-bg-soft/50 px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-5xl">
        <p class="eyebrow text-center">经历 / EXPERIENCE</p>
        <h2 class="mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">做过的事</h2>

        <div class="mt-12 grid gap-5 md:grid-cols-2">
          <article
            v-for="p in experience"
            :key="p.title"
            class="card flex flex-col overflow-hidden"
          >
            <div class="h-1 bg-gradient-to-r from-accent to-accent-2" />
            <div class="flex flex-1 flex-col p-6">
              <span class="text-xs font-semibold tracking-widest text-faint">{{ p.index }}</span>
              <h3 class="mt-2 text-xl font-bold tracking-tight">{{ p.title }}</h3>
              <p class="mt-1 text-sm font-medium text-accent">{{ p.subtitle }}</p>
              <p class="mt-4 flex-1 text-sm leading-relaxed text-dim">{{ p.desc }}</p>
              <div class="mt-5 flex flex-wrap gap-2">
                <span
                  v-for="t in p.tags"
                  :key="t"
                  class="rounded-md border border-line bg-bg-soft px-2 py-0.5 text-xs text-dim"
                >
                  {{ t }}
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ═══════════════ 技能清单 ═══════════════ -->
    <section id="skills" class="px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-5xl">
        <p class="eyebrow text-center">技能 / STACK</p>
        <h2 class="mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">
          技能工具箱
        </h2>

        <SkillGroups class="mt-12" />
      </div>
    </section>

    <!-- ═══════════════ 出口 ═══════════════ -->
    <section class="border-t border-line bg-bg-soft/50 px-5 py-16 md:px-8">
      <div class="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-3">
        <router-link
          to="/works"
          class="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_var(--accent)] transition hover:brightness-110"
        >
          看看我做的产品 →
        </router-link>
        <router-link
          to="/blog"
          class="rounded-full border border-line bg-card px-6 py-3 text-sm font-semibold transition hover:border-accent-line hover:text-accent"
        >
          读我的分享
        </router-link>
      </div>
    </section>
  </main>
</template>
