<script setup lang="ts">
import { skills } from '../data/content'

/**
 * 技能分组清单：首页「技能」区块和 /experience 详情页共用。
 * 首页的 .skill-pill 会由 useHomeMotion 做逐批弹出的入场（只在首页触发）。
 */
</script>

<template>
  <div class="space-y-8">
    <div v-for="g in skills" :key="g.group">
      <p class="text-xs font-semibold tracking-widest text-faint">{{ g.group }}</p>
      <div class="mt-3 flex flex-wrap gap-2">
        <span
          v-for="item in g.items"
          :key="item"
          class="skill-pill cursor-default rounded-full border border-line bg-card px-3.5 py-1.5 text-sm transition-colors hover:border-accent-line hover:text-accent"
        >
          {{ item }}
        </span>
      </div>
    </div>
  </div>
</template>
