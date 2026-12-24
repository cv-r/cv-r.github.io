<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useDocumentVisibility, useMouse, usePreferredReducedMotion } from '@vueuse/core'
import { useTheme } from '../composables/useTheme'

/**
 * 全站固定背景（挂在 App.vue，z-0，内容在其上）：
 * - 深色模式：夜空 + Canvas 星空（三层景深，随鼠标视差移动、闪烁、偶尔流星），
 *   左上角月亮按当前日期的月相显示圆缺；触屏 / 没动过鼠标时改为轻微自动漂移；
 * - 浅色模式：太阳（颜色随时间从清晨到夕阳变化）+ 光晕 + 飘云 + 底部随风摆动的草地，
 *   太阳/云/山也会随鼠标轻微位移；
 * - prefers-reduced-motion：不跑 rAF、草地/云/光晕不摆动，星空只画一帧静态；
 * - 页面不可见（切标签页）时暂停 rAF；卸载时还原监听。
 *
 * 注意：各页面的 <section> 背景已改为半透明（bg-bg-soft/50），背景才透得出来；
 * 卡片（bg-card）和弹层保持不透明，保证文字可读。
 */
const { resolvedMode } = useTheme()
const isDark = computed(() => resolvedMode.value === 'dark')

const reducedMotion = usePreferredReducedMotion()
const isReduced = computed(() => reducedMotion.value === 'reduce')

const visibility = useDocumentVisibility()
const { x: mouseX, y: mouseY, sourceType } = useMouse({ touch: false })

const rootRef = ref<HTMLElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)

/* ============================================================
   时间驱动的两个自然元素
   - 月亮：按当天月相画圆缺（以 2000-01-06 的新月为基准，用朔望月 29.5306 天推算）
   - 太阳：颜色按本地时间在「清晨 → 正午 → 傍晚 → 夕阳」之间插值
   每分钟刷新一次；SSR 预渲染阶段用构建时刻，客户端挂载后按本地时间重算
   ============================================================ */
const now = ref(Date.now())
let clockTimer: number | undefined

const SYNODIC_MONTH = 29.530588853
const KNOWN_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14)

const moon = computed(() => {
  const days = (now.value - KNOWN_NEW_MOON) / 86400000
  const phase = (((days % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH) / SYNODIC_MONTH
  const waxing = phase <= 0.5
  // 把月相折到 0（新月）→ 0.5（满月）的「亮面在右」形态；亏月整体镜像
  const q = waxing ? phase : 1 - phase
  const R = 34
  const cos = Math.cos(2 * Math.PI * q)
  const rx = Math.abs(cos) * R
  // 月牙（rx 大且与亮面同侧）→ 弦月（rx=0 直线）→ 凸月（rx 转向暗面，sweep 翻转）
  const sweep = cos < 0 ? 1 : 0
  const d = `M 0 ${-R} A ${R} ${R} 0 0 1 0 ${R} A ${rx.toFixed(2)} ${R} 0 0 ${sweep} 0 ${-R} Z`
  return { d, flip: !waxing }
})

interface SunStop {
  hour: number
  /** 太阳从亮到暗的四个渐变色 */
  core: [string, string, string, string]
  /** 光晕 rgb，写成 "r g b" 方便拼 rgb(var(--sun-halo) / a) */
  halo: string
}

const SUN_STOPS: SunStop[] = [
  { hour: 0, core: ['#fff1f2', '#fecdd3', '#fb7185', '#e11d48'], halo: '251 113 133' }, // 凌晨
  { hour: 5.5, core: ['#fff7ed', '#fed7aa', '#fb923c', '#f97316'], halo: '251 146 60' }, // 破晓
  { hour: 8, core: ['#fffdf2', '#fef3c7', '#fcd34d', '#f59e0b'], halo: '253 224 110' }, // 清晨
  { hour: 12, core: ['#ffffff', '#fefce8', '#fef08a', '#fde047'], halo: '254 240 138' }, // 正午
  { hour: 16, core: ['#fffdf2', '#fef3c7', '#fcd34d', '#f59e0b'], halo: '252 211 77' }, // 午后
  { hour: 18.5, core: ['#fff7ed', '#fecaca', '#fb923c', '#ea580c'], halo: '251 146 60' }, // 傍晚
  { hour: 20, core: ['#fff1f2', '#fecdd3', '#fb7185', '#e11d48'], halo: '251 113 133' }, // 夕阳
  { hour: 24, core: ['#fff1f2', '#fecdd3', '#fb7185', '#e11d48'], halo: '251 113 133' },
]

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ]
}

