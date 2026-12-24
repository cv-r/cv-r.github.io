<script setup lang="ts">
/**
 * 算法刷题 —— 滑动窗口。
 *
 * 题目路线参考 LeetCode 用户「灵茶山艾府（0x3f）」的公开题单，
 * 页脚有原帖链接。这里只挑每个小节的代表题，完整题单请走原帖。
 */

interface Problem {
  id: number
  name: string
  /** LeetCode 的 URL slug */
  slug: string
  score?: number
  vip?: boolean
}

interface Section {
  no: string
  title: string
  note?: string
  /** 只列小节名、暂不展开题目的，用这个 */
  outlineOnly?: boolean
  problems?: Problem[]
}

const SOURCE_URL =
  'https://leetcode.cn/discuss/post/3578981/ti-dan-hua-dong-chuang-kou-ding-chang-bu-rzz7/'

const SECTIONS: Section[] = [
  {
    no: '§1.1',
    title: '定长滑动窗口 · 基础',
    note: '定长滑窗的通用套路：右指针进、左指针出，窗口长度固定为 k，每步只做 O(1) 的增量更新。',
    problems: [
      { id: 1456, name: '定长子串中元音的最大数目', slug: 'maximum-number-of-vowels-in-a-substring-of-given-length', score: 1263 },
      { id: 643, name: '子数组最大平均数 I', slug: 'maximum-average-subarray-i' },
      { id: 1343, name: '大小为 K 且平均值大于等于阈值的子数组数目', slug: 'number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold', score: 1317 },
      { id: 2090, name: '半径为 k 的子数组平均值', slug: 'k-radius-subarray-averages', score: 1358 },
      { id: 2379, name: '得到 K 个黑块的最少涂色次数', slug: 'minimum-recolors-to-get-k-consecutive-black-blocks', score: 1360 },
      { id: 2841, name: '几乎唯一子数组的最大和', slug: 'maximum-sum-of-almost-unique-subarray', score: 1546 },
      { id: 2461, name: '长度为 K 子数组中的最大和', slug: 'maximum-sum-of-distinct-subarrays-with-length-k', score: 1553 },
      { id: 1423, name: '可获得的最大点数', slug: 'maximum-points-you-can-obtain-from-cards', score: 1574 },
    ],
  },
  {
    no: '§1.2',
    title: '定长滑动窗口 · 进阶（选做）',
    note: '窗口里的信息不再是简单求和，换成哈希表计数或频率数组来维护。',
    problems: [
      { id: 1052, name: '爱生气的书店老板', slug: 'grumpy-bookstore-owner', score: 1418 },
      { id: 1297, name: '子串的最大出现次数', slug: 'maximum-number-of-occurrences-of-a-substring', score: 1748 },
      { id: 567, name: '字符串的排列', slug: 'permutation-in-string' },
      { id: 438, name: '找到字符串中所有字母异位词', slug: 'find-all-anagrams-in-a-string' },
      { id: 30, name: '串联所有单词的子串', slug: 'substring-with-concatenation-of-all-words' },
    ],
  },
  {
    no: '§2.1',
    title: '不定长滑动窗口 · 求最长 / 最大',
    note: '右指针一直走，窗口不合法时收缩左指针。窗口相当于一个队列。',
    problems: [
      { id: 3, name: '无重复字符的最长子串', slug: 'longest-substring-without-repeating-characters' },
      { id: 3090, name: '每个字符最多出现两次的最长子字符串', slug: 'maximum-length-substring-with-two-occurrences', score: 1329 },
      { id: 1493, name: '删掉一个元素以后全为 1 的最长子数组', slug: 'longest-subarray-of-1s-after-deleting-one-element', score: 1423 },
      { id: 1208, name: '尽可能使字符串相等', slug: 'get-equal-substrings-within-budget', score: 1497 },
      { id: 904, name: '水果成篮', slug: 'fruit-into-baskets', score: 1516 },
      { id: 1695, name: '删除子数组的最大得分', slug: 'maximum-erasure-value', score: 1529 },
    ],
  },
  { no: '§2.2', title: '不定长滑动窗口 · 求最短 / 最小', outlineOnly: true },
  { no: '§2.3', title: '不定长滑动窗口 · 求子数组个数', outlineOnly: true },
  { no: '§2.4', title: '不定长滑动窗口 · 其他（选做）', outlineOnly: true },
]

