<script setup lang="ts">
import { experience, featured, posts } from '../data/content'
import HeroParallax from '../components/HeroParallax.vue'
import ProjectCarousel from '../components/ProjectCarousel.vue'
import SkillGroups from '../components/SkillGroups.vue'

const email = '447256217zhangrui@gmail.com'
const recentPosts = posts.slice(0, 3)
const aboutLines = [
  '我做了 8 年前端，从 0 到 1 搭过几个系统的架构，也填过别人留下的坑。',
  '日常用 Claude Code，AI 参与需求梳理、编码和测试这些环节。',
  '写过 Vue、React、Flutter，也写 Java 和 Spring Boot；PC、H5、小程序、App 都做过一些。',
  '比较在意的是系统好不好维护——规范怎么定、流程怎么走、组件怎么复用。',
]
</script>

<template>
  <!--
    布局约定：每个一级区块占满一屏（视口高度减去 64px 顶栏），内容垂直居中。
    动效只用 v-reveal：元素进入视口时轻微上浮淡入，卡片用行内 transitionDelay 错开。
  -->
  <main>
    <!-- ═══════════════ 首屏：你好 + 关于 ═══════════════ -->
    <section
      id="about"
      class="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden px-5 py-16 md:px-8"
    >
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

        <!-- 首屏内容不做入场隐藏：直接可见，避免「先空一拍再突然出现」 -->
        <div class="mx-auto mt-8 max-w-xl space-y-2 text-sm leading-relaxed text-dim md:text-[15px]">
          <p v-for="line in aboutLines" :key="line">
            {{ line }}
          </p>
        </div>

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

    <!-- ═══════════════ 作品（首页只做概览，工程量 / 二维码 / 更多作品都在独立页 /works） ═══════════════ -->
    <section
      id="works"
      class="flex min-h-[calc(100vh-4rem)] flex-col justify-center border-t border-line px-5 py-12 md:px-8"
    >
      <div class="mx-auto w-full max-w-6xl">
        <p v-reveal class="reveal eyebrow text-center">作品 / WORKS</p>
        <h2
          v-reveal
          class="reveal mt-2 text-center text-3xl font-black tracking-tight md:text-4xl"
          style="transition-delay: 60ms"
        >
          自己做的产品
        </h2>
        <p
          v-reveal
          class="reveal mx-auto mt-3 max-w-xl text-center text-dim"
          style="transition-delay: 120ms"
        >
          从客户端到服务端到线上部署，都是一个人做的。
        </p>

        <router-link
          v-reveal
          to="/works"
          class="reveal card card-hover group mt-10 block overflow-hidden"
          style="transition-delay: 180ms"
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
    <section
      id="skills"
      class="flex min-h-[calc(100vh-4rem)] flex-col justify-center border-t border-line bg-bg-soft px-5 py-16 md:px-8"
    >
      <div class="mx-auto w-full max-w-5xl">
        <p v-reveal class="reveal eyebrow text-center">技能 / STACK</p>
        <h2
          v-reveal
          class="reveal mt-2 text-center text-3xl font-black tracking-tight md:text-4xl"
          style="transition-delay: 60ms"
        >
          技能工具箱
        </h2>

        <div v-reveal class="reveal mt-12" style="transition-delay: 120ms">
          <SkillGroups />
        </div>
      </div>
    </section>

    <!-- ═══════════════ 经历（首页只留概览，完整说明在 /experience） ═══════════════ -->
    <section
      id="experience"
      class="flex min-h-[calc(100vh-4rem)] flex-col justify-center border-t border-line px-5 py-12 md:px-8"
    >
      <div class="mx-auto w-full max-w-6xl">
        <p v-reveal class="reveal eyebrow text-center">经历 / EXPERIENCE</p>
        <h2
          v-reveal
          class="reveal mt-2 text-center text-3xl font-black tracking-tight md:text-4xl"
          style="transition-delay: 60ms"
        >
          做过的事
        </h2>
        <p
          v-reveal
          class="reveal mx-auto mt-3 max-w-xl text-center text-dim"
          style="transition-delay: 120ms"
        >
          四段经历——完整的职责说明在详情页。
        </p>

        <div class="mt-10 grid gap-5 md:grid-cols-2">
          <article
            v-for="(p, i) in experience"
            :key="p.title"
            v-reveal
            class="reveal card card-hover flex flex-col overflow-hidden"
            :style="{ transitionDelay: `${i * 70}ms` }"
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
    <section
      id="writing"
      class="flex min-h-[calc(100vh-4rem)] flex-col justify-center border-t border-line bg-bg-soft px-5 py-16 md:px-8"
    >
      <div class="mx-auto w-full max-w-5xl">
        <p v-reveal class="reveal eyebrow text-center">写作 / WRITING</p>
        <h2
          v-reveal
          class="reveal mt-2 text-center text-3xl font-black tracking-tight md:text-4xl"
          style="transition-delay: 60ms"
        >
          最近在写
        </h2>

        <div class="mt-12 grid gap-4 md:grid-cols-3">
          <router-link
            v-for="(post, i) in recentPosts"
            :key="post.title"
            v-reveal
            to="/blog"
            class="reveal card card-hover flex flex-col p-6"
            :style="{ transitionDelay: `${i * 70}ms` }"
          >
            <span
              class="w-fit rounded-full border border-accent-line bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent"
            >
              {{ post.tag }}
            </span>
            <h3 class="mt-4 flex-1 font-bold leading-snug tracking-tight">{{ post.title }}</h3>
            <p class="mt-2 text-xs text-faint">{{ post.date }}</p>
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
    <section
      id="contact"
      class="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden border-t border-line px-5 py-16 md:px-8"
    >
      <div class="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2">
        <div class="glow-orb animate-pulse-glow inset-0" style="opacity: 0.14" />
      </div>

      <div v-reveal class="reveal relative mx-auto max-w-2xl text-center">
        <p class="eyebrow">联系 / CONTACT</p>
        <h2 class="mt-3 text-3xl font-black tracking-tight md:text-4xl">
          想聊技术，<span class="gradient-text">或者只是认识一下</span>
        </h2>
        <p class="mt-4 text-dim">南京 · 志同道合的话，欢迎交换联系方式</p>

        <a
          :href="`mailto:${email}`"
          class="mt-9 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_var(--accent)] transition hover:brightness-110"
        >
          ✉️ 给我发邮件
        </a>
        <p class="mt-6 text-sm text-faint">{{ email }}</p>
      </div>
    </section>
  </main>
</template>