function mixRgb(a: number[], b: number[], t: number): [number, number, number] {
  return [
    Math.round(a[0]! + (b[0]! - a[0]!) * t),
    Math.round(a[1]! + (b[1]! - a[1]!) * t),
    Math.round(a[2]! + (b[2]! - a[2]!) * t),
  ]
}

function rgbToHex(c: [number, number, number]) {
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`
}

const sunPalette = computed(() => {
  const d = new Date(now.value)
  const hour = d.getHours() + d.getMinutes() / 60
  let i = 0
  while (i < SUN_STOPS.length - 2 && hour >= SUN_STOPS[i + 1]!.hour) i++
  const a = SUN_STOPS[i]!
  const b = SUN_STOPS[i + 1]!
  const t = Math.min(1, Math.max(0, (hour - a.hour) / (b.hour - a.hour || 1)))

  const core = a.core.map((c, k) =>
    rgbToHex(mixRgb(hexToRgb(c), hexToRgb(b.core[k]!), t)),
  ) as [string, string, string, string]
  const ha = a.halo.split(' ').map(Number)
  const hb = b.halo.split(' ').map(Number)
  const halo = [0, 1, 2]
    .map((k) => Math.round(ha[k]! + (hb[k]! - ha[k]!) * t))
    .join(' ')

  return { core, halo }
})

const sunCoreStyle = computed(() => {
  const { core, halo } = sunPalette.value
  return {
    background: `radial-gradient(circle at 38% 36%, ${core[0]} 0%, ${core[1]} 38%, ${core[2]} 74%, ${core[3]} 100%)`,
    boxShadow: `0 0 46px 12px rgb(${halo} / 0.62), 0 0 130px 44px rgb(${halo} / 0.26)`,
  }
})

/* ============================================================
   浅色：草叶（确定性伪随机，避免每次刷新都不一样）
   ============================================================ */
interface Blade {
  left: number
  height: number
  width: number
  duration: number
  delay: number
  opacity: number
  color: string
}

function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeBlades(seed: number, count: number, opts: {
  colors: string[]
  minH: number
  maxH: number
  minW: number
  maxW: number
  opacity: [number, number]
}): Blade[] {
  const rand = mulberry32(seed)
  return Array.from({ length: count }, () => ({
    left: rand() * 100,
    height: opts.minH + rand() * (opts.maxH - opts.minH),
    width: opts.minW + rand() * (opts.maxW - opts.minW),
    duration: 2.8 + rand() * 2.6,
    delay: -(rand() * 4.5),
    opacity: opts.opacity[0] + rand() * (opts.opacity[1] - opts.opacity[0]),
    color: opts.colors[Math.floor(rand() * opts.colors.length)] ?? opts.colors[0]!,
  }))
}

const backBlades = makeBlades(7, 46, {
  colors: ['#86c9a3', '#7bbf9b', '#9ad7b1', '#6fb68f'],
  minH: 34,
  maxH: 96,
  minW: 3,
  maxW: 5.5,
  opacity: [0.45, 0.75],
})

const frontBlades = makeBlades(23, 34, {
  colors: ['#2f9e6e', '#268a5e', '#3cb37f', '#1f7a53'],
  minH: 48,
  maxH: 132,
  minW: 4,
  maxW: 7,
  opacity: [0.7, 0.95],
})

/* ============================================================
   深色：星空 Canvas
   ============================================================ */
interface Star {
  x: number
  y: number
  r: number
  z: number // 景深层级：越大越靠前、随鼠标位移越多
  phase: number
  speed: number
  base: number
  color: string
}

interface Meteor {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  tail: number
}

let ctx: CanvasRenderingContext2D | null = null
let stars: Star[] = []
let meteors: Meteor[] = []
let colors: string[] = ['#ffffff', '#dbeafe', '#fde68a']
let cw = 0
let ch = 0
let mounted = false
let pointerX = 0
let pointerY = 0

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v))
}

function readStarColors() {
  const styles = getComputedStyle(document.documentElement)
  const accent = styles.getPropertyValue('--accent').trim() || '#93c5fd'
  const accent2 = styles.getPropertyValue('--accent-2').trim() || '#c4b5fd'
  colors = ['#ffffff', '#eef3ff', '#dbeafe', accent, accent2]
}

function resizeCanvas() {
  const canvas = canvasRef.value
  if (!canvas || typeof window === 'undefined') return

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  cw = window.innerWidth
  ch = window.innerHeight
  canvas.width = Math.round(cw * dpr)
  canvas.height = Math.round(ch * dpr)
  ctx = canvas.getContext('2d')
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
  if (!ctx) return

  readStarColors()

  const count = Math.round(clamp((cw * ch) / 6500, 130, 360))
  const rand = mulberry32(20261224)
  stars = Array.from({ length: count }, () => {
    const z = 0.12 + rand() * 0.88
    const colorRoll = rand()
    const color =
      colorRoll < 0.72
        ? colors[rand() < 0.5 ? 0 : 1]!
        : colorRoll < 0.88
          ? colors[3]!
          : colors[2]!
    const big = rand() < 0.08
    return {
      x: rand() * cw,
      y: rand() * ch,
      r: big ? 1.4 + rand() * 0.9 : 0.35 + rand() * rand() * 1.1,
      z,
      phase: rand() * Math.PI * 2,
      speed: 0.35 + rand() * 1.5,
      base: big ? 0.85 : 0.35 + rand() * 0.55,
      color,
    }
  })
  meteors = []
  if (isReduced.value) drawDark(performance.now(), false)
}

function drawDark(now: number, animated: boolean) {
  const c = ctx
  if (!c) return

  c.clearRect(0, 0, cw, ch)

  for (const star of stars) {
    const x = star.x + pointerX * star.z * 34
    const y = star.y + pointerY * star.z * 22
    // 超出视口的不用画（鼠标视差最多移几十像素）
    if (x < -8 || x > cw + 8 || y < -8 || y > ch + 8) continue

    const twinkle = animated
      ? 0.55 + 0.45 * Math.sin(now * 0.001 * star.speed + star.phase)
      : 0.85

    c.globalAlpha = star.base * twinkle
    c.fillStyle = star.color
    c.beginPath()
    c.arc(x, y, star.r, 0, Math.PI * 2)
    c.fill()

    if (star.r > 1.35) {
      c.globalAlpha = star.base * twinkle * 0.16
      c.beginPath()
      c.arc(x, y, star.r * 4.2, 0, Math.PI * 2)
      c.fill()
    }
  }

  if (animated) {
    // 偶尔来一颗流星
    if (meteors.length < 2 && Math.random() < 0.0035) {
      meteors.push({
        x: cw * (0.25 + Math.random() * 0.7),
        y: ch * (0.04 + Math.random() * 0.3),
        vx: -(3.4 + Math.random() * 2.6),
        vy: 1.8 + Math.random() * 1.6,
        life: 1,
        tail: 70 + Math.random() * 70,
      })
    }
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i]!
      m.x += m.vx * 1.8
      m.y += m.vy * 1.8
      m.life -= 0.012
      if (m.life <= 0 || m.x < -150 || m.y > ch + 150) {
        meteors.splice(i, 1)
        continue
      }
      const len = Math.hypot(m.vx, m.vy)
      const tx = m.x - (m.vx / len) * m.tail
      const ty = m.y - (m.vy / len) * m.tail
      const grad = c.createLinearGradient(m.x, m.y, tx, ty)
      const alpha = Math.min(1, m.life * 1.4)
      grad.addColorStop(0, `rgba(255,255,255,${alpha})`)
      grad.addColorStop(0.35, `rgba(220,232,255,${alpha * 0.55})`)
      grad.addColorStop(1, 'rgba(220,232,255,0)')
      c.globalAlpha = 1
      c.strokeStyle = grad
      c.lineWidth = 1.6
      c.lineCap = 'round'
      c.beginPath()
      c.moveTo(m.x, m.y)
      c.lineTo(tx, ty)
      c.stroke()
    }
  }

  c.globalAlpha = 1
}

/* ============================================================
   统一的 rAF 循环：深色画星空，浅色写 --shift-x/y 给 CSS 视差用
   ============================================================ */
let rafId = 0

function applyLightShift() {
  const el = rootRef.value
  if (!el) return
  el.style.setProperty('--shift-x', `${(-pointerX * 18).toFixed(2)}px`)
  el.style.setProperty('--shift-y', `${(-pointerY * 12).toFixed(2)}px`)
}

function step(now: number) {
  // 鼠标优先；触屏 / 鼠标还没动过时用缓慢的自动漂移
  const vw = window.innerWidth
  const vh = window.innerHeight
  let tx: number
  let ty: number
  if (sourceType.value === 'mouse' && vw > 0 && vh > 0) {
    tx = clamp((mouseX.value / vw - 0.5) * 2, -1, 1)
    ty = clamp((mouseY.value / vh - 0.5) * 2, -1, 1)
  } else {
    tx = Math.sin(now * 0.00006) * 0.35
    ty = Math.cos(now * 0.00005) * 0.22
  }

  pointerX += (tx - pointerX) * 0.045
  pointerY += (ty - pointerY) * 0.045

  if (isDark.value) {
    drawDark(now, true)
  } else {
    applyLightShift()
  }
}

function loop(now: number) {
  rafId = 0
  if (!mounted || isReduced.value || document.hidden) return
  step(now)
  rafId = requestAnimationFrame(loop)
}

function stopLoop() {
  if (rafId) {
    cancelAnimationFrame(rafId)
    rafId = 0
  }
}

function syncLoop() {
  stopLoop()
  if (!mounted) return
  if (isReduced.value || document.hidden) {
    // 减弱动态：深色只画一帧静态星空
    if (isDark.value) drawDark(performance.now(), false)
    return
  }
  rafId = requestAnimationFrame(loop)
}

function onResize() {
  if (isDark.value) {
    resizeCanvas()
    if (isReduced.value) drawDark(performance.now(), false)
  }
}

onMounted(() => {
  mounted = true
  now.value = Date.now()
  clockTimer = window.setInterval(() => {
    now.value = Date.now()
  }, 60_000)
  window.addEventListener('resize', onResize, { passive: true })
  if (isDark.value) resizeCanvas()
  syncLoop()
})

onBeforeUnmount(() => {
  mounted = false
  stopLoop()
  window.removeEventListener('resize', onResize)
  if (clockTimer !== undefined) window.clearInterval(clockTimer)
})

watch(isDark, async (dark) => {
  rootRef.value?.style.removeProperty('--shift-x')
  rootRef.value?.style.removeProperty('--shift-y')
  if (dark) {
    await nextTick()
    resizeCanvas()
  }
  syncLoop()
})

watch(isReduced, () => syncLoop())
watch(visibility, () => syncLoop())
</script>

<template>
  <div ref="rootRef" aria-hidden="true" class="site-backdrop pointer-events-none fixed inset-0 z-0 overflow-hidden">
    <!-- ═══════════ 深色：星空 ═══════════ -->
    <div v-if="isDark" class="absolute inset-0">
      <div class="backdrop-night absolute inset-0" />

      <!-- 月亮：左上角，按当前月相显示圆缺 -->
      <div class="backdrop-parallax absolute left-[7%] top-[15%] h-[112px] w-[112px]" style="--depth: 0.8">
        <div class="moon-halo" />
        <svg class="moon-svg" viewBox="-50 -50 100 100" aria-hidden="true">
          <defs>
            <radialGradient id="moon-lit" cx="36%" cy="32%" r="78%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="52%" stop-color="#e9eef8" />
              <stop offset="100%" stop-color="#b6c2d8" />
            </radialGradient>
          </defs>
          <circle cx="0" cy="0" r="34" fill="rgb(255 255 255 / 0.06)" />
          <path
            :d="moon.d"
            fill="url(#moon-lit)"
            :transform="moon.flip ? 'scale(-1 1)' : undefined"
          />
        </svg>
      </div>

      <canvas ref="canvasRef" class="absolute inset-0 h-full w-full" />
    </div>

    <!-- ═══════════ 浅色：太阳 + 云 + 草 ═══════════ -->
    <div v-else class="absolute inset-0" :style="{ '--sun-halo': sunPalette.halo }">
      <div class="backdrop-day absolute inset-0" />

      <!-- 太阳（颜色随时间变化，随鼠标轻微移动） -->
      <div class="backdrop-parallax absolute right-[8%] top-[14%]" style="--depth: 1">
        <div class="sun-halo" />
        <div class="sun-core" :style="sunCoreStyle" />
      </div>

      <!-- 云 -->
      <div class="backdrop-parallax absolute left-[6%] top-[16%]" style="--depth: 1.7">
        <div class="cloud cloud-a" />
      </div>
      <div class="backdrop-parallax absolute right-[28%] top-[27%]" style="--depth: 2.4">
        <div class="cloud cloud-b" />
      </div>

      <!-- 远山 -->
      <div class="backdrop-parallax absolute inset-x-0 bottom-0" style="--depth: 0.4">
        <svg
          class="h-[22vh] max-h-[240px] min-h-[120px] w-full"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,150 C160,90 300,120 460,132 C620,144 760,84 920,96 C1080,108 1240,150 1440,118 L1440,220 L0,220 Z"
            fill="#a9dcb9"
            opacity="0.55"
          />
          <path
            d="M0,176 C180,150 340,168 520,160 C720,150 860,126 1040,146 C1200,164 1320,172 1440,158 L1440,220 L0,220 Z"
            fill="#78c496"
            opacity="0.6"
          />
        </svg>
      </div>

      <!-- 草：后层 + 前层，随风摆动 -->
      <div class="backdrop-parallax absolute inset-x-0 bottom-0" style="--depth: 0.7">
        <div class="relative h-[80px] md:h-[110px]">
          <span
            v-for="(b, i) in backBlades"
            :key="`b-${i}`"
            class="grass-blade"
            :style="{
              left: `${b.left}%`,
              height: `${b.height}px`,
              width: `${b.width}px`,
              backgroundColor: b.color,
              opacity: b.opacity,
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            }"
          />
        </div>
      </div>

      <div class="backdrop-parallax absolute inset-x-0 -bottom-[2px]" style="--depth: 1.1">
        <div class="relative h-[96px] md:h-[132px]">
          <span
            v-for="(b, i) in frontBlades"
            :key="`f-${i}`"
            class="grass-blade"
            :style="{
              left: `${b.left}%`,
              height: `${b.height}px`,
              width: `${b.width}px`,
              backgroundColor: b.color,
              opacity: b.opacity,
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            }"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 深色夜空：极深渐变 + 两团随强调色走的星云 */
.backdrop-night {
  background:
    radial-gradient(1100px 620px at 78% -8%, color-mix(in oklab, var(--accent) 24%, transparent), transparent 62%),
    radial-gradient(900px 640px at 8% 92%, color-mix(in oklab, var(--accent-2) 18%, transparent), transparent 64%),
    linear-gradient(180deg, #04060e 0%, #070b1b 48%, #0b1026 100%);
}

/* 浅色白天：暖白 → 淡蓝的天空，右上角的暖光跟着太阳的时段色走 */
.backdrop-day {
  background:
    radial-gradient(620px 420px at 86% 10%, rgb(var(--sun-halo, 253 224 110) / 0.48), transparent 68%),
    linear-gradient(180deg, #fdfcf7 0%, #f3f8fd 46%, #e3f0fb 78%, #d5eafb 100%);
}

/* 鼠标视差：--shift-x/y 由 JS 写在根节点上，各层乘自己的 --depth */
.backdrop-parallax {
  transform: translate3d(
    calc(var(--shift-x, 0px) * var(--depth, 1)),
    calc(var(--shift-y, 0px) * var(--depth, 1)),
    0
  );
  will-change: transform;
}

/* ---------- 太阳 ---------- */
.sun-core,
.sun-halo {
  position: absolute;
  border-radius: 9999px;
}
.sun-halo {
  left: 50%;
  top: 50%;
  width: 460px;
  height: 460px;
  margin: -230px 0 0 -230px;
  background: radial-gradient(
    circle,
    rgb(var(--sun-halo, 253 224 110) / 0.55) 0%,
    rgb(var(--sun-halo, 253 224 110) / 0.28) 34%,
    rgb(var(--sun-halo, 253 224 110) / 0.1) 56%,
    transparent 72%
  );
  animation: sun-breathe 7s ease-in-out infinite;
}
.sun-core {
  left: 50%;
  top: 50%;
  width: 128px;
  height: 128px;
  margin: -64px 0 0 -64px;
  /* background / box-shadow 由 sunCoreStyle 按时间内联写入 */
}
@keyframes sun-breathe {
  0%,
  100% {
    transform: scale(1);
    opacity: 0.82;
  }
  50% {
    transform: scale(1.07);
    opacity: 1;
  }
}

/* ---------- 月亮 ---------- */
.moon-halo {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 380px;
  height: 380px;
  margin: -190px 0 0 -190px;
  border-radius: 9999px;
  background: radial-gradient(
    circle,
    rgb(226 232 240 / 0.26) 0%,
    rgb(226 232 240 / 0.12) 36%,
    transparent 68%
  );
}
.moon-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 0 18px rgb(226 232 240 / 0.42));
  animation: moon-breathe 9s ease-in-out infinite;
}
@keyframes moon-breathe {
  0%,
  100% {
    opacity: 0.9;
  }
  50% {
    opacity: 1;
  }
}

/* ---------- 云 ---------- */
.cloud {
  border-radius: 9999px;
  background: rgb(255 255 255 / 0.78);
  filter: blur(18px);
  animation: cloud-drift 26s ease-in-out infinite alternate;
}
.cloud-a {
  width: 230px;
  height: 62px;
}
.cloud-b {
  width: 160px;
  height: 44px;
  opacity: 0.75;
  animation-duration: 34s;
  animation-delay: -9s;
}
@keyframes cloud-drift {
  from {
    transform: translateX(-26px);
  }
  to {
    transform: translateX(34px);
  }
}

/* ---------- 草 ---------- */
.grass-blade {
  position: absolute;
  bottom: 0;
  display: block;
  border-radius: 100% 100% 0 0 / 42% 42% 0 0;
  transform-origin: 50% 100%;
  animation: grass-sway 4s ease-in-out infinite alternate;
  will-change: transform;
}
@keyframes grass-sway {
  0% {
    transform: rotate(-8deg) skewX(-5deg);
  }
  100% {
    transform: rotate(9deg) skewX(6deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sun-halo,
  .moon-svg,
  .cloud,
  .grass-blade {
    animation: none;
  }
  .backdrop-parallax {
    transform: none;
  }
}
</style>