function url(p: Problem) {
  return `https://leetcode.cn/problems/${p.slug}/`
}
</script>

<template>
  <main>
    <!-- ═══════════════ 页头 ═══════════════ -->
    <header class="relative overflow-hidden px-5 py-16 md:px-8 md:py-20">
      <div
        class="glow-orb animate-pulse-glow left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
        style="width: 440px; height: 440px; opacity: 0.16"
      />

      <div class="relative mx-auto max-w-3xl">
        <router-link
          to="/blog"
          class="inline-flex items-center gap-1.5 text-sm text-dim transition-colors hover:text-accent"
        >
          ← 返回博客
        </router-link>

        <div class="mt-8 text-center">
          <p class="eyebrow">系列 / SERIES</p>
          <p class="gradient-text mt-2 text-5xl font-black tracking-tight">ALGO</p>
          <h1 class="mt-3 text-2xl font-black tracking-tight md:text-3xl">算法刷题</h1>
          <p class="mt-3 text-dim">按题型刷，从滑动窗口开始</p>
          <p class="mx-auto mt-5 max-w-2xl leading-relaxed text-dim">
            先记住套路，再按套路刷题。滑动窗口的关键是「窗口里维护什么」，剩下的都是左右指针的移动时机。
          </p>
        </div>
      </div>
    </header>

    <!-- ═══════════════ 题单 ═══════════════ -->
    <section class="border-t border-line bg-bg-soft/50 px-5 py-16 md:px-8 md:py-20">
      <div class="mx-auto max-w-4xl space-y-5">
        <article v-for="s in SECTIONS" :key="s.no" class="card p-6">
          <div class="flex flex-wrap items-baseline gap-3">
            <span class="rounded-lg bg-accent px-2.5 py-1 text-xs font-bold text-white">
              {{ s.no }}
            </span>
            <h2 class="text-lg font-bold tracking-tight">{{ s.title }}</h2>
          </div>

          <p v-if="s.note" class="mt-3 text-sm leading-relaxed text-dim">{{ s.note }}</p>

          <ul v-if="s.problems" class="mt-5 grid gap-2 sm:grid-cols-2">
            <li v-for="p in s.problems" :key="p.id">
              <a
                :href="url(p)"
                target="_blank"
                rel="noopener noreferrer"
                class="group flex items-center gap-2.5 rounded-xl border border-line bg-bg-soft px-3.5 py-2.5 text-sm transition-colors hover:border-accent-line"
              >
                <span class="shrink-0 font-mono text-xs text-faint">{{ p.id }}</span>
                <span class="min-w-0 flex-1 truncate transition-colors group-hover:text-accent">
                  {{ p.name }}
                </span>
                <span
                  v-if="p.score"
                  class="shrink-0 rounded-md border border-line bg-card px-1.5 py-0.5 text-[11px] text-faint"
                >
                  {{ p.score }}
                </span>
              </a>
            </li>
          </ul>

          <p
            v-else
            class="mt-4 rounded-xl border border-dashed border-line px-4 py-3 text-sm text-faint"
          >
            这一小节的题目先去原题单里刷，完整列表见下方链接。
          </p>
        </article>
      </div>
    </section>

    <!-- ═══════════════ 来源 ═══════════════ -->
    <section class="px-5 py-14 md:px-8 md:py-16">
      <div class="mx-auto max-w-4xl">
        <div class="accent-soft rounded-2xl p-6">
          <p class="text-sm font-bold text-accent">题单来源</p>
          <p class="mt-2 text-sm leading-relaxed text-dim">
            题目路线整理自 LeetCode 用户「灵茶山艾府（0x3f）」的公开题单。这里只挑了每个小节的代表题，
            完整题目、难度分和题解请直接看原帖。
          </p>
          <a
            :href="SOURCE_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_var(--accent)] transition hover:brightness-110"
          >
            打开完整题单 ↗
          </a>
        </div>
      </div>
    </section>
  </main>
</template>
