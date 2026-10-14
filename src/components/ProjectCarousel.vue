<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 作品截图轮播——按手机竖屏截图的形状来做。
 *
 * 中间一张完整展示，左右各露出相邻截图的一部分（半露），切换方式有四种：
 * 点左右箭头 / 点圆点 / 点相邻那张 / 手机端左右拖拽。
 *
 * 加图：图片放进 src/assets/works/，在 content.ts 里 import 进来填给
 * featured.images。数组留空时显示手机形状的占位框。
 */
const props = withDefaults(
  defineProps<{
    images?: string[]
    alt?: string
  }>(),
  { images: () => [], alt: '' },
)

const index = ref(0)
const count = computed(() => props.images.length)
const hasImages = computed(() => count.value > 0)
const atStart = computed(() => index.value === 0)
const atEnd = computed(() => index.value === count.value - 1)

/**
 * 相邻截图的位移（相对自身宽度的百分比）和缩放。
 * 想调「两侧露出多少」就动这两个数：STEP 越大露得越少，SCALE 越接近 1 露得越多。
 */
const PEEK_STEP = 70
const PEEK_SCALE = 0.82

function go(delta: number) {
  const next = index.value + delta
  if (next < 0 || next >= count.value) return
  index.value = next
}

function goTo(i: number) {
  index.value = i
}

/** 外层负责水平排布（-50% 是把自身居中到 left-1/2 上） */
function slideStyle(i: number) {
  const offset = i - index.value
  return {
    transform: `translateX(${offset * PEEK_STEP - 50}%)`,
    zIndex: String(20 - Math.abs(offset)),
  }
}

/** 内层负责当前这张放大、其余缩小变暗 */
function phoneStyle(i: number) {
  const active = i === index.value
  return {
    transform: `scale(${active ? 1 : PEEK_SCALE})`,
    opacity: active ? '1' : '0.4',
  }
}

/* 手机端左右滑动。只读 touchstart/touchend、不拦截 touchmove，所以页面上下滚动不受影响 */
let startX = 0
function onTouchStart(e: TouchEvent) {
  startX = e.changedTouches[0].clientX
}
function onTouchEnd(e: TouchEvent) {
  const dx = e.changedTouches[0].clientX - startX
  if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
}
</script>

<template>
  <div
    class="relative h-full min-h-[420px] w-full touch-pan-y overflow-hidden bg-bg-soft select-none md:min-h-[560px]"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <!-- 有图：中间一张 + 两侧半露 -->
    <template v-if="hasImages">
      <div
        v-for="(src, i) in images"
        :key="src"
        class="absolute top-[10%] bottom-[10%] left-1/2 flex transition-transform duration-500 ease-out motion-reduce:transition-none"
        :class="i !== index && 'cursor-pointer'"
        :style="slideStyle(i)"
        @click.stop="i !== index && goTo(i)"
      >
        <div
          class="flex h-full transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none"
          :style="phoneStyle(i)"
        >
          <!-- 手机边框：极细一圈 + 内圆角，让竖屏截图看起来是「一台手机」而不是一张浮图 -->
          <div
            class="flex h-full rounded-[1.7rem] border border-line bg-card p-[3px] shadow-[0_26px_60px_-34px_rgba(0,0,0,0.6)]"
          >
            <img
              :src="src"
              :alt="alt ? `${alt} 截图 ${i + 1}` : `截图 ${i + 1}`"
              :aria-hidden="i !== index"
              class="h-full w-auto max-w-none rounded-[1.45rem] object-contain"
              loading="lazy"
              draggable="false"
            />
          </div>
        </div>
      </div>

      <template v-if="count > 1">
        <button
          type="button"
          aria-label="上一张"
          :disabled="atStart"
          class="absolute left-3 top-1/2 z-30 hidden h-9 w-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-line bg-card/80 text-ink backdrop-blur transition hover:border-accent-line hover:text-accent disabled:pointer-events-none disabled:opacity-25 md:grid"
          @click.stop.prevent="go(-1)"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <button
          type="button"
          aria-label="下一张"
          :disabled="atEnd"
          class="absolute right-3 top-1/2 z-30 hidden h-9 w-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-line bg-card/80 text-ink backdrop-blur transition hover:border-accent-line hover:text-accent disabled:pointer-events-none disabled:opacity-25 md:grid"
          @click.stop.prevent="go(1)"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>

        <div class="absolute inset-x-0 bottom-4 z-30 flex justify-center gap-1.5">
          <button
            v-for="(src, i) in images"
            :key="`dot-${src}`"
            type="button"
            :aria-label="`第 ${i + 1} 张`"
            :aria-current="i === index"
            class="h-1.5 cursor-pointer rounded-full transition-all"
            :class="i === index ? 'w-5 bg-accent' : 'w-1.5 bg-line-strong hover:bg-faint'"
            @click.stop.prevent="goTo(i)"
          />
        </div>
      </template>
    </template>

    <!-- 没图：手机形状的占位 -->
    <template v-else>
      <div
        class="glow-orb animate-pulse-glow left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style="width: 240px; height: 240px; opacity: 0.2"
      />
      <div
        class="absolute top-[12%] bottom-[12%] left-1/2 flex -translate-x-1/2 items-center justify-center rounded-[1.7rem] border-2 border-dashed border-line px-8"
      >
        <span class="text-xs tracking-widest whitespace-nowrap text-faint">截图位 / SCREENSHOT</span>
      </div>
    </template>
  </div>
</template>
