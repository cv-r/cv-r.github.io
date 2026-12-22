<script setup lang="ts">
import { experience, featured, githubProfile, otherWorks, posts, skills } from '../data/content'
import ProjectCarousel from '../components/ProjectCarousel.vue'
import WorkQr from '../components/WorkQr.vue'

const email = '447256217zhangrui@gmail.com'
const recentPosts = posts.slice(0, 3)
</script>

<template>
  <main>
    <!-- ═══════════════ HERO ═══════════════ -->
    <section id="hero" class="relative overflow-hidden px-5 pt-20 pb-24 md:px-8 md:pt-28 md:pb-32">
      <div
        class="glow-orb animate-pulse-glow left-1/2 top-0 -translate-x-1/2 -translate-y-1/3"
        style="width: 560px; height: 560px; opacity: 0.18"
      />
      <div
        class="glow-orb animate-float -left-32 top-24 hidden md:block"
        style="width: 340px; height: 340px; opacity: 0.14; background: var(--accent-2)"
      />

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
          <a
            href="#works"
            class="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_var(--accent)] transition hover:brightness-110"
          >
            看看我的作品
          </a>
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
    <section id="about" v-reveal class="reveal border-t border-line bg-bg-soft px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-3xl">
        <p class="eyebrow text-center">关于 / ABOUT</p>
        <h2 class="mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">关于我</h2>

        <div class="mt-10 space-y-4 text-center leading-relaxed text-dim">
          <p>我做了 8 年前端，从 0 到 1 搭过几个系统的架构，也填过别人留下的坑。</p>
          <p>日常用 Claude Code，AI 参与需求梳理、编码和测试这些环节。</p>
          <p>写过 Vue、React、Flutter，也写 Java 和 Spring Boot；PC、H5、小程序、App 都做过一些。</p>
          <p>比较在意的是系统好不好维护——规范怎么定、流程怎么走、组件怎么复用。</p>
        </div>
      </div>
    </section>

    <!-- ═══════════════ 作品 ═══════════════ -->
    <section id="works" v-reveal class="reveal px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-6xl">
        <p class="eyebrow text-center">作品 / WORKS</p>
        <h2 class="mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">自己做的产品</h2>
        <p class="mx-auto mt-4 max-w-xl text-center text-dim">
          从客户端到服务端到线上部署，都是一个人做的。
        </p>

        <!--
          首页只做概览：一张卡、一句技术栈、一个入口。
          工程要点和 AI 工作流都在详情页（/blog#works），点进去才展开。
        -->
        <router-link
          :to="{ path: '/blog', hash: '#works' }"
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

        <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <WorkQr
            :image="featured.qr.image"
            :alt="`${featured.title} H5 版本二维码`"
            :label="featured.qr.label"
            :note="featured.qr.note"
            :href="featured.qr.url"
            filename="lianji-h5-qr"
          />
          <WorkQr
            :image="featured.mpQr.image"
            :alt="`${featured.title} 小程序码`"
            :label="featured.mpQr.label"
            :note="featured.mpQr.note"
            filename="lianji-mp-qr"
          />
          <WorkQr
            :image="githubProfile.image"
            :alt="githubProfile.label"
            :label="githubProfile.label"
            :note="githubProfile.note"
            :href="githubProfile.url"
            filename="github-cv-r"
          />
        </div>

        <div v-if="otherWorks.length" class="mt-12">
          <p class="eyebrow text-center">更多作品 / MORE</p>
          <div class="mt-5 grid gap-5 md:grid-cols-2">
            <article
              v-for="work in otherWorks"
              :key="work.title"
              class="card card-hover flex flex-col p-6"
            >
              <h3 class="text-lg font-bold tracking-tight">{{ work.title }}</h3>
              <p class="mt-1 text-sm font-medium text-accent">{{ work.subtitle }}</p>
              <p class="mt-3 flex-1 text-sm leading-relaxed text-dim">{{ work.desc }}</p>
              <div class="mt-4 flex flex-wrap gap-2">
                <span
                  v-for="tech in work.stack"
                  :key="tech"
                  class="rounded-full border border-line bg-bg-soft px-2.5 py-1 text-xs text-dim"
                >
                  {{ tech }}
                </span>
              </div>
              <a
                :href="work.link"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent"
              >
                {{ work.linkLabel }} ↗
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════ 技能 ═══════════════ -->
    <section id="skills" v-reveal class="reveal border-t border-line bg-bg-soft px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-5xl">
        <p class="eyebrow text-center">技能 / STACK</p>
        <h2 class="mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">技能工具箱</h2>

        <div class="mt-12 space-y-8">
          <div v-for="g in skills" :key="g.group">
            <p class="text-xs font-semibold tracking-widest text-faint">{{ g.group }}</p>
            <div class="mt-3 flex flex-wrap gap-2">
              <span
                v-for="item in g.items"
                :key="item"
                class="cursor-default rounded-full border border-line bg-card px-3.5 py-1.5 text-sm transition-colors hover:border-accent-line hover:text-accent"
              >
                {{ item }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════ 经历 ═══════════════ -->
    <section id="experience" v-reveal class="reveal px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-6xl">
        <p class="eyebrow text-center">经历 / EXPERIENCE</p>
        <h2 class="mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">做过的事</h2>

        <div class="mt-12 grid gap-5 md:grid-cols-2">
          <article
            v-for="(p, i) in experience"
            :key="p.title"
            v-reveal
            class="card card-hover reveal flex flex-col overflow-hidden"
            :style="{ transitionDelay: `${i * 70}ms` }"
          >
            <div class="h-1 bg-gradient-to-r from-accent to-accent-2" />
            <div class="flex flex-1 flex-col p-6">
              <h3 class="text-lg font-bold tracking-tight">{{ p.title }}</h3>
              <p class="mt-1 text-sm font-medium text-accent">{{ p.subtitle }}</p>
              <p class="mt-3 flex-1 text-sm leading-relaxed text-dim">{{ p.desc }}</p>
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
    </section>

    <!-- ═══════════════ 写作 ═══════════════ -->
    <section id="writing" v-reveal class="reveal border-t border-line bg-bg-soft px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-5xl">
        <p class="eyebrow text-center">写作 / WRITING</p>
        <h2 class="mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">最近在写</h2>

        <div class="mt-12 grid gap-4 md:grid-cols-3">
          <router-link
            v-for="(post, i) in recentPosts"
            :key="post.title"
            v-reveal
            to="/blog"
            class="card card-hover reveal flex flex-col p-6"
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
    <section id="contact" v-reveal class="reveal relative overflow-hidden px-5 py-24 md:px-8 md:py-32">
      <div
        class="glow-orb left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style="width: 460px; height: 460px; opacity: 0.14"
      />

      <div class="relative mx-auto max-w-2xl text-center">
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
