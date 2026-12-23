import { nextTick, onBeforeUnmount, onMounted, watch, type Ref } from 'vue'

/**
 * useHomeMotion —— 首页各区块的滚动动效（GSAP + ScrollTrigger）。
 *
 * 每个区块有自己的动效，全部由滚动位置驱动：
 *   #about       段落从遮罩里升起
 *   #works       钉住卡片，滚动逐张切换手机截图（仅桌面端）
 *   #skills      标签按行弹性弹出（ScrollTrigger.batch）
 *   #experience  钉住视口，卡片横向滑动（仅桌面端）
 *   #writing     卡片带一点旋转翻起
 *   #contact     光晕随滚动放大，文案从遮罩里升起
 *
 * 关键约束（踩过的坑，别改回去）：
 * 1. GSAP 只在首页挂载后动态加载，预渲染（SSR）阶段不碰 window。
 * 2. 隐藏初始态写在 style.css 的 `.motion-on …` 下，只有 GSAP 成功加载后才给
 *    首页根节点加 `.motion-on` —— 加载失败 / JS 没跑 / prefers-reduced-motion 时
 *    内容照常可见，不会整页空白（旧版 gsap.from() 留白事故的修法）。
 * 3. 断点（桌面 ↔ 移动）或减弱动态切换时整体 revert 再重建，避免和 Vue 的
 *    v-if 换 DOM 抢时序 —— 所以不用 gsap.matchMedia，改成 watch + nextTick。
 */

export const DESKTOP_QUERY = '(min-width: 768px)'

type GsapBundle = {
  gsap: typeof import('gsap').gsap
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger
}

let bundlePromise: Promise<GsapBundle> | null = null

function loadGsap(): Promise<GsapBundle> {
  if (!bundlePromise) {
    const promise = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([g, st]) => {
        g.gsap.registerPlugin(st.ScrollTrigger)
        return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger }
      },
    )
    bundlePromise = promise
    // 加载失败时允许下次重建重试
    promise.catch(() => {
      if (bundlePromise === promise) bundlePromise = null
    })
  }
  return bundlePromise
}

interface HomeMotionOptions {
  isDesktop: Ref<boolean>
  isReduced: Ref<boolean>
}

