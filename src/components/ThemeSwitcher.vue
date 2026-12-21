<script setup lang="ts">
import { useTheme } from '../composables/useTheme'

/**
 * 主题切换器：左半边是明暗三态，右半边是 5 个强调色。
 * compact = 只留明暗三态（小屏幕上嵌在顶栏里用）。
 */
withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })

const { accents, modes, accent, modePref, setAccent, setMode } = useTheme()
</script>

<template>
  <div class="inline-flex items-center gap-1 rounded-full border border-line bg-card p-1">
    <!-- 明暗 -->
    <div class="flex items-center gap-0.5">
      <button
        v-for="m in modes"
        :key="m.id"
        type="button"
        class="grid h-7 w-7 cursor-pointer place-items-center rounded-full transition-colors"
        :class="modePref === m.id ? 'bg-accent text-white' : 'text-dim hover:text-ink'"
        :title="m.label"
        :aria-label="m.label"
        :aria-pressed="modePref === m.id"
        @click="setMode(m.id)"
      >
        <svg
          v-if="m.id === 'light'"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path
            d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
          />
        </svg>

        <svg
          v-else-if="m.id === 'dark'"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        </svg>

        <svg
          v-else
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none" />
        </svg>
      </button>
    </div>

    <!-- 强调色 -->
    <template v-if="!compact">
      <span class="mx-1 h-4 w-px bg-line-strong" />
      <div class="flex items-center gap-1.5 pr-1">
        <button
          v-for="a in accents"
          :key="a.id"
          type="button"
          class="h-4 w-4 cursor-pointer rounded-full transition-all"
          :class="accent === a.id ? 'ring-2 ring-accent ring-offset-2 ring-offset-bg' : ''"
          :style="{ background: a.color }"
          :title="a.label"
          :aria-label="`主题色 ${a.label}`"
          :aria-pressed="accent === a.id"
          @click="setAccent(a.id)"
        />
      </div>
    </template>
  </div>
</template>
