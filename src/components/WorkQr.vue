<script setup lang="ts">
/**
 * 作品区的二维码卡片：练己 H5 版本、GitHub 主页共用。
 * 二维码始终放在白底上，深色模式下也能正常扫。
 */
defineProps<{
  image: string
  alt: string
  label: string
  note: string
  href: string
}>()
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="card card-hover flex items-center gap-4 p-4"
  >
    <span class="shrink-0 rounded-xl bg-white p-2">
      <img :src="image" :alt="alt" class="h-24 w-24" />
    </span>
    <span class="min-w-0">
      <span class="block font-bold tracking-tight">{{ label }}</span>
      <span class="mt-1 block text-sm leading-relaxed text-dim">{{ note }}</span>
    </span>
  </a>
</template>
