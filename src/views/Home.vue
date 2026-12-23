<script setup lang="ts">
import { computed, ref } from 'vue'
import { useMediaQuery, usePreferredReducedMotion } from '@vueuse/core'
import { experience, featured, posts } from '../data/content'
import HeroParallax from '../components/HeroParallax.vue'
import ProjectCarousel from '../components/ProjectCarousel.vue'
import SkillGroups from '../components/SkillGroups.vue'
import { DESKTOP_QUERY, useHomeMotion } from '../composables/useHomeMotion'

const email = '447256217zhangrui@gmail.com'
const recentPosts = posts.slice(0, 3)
const aboutLines = [
  '我做了 8 年前端，从 0 到 1 搭过几个系统的架构，也填过别人留下的坑。',
  '日常用 Claude Code，AI 参与需求梳理、编码和测试这些环节。',
  '写过 Vue、React、Flutter，也写 Java 和 Spring Boot；PC、H5、小程序、App 都做过一些。',
  '比较在意的是系统好不好维护——规范怎么定、流程怎么走、组件怎么复用。',
]

const pageRef = ref<HTMLElement | null>(null)
const isDesktop = useMediaQuery(DESKTOP_QUERY)
const reducedMotion = usePreferredReducedMotion()
const isReduced = computed(() => reducedMotion.value === 'reduce')

/** 作品区的滚动截图切换只在桌面端 + 未减弱动态时启用，其余情况回退到可交互轮播 */
const showWorksScroll = computed(() => isDesktop.value && !isReduced.value)

useHomeMotion(pageRef, { isDesktop, isReduced })
</script>

