<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useSectionSpy } from './composables/useSectionSpy'
import ThemeSwitcher from './components/ThemeSwitcher.vue'
import SiteBackdrop from './components/SiteBackdrop.vue'

/* 顶栏导航与首页小节 id 一一对应 */
const sections = [
  { id: 'about', label: '关于' },
  { id: 'works', label: '作品' },
  { id: 'skills', label: '技能' },
  { id: 'experience', label: '经历' },
  { id: 'contact', label: '联系' },
]

const { active } = useSectionSpy(sections.map((s) => s.id))

const email = '447256217zhangrui@gmail.com'
const year = new Date().getFullYear()

const menuOpen = ref(false)
const scrolled = ref(false)
const route = useRoute()

const ANCHOR_OFFSET = 80

/**
 * 锚点滚动自己管，不交给 router 的 scrollBehavior。有两个坑：
 *
 * 1. <router-view> 套了 <transition mode="out-in">，路由确认那一刻新视图还没挂载，
 *    scrollBehavior 里 querySelector 拿到 null，于是静默不滚。
 * 2. **首页和 /blog 都有 id="works"**。切页时如果立刻查，查到的是还没退场的旧视图
 *    （实测：滚到的位置是首页 #works 的偏移，视图换掉后这个 scrollY 被原样留下，
 *    于是详情页停在中间）。
 *
 * 所以分两条路 —— 见下面的 watcher 和 onViewEnter。
 */
function scrollToHash(hash: string) {
  if (!hash || typeof window === 'undefined') return
  const id = decodeURIComponent(hash.slice(1))
  let tries = 0

  const tick = () => {
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - ANCHOR_OFFSET
      window.scrollTo({ top, behavior: 'smooth' })
      return
    }
    if (tries++ < 30) requestAnimationFrame(tick)
  }

  requestAnimationFrame(tick)
}

function onScroll() {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  document.documentElement.style.overflow = ''
})

/**
 * 跨页换锚点时，等新视图进场再滚 —— 此刻旧视图已卸载，getElementById 拿到的
 * 一定是新页面的元素。挂在 <transition> 的 @before-enter 上而不是 @after-enter：
 * 进场动画只有透明度，元素在 before-enter 时布局已经是最终状态，早滚 200ms 不留白。
 */
function onViewEnter() {
  scrollToHash(route.hash)
}

/* 菜单开着的时候锁住滚动；路由一变就复位，避免锁泄漏到下一页 */
watch(
  () => route.fullPath,
  (to, from) => {
    menuOpen.value = false

    // 首屏（含直接打开 /blog#works 这种深链）没有旧视图要等，立刻滚没问题；
    // 同页换锚点（导航栏点「作品」）DOM 根本不换，也必须立刻滚。
    // 跨页的情况不在这里滚 —— 交给 onViewEnter，否则会滚到上一页的同名 id 上。
    const samePage = !from || to.split('#')[0] === from.split('#')[0]
    if (samePage) scrollToHash(route.hash)
  },
  { immediate: true },
)

watch(menuOpen, (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
})
</script>

<template>
  <div class="min-h-screen bg-bg text-ink">
    <!-- 全站固定背景：深色是星空，浅色是太阳 + 草地 -->
    <SiteBackdrop />

    <!-- ═══ 顶栏 ═══ -->
    <header
      class="fixed inset-x-0 top-0 z-50 border-b transition-all duration-300"
      :class="scrolled ? 'glass border-line' : 'border-transparent'"
    >
      <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 md:px-8">
        <router-link to="/" class="flex shrink-0 items-baseline gap-2">
          <span class="gradient-text text-lg font-black tracking-tight">张瑞</span>
          <span class="hidden text-xs font-medium tracking-wide text-faint sm:inline">Rui Zhang</span>
        </router-link>

        <!-- 桌面导航 -->
        <nav class="hidden items-center gap-0.5 md:flex">
          <router-link
            v-for="s in sections"
            :key="s.id"
            :to="{ path: '/', hash: `#${s.id}` }"
            class="rounded-full px-3.5 py-1.5 text-sm transition-colors"
            :class="active === s.id ? 'accent-soft text-accent' : 'text-dim hover:text-ink'"
          >
            {{ s.label }}
          </router-link>
          <router-link
            to="/blog"
            class="ml-1 rounded-full px-3.5 py-1.5 text-sm text-dim transition-colors hover:text-ink"
          >
            博客
          </router-link>
        </nav>

        <!--
          可见性放在外层 div 上，不要直接写在 <ThemeSwitcher> 上：
          组件根节点自带 inline-flex，Vue 合并 class 后会和 hidden 打架，
          结果是两个切换器同时渲染，把汉堡按钮挤出屏幕。
        -->
        <div class="flex shrink-0 items-center gap-2">
          <div class="hidden md:block">
            <ThemeSwitcher />
          </div>
          <div class="md:hidden">
            <ThemeSwitcher compact />
          </div>

          <button
            type="button"
            class="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line text-ink md:hidden"
            :aria-expanded="menuOpen"
            aria-controls="mobile-menu"
            aria-label="菜单"
            @click="menuOpen = !menuOpen"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            >
              <path v-if="!menuOpen" d="M3 6h18M3 12h18M3 18h18" />
              <path v-else d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </div>
    </header>

    <!-- ═══ 全屏菜单（移动端） ═══ -->
    <div
      id="mobile-menu"
      v-if="menuOpen"
      class="fixed inset-0 z-40 overflow-y-auto bg-bg px-6 pt-24 pb-10 md:hidden"
    >
      <nav class="flex flex-col gap-1">
        <router-link
          v-for="s in sections"
          :key="s.id"
          :to="{ path: '/', hash: `#${s.id}` }"
          class="rounded-xl px-4 py-3 text-2xl font-bold tracking-tight transition-colors"
          :class="active === s.id ? 'accent-soft text-accent' : 'text-ink'"
          @click="menuOpen = false"
        >
          {{ s.label }}
        </router-link>
        <router-link
          to="/blog"
          class="rounded-xl px-4 py-3 text-2xl font-bold tracking-tight text-ink"
          @click="menuOpen = false"
        >
          博客
        </router-link>
      </nav>

      <div class="mt-8 border-t border-line px-4 pt-6">
        <p class="mb-3 text-xs font-medium tracking-wide text-faint">主题</p>
        <ThemeSwitcher />
      </div>

      <div class="mt-8 border-t border-line px-4 pt-6 text-sm text-dim">
        <p>南京 · 志同道合的话，欢迎交换联系方式</p>
        <a :href="`mailto:${email}`" class="mt-1 block hover:text-accent">{{ email }}</a>
      </div>
    </div>

    <!-- ═══ 内容（z-10，盖在固定背景之上） ═══ -->
    <div class="relative z-10 pt-16">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in" @before-enter="onViewEnter">
          <component :is="Component" />
        </transition>
      </router-view>

      <footer class="border-t border-line bg-bg/50 backdrop-blur-sm">
        <div
          class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-10 text-sm text-faint md:flex-row md:px-8"
        >
          <p>© {{ year }} 张瑞 · Rui Zhang</p>
          <a :href="`mailto:${email}`" class="transition-colors hover:text-accent">{{ email }}</a>
        </div>
      </footer>
    </div>
  </div>
</template>

<style>
/* 只过渡透明度：带位移的过渡会和锚点滚动打架 */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.2s ease;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
}
</style>
