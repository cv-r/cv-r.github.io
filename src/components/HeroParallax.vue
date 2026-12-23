<script setup lang="ts">
import { ref, watch } from 'vue'
import {
  useDeviceOrientation,
  useElementVisibility,
  useMouseInElement,
  usePreferredReducedMotion,
  useRafFn,
} from '@vueuse/core'

/**
 * 首页 hero 的景深背景 —— 用 VueUse 的 useMouseInElement + useDeviceOrientation 驱动。
 *
 * 怎么动：
 * - 鼠标在 hero 内时，按指针相对 hero 中心的位置算出 [-1, 1] 的输入；
 * - 触屏没有鼠标时退到陀螺仪（gamma 左右倾斜、beta 前后倾斜）；
 * - 每帧用 lerp（FRICTION）逼近目标值，把结果写到 scene 的 --parallax-x/y，
 *   各层通过 .parallax-layer 乘上自己的 --depth（见 style.css），
 *   所以每帧只写 scene 上的两个 CSS 变量，不逐个碰层元素。
 *
 * 节制：
 * - 指针离开 hero → 输入归零，层平滑回中；
 * - prefers-reduced-motion 时完全不跑 rAF；
 * - hero 滚出视口时暂停 rAF（useElementVisibility）；
 * - SSR 预渲染阶段不触碰 window，输出静态图层。
 */
const sceneRef = ref<HTMLElement | null>(null)

/** 最大位移 = hero 尺寸的 4%（和之前 parallax-js 的 scalar 4 手感一致） */
const SCALAR = 4
/** 每帧向目标逼近的比例，越大越跟手 */
const FRICTION = 0.08
const EPSILON = 0.0004

const reduced = usePreferredReducedMotion()
const visible = useElementVisibility(sceneRef)

const { elementX, elementY, elementWidth, elementHeight, isOutside, sourceType } =
  useMouseInElement(sceneRef, { touch: false })

const { beta, gamma } = useDeviceOrientation()

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v))
}

/** 当前目标输入，范围 [-1, 1]；没有有效输入时归零（层回中） */
function readInput(): [number, number] {
  const w = elementWidth.value
  const h = elementHeight.value

  // 鼠标优先：sourceType 为 null 说明还没动过鼠标，不能把初始的 (0, 0) 当成左上角
  if (sourceType.value === 'mouse' && !isOutside.value && w > 0 && h > 0) {
    return [
      clamp((elementX.value - w / 2) / (w / 2), -1, 1),
      clamp((elementY.value - h / 2) / (h / 2), -1, 1),
    ]
  }

  // 设备方向：竖持手机时 beta 大约 45°，gamma 是左右倾斜
  if (beta.value != null && gamma.value != null) {
    return [clamp(gamma.value / 30, -1, 1), clamp((beta.value - 45) / 30, -1, 1)]
  }

  return [0, 0]
}

let currentX = 0
let currentY = 0
let appliedX = NaN
let appliedY = NaN

function step() {
  const scene = sceneRef.value
  if (!scene) return

  const [targetX, targetY] = readInput()
  currentX += (targetX - currentX) * FRICTION
  currentY += (targetY - currentY) * FRICTION
  if (Math.abs(targetX - currentX) < EPSILON) currentX = targetX
  if (Math.abs(targetY - currentY) < EPSILON) currentY = targetY

  // 取负号：指针向右，层向左移（景深视差），与 parallax-js 的默认 invert 一致
  const x = -(currentX * elementWidth.value * (SCALAR / 100))
  const y = -(currentY * elementHeight.value * (SCALAR / 100))

  // 位移没有可见变化时不碰 DOM
  if (Math.abs(x - appliedX) < 0.05 && Math.abs(y - appliedY) < 0.05) return
  appliedX = x
  appliedY = y
  scene.style.setProperty('--parallax-x', `${x.toFixed(2)}px`)
  scene.style.setProperty('--parallax-y', `${y.toFixed(2)}px`)
}

const { pause, resume } = useRafFn(step, { immediate: false })