<template>
  <main ref="pageRef">
    <!-- ═══════════════ HERO ═══════════════ -->
    <section id="hero" class="relative overflow-hidden px-5 pt-20 pb-24 md:px-8 md:pt-28 md:pb-32">
      <!-- 景深背景：光斑、点阵、圆环、技术标签随鼠标/陀螺仪分层移动 -->
      <HeroParallax />

      <div class="relative mx-auto max-w-3xl text-center">
        <span
          class="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-xs text-dim"
        >
          <span class="relative flex h-2 w-2">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
            <span class="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          在做自己的产品 · 全栈
        </span>

        <h1 class="mt-7 text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">
          你好，我是<span class="gradient-text">张瑞</span>
        </h1>

        <p class="mx-auto mt-6 max-w-xl text-base leading-relaxed text-dim md:text-lg">
          全栈工程师——做前端，也做后端。<br class="hidden sm:inline" />
          用 Vue、React 与 Spring Boot 写完整的产品，把 AI 放进真实的开发流程里。
        </p>

        <div class="mt-9 flex flex-wrap justify-center gap-3">
          <router-link
            :to="{ path: '/', hash: '#works' }"
            class="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_var(--accent)] transition hover:brightness-110"
          >
            看看我的作品
          </router-link>
          <router-link
            to="/blog"
            class="rounded-full border border-line bg-card px-6 py-3 text-sm font-semibold transition hover:border-accent-line hover:text-accent"
          >
            读我的分享
          </router-link>
        </div>
      </div>
    </section>

    <!-- ═══════════════ 关于 ═══════════════ -->
    <section id="about" class="border-t border-line bg-bg-soft px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-3xl">
        <p class="eyebrow m-fade text-center">关于 / ABOUT</p>
        <h2 class="m-fade mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">关于我</h2>

        <div class="mt-10 space-y-4 text-center leading-relaxed text-dim">
          <!-- 动效：每行从遮罩里升起（见 useHomeMotion） -->
          <p v-for="line in aboutLines" :key="line" class="overflow-hidden">
            <span class="m-rise inline-block">{{ line }}</span>
          </p>
        </div>
      </div>
    </section>

    <!-- ═══════════════ 作品（首页只做概览，工程量 / 二维码 / 更多作品都在独立页 /works） ═══════════════ -->
    <section id="works" class="px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-6xl">
        <p class="eyebrow m-fade text-center">作品 / WORKS</p>
        <h2 class="m-fade mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">
          自己做的产品
        </h2>
        <p class="m-fade mx-auto mt-4 max-w-xl text-center text-dim">
          从客户端到服务端到线上部署，都是一个人做的。
        </p>

        <!-- 桌面端：钉住卡片，滚动逐张切换手机截图 -->
        <div
          v-if="showWorksScroll"
          data-motion="works-stage"
          class="card mt-12 overflow-hidden"
        >
          <div class="grid md:grid-cols-2">
            <div class="relative min-h-[600px] border-b border-line md:border-b-0 md:border-r">
              <div
                v-for="(src, i) in featured.images"
                :key="src"
                class="works-slide absolute inset-0 flex items-center justify-center px-6 py-10"
              >
                <img
                  :src="src"
                  :alt="`${featured.title} 截图 ${i + 1}`"
                  :aria-hidden="i !== 0"
                  class="h-full w-auto max-w-none rounded-[1.6rem] border border-line bg-card p-[3px] shadow-[0_26px_60px_-34px_rgba(0,0,0,0.6)]"
                  loading="lazy"
                  draggable="false"
                />
              </div>
              <span
                data-motion="works-counter"
                class="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs tracking-widest text-faint tabular-nums"
              >
                01 / {{ String(featured.images.length).padStart(2, '0') }}
              </span>
            </div>

            <div class="flex flex-col justify-center p-7 md:p-10">
              <h3 class="text-2xl font-black tracking-tight md:text-3xl">{{ featured.title }}</h3>
              <p class="mt-2.5 text-sm text-dim">{{ featured.subtitle }}</p>

              <div class="mt-6 flex flex-wrap gap-2">
                <span
                  v-for="tech in featured.stack.slice(0, 6)"
                  :key="tech"
                  class="rounded-full border border-line bg-bg-soft px-2.5 py-1 text-xs text-dim"
                >
                  {{ tech }}
                </span>
                <span
                  v-if="featured.stack.length > 6"
                  class="rounded-full border border-line bg-bg-soft px-2.5 py-1 text-xs text-faint"
                >
                  +{{ featured.stack.length - 6 }}
                </span>
              </div>

              <router-link
                to="/works"
                class="group mt-8 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent"
              >
                查看详情
                <span class="inline-block transition-transform group-hover:translate-x-1">→</span>
              </router-link>
              <p class="mt-6 text-xs text-faint">向下滚动，截图会跟着翻页</p>
            </div>
          </div>
        </div>

        <!-- 移动端 / 减弱动态：回到可交互轮播 -->
        <router-link
          v-else
          to="/works"
          class="card card-hover group mt-12 block overflow-hidden"
        >
          <div class="grid md:grid-cols-2">
            <div class="border-b border-line md:border-b-0 md:border-r">
              <ProjectCarousel :images="featured.images" :alt="featured.title" />
            </div>

            <div class="flex flex-col justify-center p-7 md:p-10">
              <h3 class="text-2xl font-black tracking-tight md:text-3xl">{{ featured.title }}</h3>
              <p class="mt-2.5 text-sm text-dim">{{ featured.subtitle }}</p>

              <div class="mt-6 flex flex-wrap gap-2">
                <span
                  v-for="tech in featured.stack.slice(0, 6)"
                  :key="tech"
                  class="rounded-full border border-line bg-bg-soft px-2.5 py-1 text-xs text-dim"
                >
                  {{ tech }}
                </span>
                <span
                  v-if="featured.stack.length > 6"
                  class="rounded-full border border-line bg-bg-soft px-2.5 py-1 text-xs text-faint"
                >
                  +{{ featured.stack.length - 6 }}
                </span>
              </div>

              <span class="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                查看详情
                <span class="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
          </div>
        </router-link>
      </div>
    </section>

    <!-- ═══════════════ 技能 ═══════════════ -->
    <section id="skills" class="border-t border-line bg-bg-soft px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-5xl">
        <p class="eyebrow m-fade text-center">技能 / STACK</p>
        <h2 class="m-fade mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">
          技能工具箱
        </h2>

        <!-- 动效：标签按行弹性弹出 -->
        <SkillGroups class="mt-12" />
      </div>
    </section>

    <!-- ═══════════════ 经历（首页只留概览，完整说明在 /experience） ═══════════════ -->
    <section id="experience" class="px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-6xl">
        <p class="eyebrow m-fade text-center">经历 / EXPERIENCE</p>
        <h2 class="m-fade mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">
          做过的事
        </h2>
        <p class="m-fade mx-auto mt-4 max-w-xl text-center text-dim">
          四段经历——完整的职责说明在详情页。
        </p>

        <!-- 桌面端：钉住视口，卡片横向滑动；移动端：纵向紧凑列表 -->
        <div
          data-motion="exp-viewport"
          class="mt-12 md:flex md:min-h-[52vh] md:items-center md:overflow-hidden"
        >
          <div data-motion="exp-track" class="flex flex-col gap-5 md:w-max md:flex-row">
            <article
              v-for="p in experience"
              :key="p.title"
              class="card flex flex-col overflow-hidden md:w-[400px] md:shrink-0"
            >
              <div class="h-1 bg-gradient-to-r from-accent to-accent-2" />
              <div class="flex flex-1 flex-col p-6">
                <span class="text-xs font-semibold tracking-widest text-faint">{{ p.index }}</span>
                <h3 class="mt-2 text-lg font-bold tracking-tight">{{ p.title }}</h3>
                <p class="mt-1 text-sm font-medium text-accent">{{ p.subtitle }}</p>
                <div class="mt-4 flex flex-wrap gap-2">
                  <span
                    v-for="t in p.tags"
                    :key="t"
                    class="rounded-md border border-line bg-bg-soft px-2 py-0.5 text-xs text-dim"
                  >
                    {{ t }}
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>

        <div class="mt-10 text-center">
          <router-link
            to="/experience"
            class="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-5 py-2.5 text-sm font-semibold transition hover:border-accent-line hover:text-accent"
          >
            查看完整经历 →
          </router-link>
        </div>
      </div>
    </section>

    <!-- ═══════════════ 写作 ═══════════════ -->
    <section id="writing" class="border-t border-line bg-bg-soft px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-5xl">
        <p class="eyebrow m-fade text-center">写作 / WRITING</p>
        <h2 class="m-fade mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">
          最近在写
        </h2>

        <!-- 动效：卡片带一点旋转依次翻起 -->
        <div class="mt-12 grid gap-4 md:grid-cols-3">
          <router-link
            v-for="post in recentPosts"
            :key="post.title"
            to="/blog"
            class="post-card card card-hover flex flex-col p-6"
          >
            <div class="post-card-inner flex flex-1 flex-col">
              <span
                class="w-fit rounded-full border border-accent-line bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent"
              >
                {{ post.tag }}
              </span>
              <h3 class="mt-4 flex-1 font-bold leading-snug tracking-tight">{{ post.title }}</h3>
              <p class="mt-2 text-xs text-faint">{{ post.date }}</p>
            </div>
          </router-link>
        </div>

        <div class="mt-10 text-center">
          <router-link
            to="/blog"
            class="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-5 py-2.5 text-sm font-semibold transition hover:border-accent-line hover:text-accent"
          >
            查看全部文章 →
          </router-link>
        </div>
      </div>
    </section>

    <!-- ═══════════════ 联系 ═══════════════ -->
    <section id="contact" class="relative overflow-hidden px-5 py-24 md:px-8 md:py-32">
      <div class="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2">
        <!-- 动效：光晕随滚动放大（见 useHomeMotion） -->
        <div data-motion="contact-orb" class="glow-orb animate-pulse-glow inset-0" style="opacity: 0.14" />
      </div>

      <div class="relative mx-auto max-w-2xl text-center">
        <p class="eyebrow m-fade">联系 / CONTACT</p>
        <h2 class="mt-3 overflow-hidden text-3xl font-black tracking-tight md:text-4xl">
          <span class="m-rise inline-block">
            想聊技术，<span class="gradient-text">或者只是认识一下</span>
          </span>
        </h2>
        <p class="m-fade mt-4 text-dim">南京 · 志同道合的话，欢迎交换联系方式</p>

        <a
          :href="`mailto:${email}`"
          class="m-fade mt-9 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_var(--accent)] transition hover:brightness-110"
        >
          ✉️ 给我发邮件
        </a>
        <p class="m-fade mt-6 text-sm text-faint">{{ email }}</p>
      </div>
    </section>
  </main>
</template>
