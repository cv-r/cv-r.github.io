import type { Directive } from 'vue'

/**
 * v-reveal —— 唯一的入场动效，替代原先的 GSAP。
 *
 * 用法：给元素同时写上 class="reveal" 和 v-reveal。
 *   <section class="reveal" v-reveal>...</section>
 *
 * 隐藏态写在 CSS（.reveal { opacity: 0 }），这里只负责把 .is-visible
 * 「加上去」——永远不做移除，所以不会出现整页空白。
 * （旧版用 gsap.from() 把初始态写在 JS 里，ScrollTrigger 没触发时页面就白了。）
 *
 * 不支持 IntersectionObserver、或用户开了「减弱动态效果」时，直接置为可见。
 */

let shared: IntersectionObserver | null = null

function getObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === 'undefined') return null
  if (!shared) {
    shared = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          shared?.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0 },
    )
  }
  return shared
}

export const vReveal: Directive<HTMLElement> = {
  mounted(el) {
    const prefersReduced =
      typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
    const observer = getObserver()

    if (prefersReduced || !observer) {
      el.classList.add('is-visible')
      return
    }
    observer.observe(el)
  },

  unmounted(el) {
    shared?.unobserve(el)
  },
}
