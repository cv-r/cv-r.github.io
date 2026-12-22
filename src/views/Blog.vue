<script setup lang="ts">
import { ref, computed } from 'vue'
import { featured, githubProfile, otherWorks, posts, seriesList } from '../data/content'
import AiWorkflowPanel from '../components/AiWorkflowPanel.vue'
import ProjectCarousel from '../components/ProjectCarousel.vue'
import WorkQr from '../components/WorkQr.vue'

const articleTags = [...new Set(posts.map((p) => p.tag))]
const activeTag = ref('全部')
const filteredPosts = computed(() =>
  activeTag.value === '全部' ? posts : posts.filter((p) => p.tag === activeTag.value),
)
</script>

<template>
  <main>
    <!-- ═══════════════ 页头 ═══════════════ -->
    <header class="relative overflow-hidden px-5 py-20 md:px-8 md:py-28">
      <div
        class="glow-orb animate-pulse-glow left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
        style="width: 480px; height: 480px; opacity: 0.16"
      />

      <div class="relative mx-auto max-w-3xl text-center">
        <p class="eyebrow">写作 / WRITING</p>
        <h1 class="mt-3 text-4xl font-black tracking-tight md:text-5xl">
          我写的<span class="gradient-text">东西</span>
        </h1>
        <p class="mx-auto mt-5 max-w-xl leading-relaxed text-dim">
          自己做过的东西，读过的东西，以及一些当时没想清楚的地方。
        </p>
      </div>
    </header>

    <!-- ═══════════════ 作品详情 ═══════════════ -->
    <section id="works" class="border-t border-line bg-bg-soft px-5 py-20 md:px-8 md:py-24">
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

    <!-- ═══════════════ 系列 ═══════════════ -->
    <section class="px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-6xl">
        <p class="eyebrow text-center">系列 / SERIES</p>
        <h2 class="mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">系列教程</h2>

        <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <router-link
            v-for="s in seriesList"
            :key="s.route"
            :to="s.route"
            class="card card-hover group flex flex-col overflow-hidden"
          >
            <div class="h-1 bg-gradient-to-r from-accent to-accent-2" />
            <div class="flex flex-1 flex-col p-6">
              <span class="gradient-text text-3xl font-black tracking-tight">{{ s.code }}</span>
              <h3 class="mt-3 text-lg font-bold tracking-tight transition-colors group-hover:text-accent">
                {{ s.title }}
              </h3>
              <p class="mt-2 flex-1 text-sm leading-relaxed text-dim">{{ s.desc }}</p>

              <div v-if="s.chapterCount" class="mt-5">
                <div class="flex items-center justify-between text-xs text-faint">
                  <span>进度</span>
                  <span>{{ s.doneCount }} / {{ s.chapterCount }}</span>
                </div>
                <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-bg-soft">
                  <div
                    class="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                    :style="{
                      width: `${((s.doneCount ?? 0) / (s.chapterCount ?? 1)) * 100}%`,
                    }"
                  />
                </div>
              </div>

              <span
                v-else
                class="mt-5 w-fit rounded-full border border-line bg-bg-soft px-2.5 py-1 text-xs text-faint"
              >
                {{ s.badge }}
              </span>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- ═══════════════ 随笔 ═══════════════ -->
    <section class="border-t border-line bg-bg-soft px-5 py-20 md:px-8 md:py-24">
      <div class="mx-auto max-w-6xl">
        <p class="eyebrow text-center">随笔 / NOTES</p>
        <h2 class="mt-2 text-center text-3xl font-black tracking-tight md:text-4xl">随笔记</h2>

        <div class="mt-8 flex flex-wrap justify-center gap-2">
          <button
            v-for="t in ['全部', ...articleTags]"
            :key="t"
            type="button"
            class="cursor-pointer rounded-full border px-4 py-1.5 text-sm transition-colors"
            :class="
              activeTag === t
                ? 'accent-soft font-medium text-accent'
                : 'border-line bg-card text-dim hover:text-ink'
            "
            @click="activeTag = t"
          >
            {{ t }}
          </button>
        </div>

        <div class="mt-10 grid gap-4 md:grid-cols-2">
          <article v-for="post in filteredPosts" :key="post.title" class="card card-hover p-6">
            <div class="flex items-start justify-between gap-4">
              <h3 class="font-bold leading-snug tracking-tight">{{ post.title }}</h3>
              <span
                class="shrink-0 rounded-full border border-accent-line bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent"
              >
                {{ post.tag }}
              </span>
            </div>
            <p class="mt-3 text-sm leading-relaxed text-dim">{{ post.excerpt }}</p>
            <p class="mt-4 text-xs text-faint">{{ post.date }}</p>
          </article>
        </div>

        <p v-if="filteredPosts.length === 0" class="py-16 text-center text-dim">
          该分类下还没有文章
        </p>
      </div>
    </section>
  </main>
</template>
