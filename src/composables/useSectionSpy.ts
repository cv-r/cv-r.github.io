import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'

/**
 * useSectionSpy —— 让左侧索引栏知道当前滚到了哪一节。
 *
 * 传入首页各小节的 id，返回响应式的 active（当前激活的 id）。
 * 不在首页时（元素不存在）active 为空串，索引栏显示为「无高亮」。
 *
 * 两个坑：
 * 1. 视图是懒加载的，外壳挂载时 DOM 还没出现 —— 所以要按延迟重试几次。
 * 2. 最后一节通常很短、够不到判定线 —— 滚到底时直接激活它。
 */
export function useSectionSpy(ids: string[]) {
  const active = ref('')
  const route = useRoute()
  const timers: number[] = []
  let ticking = false

  function measure() {
    ticking = false
    if (typeof window === 'undefined') return

    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (!els.length) {
      active.value = ''
      return
    }

    const line = window.innerHeight * 0.35
    let current = ''
    for (const el of els) {
      if (el.getBoundingClientRect().top <= line) current = el.id
    }

    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
    if (atBottom) current = els[els.length - 1].id

    active.value = current
  }

  function onScroll() {
    if (ticking) return
    ticking = true
    requestAnimationFrame(measure)
  }

  function remeasure() {
    if (typeof window === 'undefined') return
    timers.forEach((t) => clearTimeout(t))
    timers.length = 0
    ;[0, 120, 350, 700, 1200].forEach((delay, i) => {
      timers[i] = window.setTimeout(measure, delay)
    })
  }

  watch(() => route.fullPath, remeasure, { immediate: true })

  onMounted(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    timers.forEach((t) => clearTimeout(t))
  })

  return { active }
}
