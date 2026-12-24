<script setup lang="ts">
import { featured, githubProfile, otherWorks } from '../data/content'
import AiWorkflowPanel from '../components/AiWorkflowPanel.vue'
import ProjectCarousel from '../components/ProjectCarousel.vue'
import WorkQr from '../components/WorkQr.vue'

/**
 * 作品详情页（二级页面）。
 *
 * 之前作品详情、系列教程、随笔都揉在 /blog 里（首页「查看详情」跳过去会连写作一起看到），
 * 现在拆开：/works 只讲作品，/blog 只放系列教程和随笔。
 */
</script>

<template>
  <main>
    <!-- ═══════════════ 页头 ═══════════════ -->
    <header class="relative overflow-hidden px-5 py-16 md:px-8 md:py-20">
      <div
        class="glow-orb animate-pulse-glow left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
        style="width: 480px; height: 480px; opacity: 0.16"
      />

      <div class="relative mx-auto max-w-3xl text-center">
        <router-link
          to="/"
          class="inline-flex items-center gap-1.5 text-sm text-dim transition-colors hover:text-accent"
        >
          ← 返回首页
        </router-link>

        <div class="mt-8">
          <p class="eyebrow">作品 / WORKS</p>
          <h1 class="mt-3 text-4xl font-black tracking-tight md:text-5xl">
            自己做的<span class="gradient-text">产品</span>
          </h1>
          <p class="mx-auto mt-5 max-w-xl leading-relaxed text-dim">
            从客户端到服务端到线上部署，都是一个人做的。下面是「{{ featured.title }}」的截图、工程要点、AI 工作流和其他作品。
          </p>
        </div>
      </div>
    </header>

    <!-- ═══════════════ 练己详情 ═══════════════ -->
    <section id="works" class="border-t border-line bg-bg-soft/50 px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-6xl">
        <p class="eyebrow text-center">作品 / WORKS</p>
        <h2 class="mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">
          {{ featured.title }}
        </h2>
        <p class="mt-4 text-center text-dim">{{ featured.subtitle }}</p>

        <div class="mt-12 grid gap-8 md:grid-cols-2 md:gap-12">
          <!-- 截图位 -->
          <div class="card overflow-hidden">
            <ProjectCarousel :images="featured.images" :alt="featured.title" />
          </div>

          <div>
            <p class="text-xs font-semibold tracking-widest text-faint">关键点 / ENGINEERING</p>
            <ul class="mt-4 space-y-3">
              <li
                v-for="point in featured.points"
                :key="point"
                class="flex gap-2.5 text-sm leading-relaxed text-dim"
              >
                <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>{{ point }}</span>
              </li>
            </ul>

            <p class="mt-8 text-xs font-semibold tracking-widest text-faint">技术栈 / STACK</p>
            <div class="mt-4 flex flex-wrap gap-2">
              <span
                v-for="tech in featured.stack"
                :key="tech"
                class="rounded-full border border-line bg-card px-2.5 py-1 text-xs text-dim"
              >
                {{ tech }}
              </span>
            </div>

            <a
              :href="featured.link"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-8 inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_var(--accent)] transition hover:brightness-110"
            >
              {{ featured.linkLabel }} ↗
            </a>

            <div class="mt-6 grid gap-4">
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
            </div>
          </div>
        </div>

        <AiWorkflowPanel class="mt-6" />

        <div v-if="otherWorks.length" class="mt-12">
          <p class="eyebrow text-center">更多作品 / MORE</p>
          <div class="mt-6 grid gap-5 md:grid-cols-2">
            <article
              v-for="work in otherWorks"
              :key="work.title"
              class="card flex flex-col p-6"
            >
              <h3 class="text-xl font-black tracking-tight">{{ work.title }}</h3>
              <p class="mt-1 text-sm font-medium text-accent">{{ work.subtitle }}</p>
              <p class="mt-3 text-sm leading-relaxed text-dim">{{ work.desc }}</p>

              <ul class="mt-5 space-y-2.5">
                <li
                  v-for="point in work.points"
                  :key="point"
                  class="flex gap-2.5 text-sm leading-relaxed text-dim"
                >
                  <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span>{{ point }}</span>
                </li>
              </ul>

              <div class="mt-5 flex flex-wrap gap-2">
                <span
                  v-for="tech in work.stack"
                  :key="tech"
                  class="rounded-full border border-line bg-card px-2.5 py-1 text-xs text-dim"
                >
                  {{ tech }}
                </span>
              </div>

              <a
                :href="work.link"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_var(--accent)] transition hover:brightness-110"
              >
                {{ work.linkLabel }} ↗
              </a>
            </article>
          </div>
        </div>

        <div class="mt-6">
          <WorkQr
            :image="githubProfile.image"
            :alt="githubProfile.label"
            :label="githubProfile.label"
            :note="githubProfile.note"
            :href="githubProfile.url"
            filename="github-cv-r"
          />
        </div>
      </div>
    </section>
  </main>
</template>
