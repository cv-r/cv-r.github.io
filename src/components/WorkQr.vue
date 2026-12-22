<script setup lang="ts">
import { ref } from 'vue'
import ChangeImage from 'mapping-image-multi-function'

/**
 * 作品区的二维码卡片：练己 H5 版本、小程序太阳码、GitHub 主页共用。
 * 二维码始终放在白底上，深色模式下也能正常扫。
 *
 * 「保存二维码」走 mapping-image-multi-function：把打包后的二维码图片地址
 * 在浏览器里画到 Canvas 上，导出 480×480 的 PNG data-URI 再触发下载 ——
 * 手机上不必截屏，直接存一张清晰的二维码图片。
 *
 * `href` 可省略：小程序太阳码没有可点击的 URL，只展示和保存。
 */
const props = defineProps<{
  image: string
  alt: string
  label: string
  note: string
  href?: string
  filename: string
}>()

const saving = ref(false)

/** PNG 体积小、扫码清晰，尺寸按 480px 导出（约 4.8cm 打印也够） */
const QR_EXPORT_SIZE = 480

function saveQr() {
  if (saving.value) return
  saving.value = true

  // 依赖内部加载失败只 console.error，不会回调 —— 给一个超时把按钮恢复
  const resetTimer = window.setTimeout(() => {
    saving.value = false
  }, 5000)

  const converter = new ChangeImage({ type: 'image/png', quality: 1 })
  converter.imageUrlToBase64({
    src: props.image,
    width: QR_EXPORT_SIZE,
    height: QR_EXPORT_SIZE,
    type: 'image/png',
    callback: (base64) => {
      window.clearTimeout(resetTimer)
      const link = document.createElement('a')
      link.href = base64
      link.download = `${props.filename}.png`
      document.body.appendChild(link)
      link.click()
      link.remove()
      saving.value = false
    },
  })
}
</script>

<template>
  <div class="card card-hover flex items-center gap-4 p-4">
    <a
      v-if="href"
      :href="href"
      target="_blank"
      rel="noopener noreferrer"
      class="shrink-0 rounded-xl bg-white p-2"
      :aria-label="label"
    >
      <img :src="image" :alt="alt" class="h-24 w-24" />
    </a>
    <div v-else class="shrink-0 rounded-xl bg-white p-2">
      <img :src="image" :alt="alt" class="h-24 w-24" />
    </div>
    <div class="min-w-0">
      <a
        v-if="href"
        :href="href"
        target="_blank"
        rel="noopener noreferrer"
        class="block font-bold tracking-tight hover:text-accent"
      >
        {{ label }}
      </a>
      <p v-else class="font-bold tracking-tight">{{ label }}</p>
      <p class="mt-1 text-sm leading-relaxed text-dim">{{ note }}</p>
      <button
        type="button"
        class="mt-3 cursor-pointer rounded-full border border-line bg-bg-soft px-3 py-1 text-xs font-medium text-dim transition-colors hover:border-accent-line hover:text-accent disabled:cursor-default disabled:opacity-60"
        :disabled="saving"
        @click="saveQr"
      >
        {{ saving ? '生成中…' : '保存二维码 PNG' }}
      </button>
    </div>
  </div>
</template>