export function useHomeMotion(
  rootRef: Ref<HTMLElement | null>,
  options: HomeMotionOptions,
) {
  let ctx: { revert: () => void } | null = null
  let generation = 0
  let unmounted = false

  function teardown() {
    generation++
    ctx?.revert()
    ctx = null
    rootRef.value?.classList.remove('motion-on')
  }

  async function build() {
    if (options.isReduced.value) return

    const gen = ++generation
    let bundle: GsapBundle
    try {
      bundle = await loadGsap()
    } catch {
      return // 加载失败：不加 .motion-on，内容保持可见
    }

    const root = rootRef.value
    if (unmounted || gen !== generation || !root) return

    const { gsap, ScrollTrigger } = bundle
    const desktop = options.isDesktop.value
    const q = (sel: string) => root.querySelector<HTMLElement>(sel)
    const qa = (sel: string) => Array.from(root.querySelectorAll<HTMLElement>(sel))

    root.classList.add('motion-on')

    ctx = gsap.context(() => {
      /* ── 区块标题 / 说明文字：进入视口时淡入 ── */
      for (const sel of ['#about', '#works', '#skills', '#experience', '#writing', '#contact']) {
        const section = q(sel)
        if (!section) continue
        const targets = Array.from(section.querySelectorAll<HTMLElement>('.m-fade'))
        if (!targets.length) continue
        gsap.to(targets, {
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          stagger: 0.06,
          scrollTrigger: { trigger: section, start: 'top 78%' },
        })
      }

      /* ── 关于：段落从遮罩里逐行升起 ── */
      const about = q('#about')
      const aboutLines = qa('#about .m-rise')
      if (about && aboutLines.length) {
        gsap.to(aboutLines, {
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: about, start: 'top 72%' },
        })
      }

      /* ── 技能：标签成批弹性弹出 ── */
      const pills = qa('#skills .skill-pill')
      if (pills.length) {
        ScrollTrigger.batch(pills, {
          start: 'top 88%',
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.5,
              ease: 'back.out(1.7)',
              stagger: 0.035,
              overwrite: true,
            }),
        })
      }

      /* ── 写作：卡片带一点旋转翻起 ── */
      const writing = q('#writing')
      const posts = qa('#writing .post-card')
      const postInners = qa('#writing .post-card-inner')
      if (writing && posts.length) {
        gsap.to(posts, {
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out',
          stagger: 0.1,
          scrollTrigger: { trigger: writing, start: 'top 72%' },
        })
        gsap.to(postInners, {
          y: 0,
          rotation: 0,
          duration: 0.75,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: writing, start: 'top 72%' },
        })
      }

      /* ── 联系：文案升起 + 光晕随滚动放大 ── */
      const contact = q('#contact')
      const contactRises = qa('#contact .m-rise')
      if (contact && contactRises.length) {
        gsap.to(contactRises, {
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: contact, start: 'top 70%' },
        })
      }
      const contactOrb = q('[data-motion="contact-orb"]')
      if (contact && contactOrb) {
        gsap.fromTo(
          contactOrb,
          { scale: 0.7 },
          {
            scale: 1.15,
            ease: 'none',
            scrollTrigger: { trigger: contact, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
          },
        )
      }

      if (desktop) {
        /* ── 作品：钉住卡片，滚动逐张切换手机截图 ── */
        const stage = q('[data-motion="works-stage"]')
        const slides = stage ? Array.from(stage.querySelectorAll<HTMLElement>('.works-slide')) : []
        const counter = stage?.querySelector<HTMLElement>('[data-motion="works-counter"]')

        if (stage && slides.length > 1) {
          const total = slides.length
          const totalText = String(total).padStart(2, '0')
          gsap.set(slides.slice(1), { yPercent: 105, autoAlpha: 0 })

          const timeline = gsap.timeline({
            defaults: { ease: 'power2.inOut', duration: 1 },
            scrollTrigger: {
              trigger: stage,
              start: 'top 96px',
              end: () => `+=${total * 300}`,
              pin: true,
              scrub: 0.5,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const i = Math.min(
                  total - 1,
                  Math.max(0, Math.round(self.progress * (total - 1))),
                )
                if (counter) {
                  counter.textContent = `${String(i + 1).padStart(2, '0')} / ${totalText}`
                }
              },
            },
          })

          for (let i = 1; i < total; i++) {
            timeline.to(slides[i - 1], { yPercent: -105, autoAlpha: 0 }, i - 1)
            timeline.fromTo(
              slides[i],
              { yPercent: 105, autoAlpha: 0 },
              { yPercent: 0, autoAlpha: 1, immediateRender: false },
              i - 1,
            )
          }
        }

        /* ── 经历：钉住视口，卡片横向滑动 ── */
        const expViewport = q('[data-motion="exp-viewport"]')
        const expTrack = q('[data-motion="exp-track"]')
        if (expViewport && expTrack) {
          const distance = () => Math.max(0, expTrack.scrollWidth - expViewport.clientWidth)
          // 内容不溢出（宽屏）时就不 pin，避免钉住一段没得滚的区域
          if (distance() > 0) {
            gsap.to(expTrack, {
              x: () => -distance(),
              ease: 'none',
              scrollTrigger: {
                trigger: expViewport,
                start: 'top 96px',
                end: () => `+=${distance() + 200}`,
                pin: true,
                scrub: 0.6,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            })
          }
        }
      }
    }, root)

    ScrollTrigger.refresh()
  }

  onMounted(() => {
    void build()
  })

  watch([options.isDesktop, options.isReduced], async () => {
    teardown()
    await nextTick()
    void build()
  })

  onBeforeUnmount(() => {
    unmounted = true
    teardown()
  })
}
