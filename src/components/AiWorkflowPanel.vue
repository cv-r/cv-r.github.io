<script setup lang="ts">
import { featured } from '../data/content'

/**
 * 「这个项目是怎么用 AI 做出来的」。
 * 数据在 content.ts 的 featured.ai —— 首页作品区和博客作品详情共用这一份。
 */
const ai = featured.ai
</script>

<template>
  <div class="card overflow-hidden">
    <div class="h-1 bg-gradient-to-r from-accent to-accent-2" />

    <div class="p-7 md:p-9">
      <p class="eyebrow">AI 工作流 / HOW IT WAS BUILT</p>
      <h3 class="mt-3 text-xl font-black leading-snug tracking-tight md:text-2xl">
        {{ ai.headline }}
      </h3>

      <!-- 三层：Skills / MCP / Harness -->
      <div class="mt-7 grid gap-4 sm:grid-cols-3">
        <div
          v-for="level in ai.levels"
          :key="level.kind"
          class="rounded-2xl border border-line bg-bg-soft p-5"
        >
          <p class="text-xs font-semibold tracking-widest text-faint">{{ level.kind }}</p>
          <p class="gradient-text mt-2 text-2xl font-black tracking-tight">{{ level.value }}</p>
          <p class="mt-2 text-sm leading-relaxed text-dim">{{ level.note }}</p>
        </div>
      </div>

      <!-- 从改代码到上线的闭环 -->
      <div class="mt-8">
        <p class="text-xs font-semibold tracking-widest text-faint">
          闭环 / 从改代码到线上
        </p>
        <ol class="mt-4 grid gap-3 md:grid-cols-5">
          <li
            v-for="(stage, i) in ai.flow"
            :key="stage.step"
            class="relative rounded-2xl border border-line bg-bg-soft p-4"
          >
            <span
              class="grid h-6 w-6 place-items-center rounded-lg bg-accent text-[11px] font-bold text-white"
            >
              {{ i + 1 }}
            </span>
            <p class="mt-3 text-sm font-bold tracking-tight">{{ stage.step }}</p>
            <p class="mt-1.5 text-xs leading-relaxed text-dim">{{ stage.note }}</p>

            <!-- 桌面端步骤之间的箭头 -->
            <span
              v-if="i < ai.flow.length - 1"
              class="absolute -right-2 top-1/2 hidden -translate-y-1/2 text-line-strong md:block"
              aria-hidden="true"
            >
              ›
            </span>
          </li>
        </ol>
      </div>

      <!-- 具体做法 -->
      <p class="mt-8 text-xs font-semibold tracking-widest text-faint">具体做法 / PRACTICES</p>
      <ul class="mt-4 grid gap-4 md:grid-cols-2">
        <li
          v-for="practice in ai.practices"
          :key="practice.label"
          class="rounded-2xl border border-line p-5"
        >
          <p class="flex gap-2 font-bold tracking-tight">
            <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
            <span>{{ practice.label }}</span>
          </p>
          <p class="mt-2 text-sm leading-relaxed text-dim">{{ practice.detail }}</p>
        </li>
      </ul>

      <p class="accent-soft mt-6 rounded-2xl px-5 py-4 text-sm font-semibold text-accent">
        {{ ai.outcome }}
      </p>
    </div>
  </div>
</template>