watch(
  [visible, reduced],
  ([isVisible, motion]) => {
    if (isVisible && motion !== 'reduce') {
      resume()
    } else {
      pause()
    }
  },
  { immediate: true },
)
</script>

<template>
  <div
    ref="sceneRef"
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 z-0 overflow-hidden"
  >
    <!-- 最远层：点阵底纹，中心清晰、四周渐隐 -->
    <div class="parallax-layer absolute inset-0" :style="{ '--depth': 0.06 }">
      <div
        class="absolute inset-0 opacity-60 [background-image:radial-gradient(circle,var(--line-strong)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_55%_50%_at_50%_42%,black,transparent_78%)] [-webkit-mask-image:radial-gradient(ellipse_55%_50%_at_50%_42%,black,transparent_78%)]"
      />
    </div>

    <!-- 主光斑：顶部中央 -->
    <div class="parallax-layer absolute inset-0" :style="{ '--depth': 0.14 }">
      <div
        class="glow-orb animate-pulse-glow left-1/2 top-0 -translate-x-1/2 -translate-y-1/3"
        style="width: 560px; height: 560px; opacity: 0.18"
      />
    </div>

    <!-- 次光斑：左侧 -->
    <div class="parallax-layer absolute inset-0" :style="{ '--depth': 0.26 }">
      <div
        class="glow-orb animate-float -left-32 top-24 hidden md:block"
        style="width: 340px; height: 340px; opacity: 0.14; background: var(--accent-2)"
      />
    </div>

    <!-- 轨道圆环：右侧 -->
    <div class="parallax-layer absolute inset-0" :style="{ '--depth': 0.36 }">
      <div class="absolute right-[6%] top-1/2 hidden -translate-y-1/2 lg:block">
        <div class="relative h-[300px] w-[300px]">
          <div class="absolute inset-0 rounded-full border border-accent-line opacity-70" />
          <div class="absolute inset-10 rounded-full border border-line-strong opacity-50" />
          <span
            class="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_18px_4px_var(--accent)]"
          />
          <span class="absolute bottom-12 left-3 h-1.5 w-1.5 rounded-full bg-accent-2 opacity-80" />
          <span class="absolute right-8 top-16 h-1 w-1 rounded-full bg-accent opacity-70" />
        </div>
      </div>
    </div>

    <!-- 中景：左侧小圆环 + 远端技术标签 -->
    <div class="parallax-layer absolute inset-0" :style="{ '--depth': 0.5 }">
      <div class="absolute left-[5%] top-[58%] hidden xl:block">
        <div class="relative h-[140px] w-[140px]">
          <div class="absolute inset-0 rounded-full border border-line-strong opacity-50" />
          <span class="absolute right-2 top-1/2 h-2 w-2 rounded-full bg-accent opacity-80" />
        </div>
      </div>

      <div class="absolute left-[8%] top-[26%] hidden animate-float lg:block">
        <span class="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-dim">
          <span class="h-1.5 w-1.5 rounded-full bg-accent" />
          Vue 3
        </span>
      </div>
      <div class="absolute right-[8%] top-[24%] hidden animate-float lg:block" style="animation-delay: -2.6s">
        <span class="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-dim">
          <span class="h-1.5 w-1.5 rounded-full bg-accent-2" />
          Spring Boot
        </span>
      </div>
    </div>

    <!-- 近景：更靠前的技术标签，位移幅度最大 -->
    <div class="parallax-layer absolute inset-0" :style="{ '--depth': 0.68 }">
      <div class="absolute left-[13%] top-[64%] hidden animate-float lg:block" style="animation-delay: -4.2s">
        <span class="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-dim">
          <span class="h-1.5 w-1.5 rounded-full bg-accent" />
          Claude Code
        </span>
      </div>
      <div class="absolute right-[8%] top-[86%] hidden animate-float lg:block" style="animation-delay: -1.4s">
        <span class="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-dim">
          <span class="h-1.5 w-1.5 rounded-full bg-accent-2" />
          Taro
        </span>
      </div>
    </div>
  </div>
</template>
