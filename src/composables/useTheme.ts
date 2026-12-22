import { ref, computed, watch } from 'vue'

/**
 * 主题：强调色 × 明暗，两者都由 <html> 上的 data-accent / data-mode 驱动，
 * CSS 变量在 src/style.css 里定义。
 *
 * 首屏由 index.html 里的内联脚本先写一次（防闪烁），这里负责后续切换。
 * 两处的取值逻辑必须保持一致 —— 改动时两边一起改。
 */

export const ACCENTS = [
  { id: 'blue', label: '蓝', color: '#3b82f6' },
  { id: 'violet', label: '紫', color: '#8b5cf6' },
  { id: 'orange', label: '橙', color: '#f97316' },
  { id: 'green', label: '绿', color: '#10b981' },
  { id: 'rose', label: '玫红', color: '#f43f5e' },
] as const

export const MODES = [
  { id: 'light', label: '浅色' },
  { id: 'dark', label: '深色' },
  { id: 'system', label: '跟随系统' },
] as const

export type AccentId = (typeof ACCENTS)[number]['id']
export type ModePref = (typeof MODES)[number]['id']
export type ResolvedMode = 'light' | 'dark'

const ACCENT_KEY = 'zr-blog::accent'
const MODE_KEY = 'zr-blog::mode'

/* 与 index.html 的 theme-color 保持一致 */
const THEME_COLOR: Record<ResolvedMode, string> = {
  light: '#ffffff',
  dark: '#08080f',
}

function readAccent(): AccentId {
  try {
    const v = localStorage.getItem(ACCENT_KEY)
    if (ACCENTS.some((a) => a.id === v)) return v as AccentId
  } catch {
    /* 隐私模式读不到，用默认值 */
  }
  return 'blue'
}

function readMode(): ModePref {
  try {
    const v = localStorage.getItem(MODE_KEY)
    if (v === 'light' || v === 'dark' || v === 'system') return v
  } catch {
    /* 隐私模式读不到，用默认值 */
  }
  return 'system'
}

/* ---------- 模块级单例：全站共享同一份状态 ---------- */
const accent = ref<AccentId>(readAccent())
const modePref = ref<ModePref>(readMode())

const systemDark = ref(
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)').matches
    : false,
)

const resolvedMode = computed<ResolvedMode>(() =>
  modePref.value === 'system' ? (systemDark.value ? 'dark' : 'light') : modePref.value,
)

function applyToDom() {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.setAttribute('data-accent', accent.value)
  root.setAttribute('data-mode', resolvedMode.value)

  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', THEME_COLOR[resolvedMode.value])
}

watch(
  [accent, modePref, resolvedMode],
  () => {
    if (typeof window === 'undefined') return
    applyToDom()
    try {
      localStorage.setItem(ACCENT_KEY, accent.value)
      localStorage.setItem(MODE_KEY, modePref.value)
    } catch {
      /* 写不进去就算了，不影响本次会话 */
    }
  },
  { immediate: true },
)

/* 跟随系统时，系统切换要实时反映 */
if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    systemDark.value = e.matches
  })
}

export function useTheme() {
  return {
    accents: ACCENTS,
    modes: MODES,
    accent,
    modePref,
    resolvedMode,
    setAccent: (id: AccentId) => {
      accent.value = id
    },
    setMode: (id: ModePref) => {
      modePref.value = id
    },
  }
}
