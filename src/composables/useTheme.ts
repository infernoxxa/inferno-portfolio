import { ref } from 'vue'

export type Theme = 'light' | 'dark'

/** 与 index.html 里的内联脚本共用同一个键，首屏才能在绘制前定好主题 */
export const THEME_STORAGE_KEY = 'inferno-theme'

/** 雾完全盖住视口的时刻：落在 CSS 动画 54%~64% 的覆盖区间内 */
const FOG_COVER_MS = 600
/** 整段扫过动画的时长，必须与 .theme-fog 的 animation-duration 一致 */
const FOG_DURATION_MS = 1020

const isSweeping = ref(false)
const fogState = ref<{ to: Theme; key: number } | null>(null)
let sweepSeq = 0

export function currentTheme(): Theme {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function applyTheme(next: Theme): void {
  if (typeof document === 'undefined') return
  document.documentElement.dataset.theme = next
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (meta) meta.content = next === 'dark' ? '#11424e' : '#ffffff'
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next)
  } catch {
    /* 隐私模式下写入会抛错，忽略即可 */
  }
}

async function runSweep(next: Theme): Promise<void> {
  // 雾盖满的瞬间才换主题，否则会在边缘露出半截旧色
  await sleep(FOG_COVER_MS)
  applyTheme(next)
  await sleep(Math.max(0, FOG_DURATION_MS - FOG_COVER_MS))
  fogState.value = null
  isSweeping.value = false
}

/**
 * 同步返回目标主题，动画在后台跑。
 * 返回 null 表示正在切换中，调用方据此忽略重复点击。
 */
export function beginThemeSweep(): Theme | null {
  if (isSweeping.value) return null
  const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark'

  if (prefersReducedMotion()) {
    applyTheme(next)
    return next
  }

  isSweeping.value = true
  fogState.value = { to: next, key: ++sweepSeq }
  void runSweep(next)
  return next
}

export function useTheme() {
  return { isSweeping, fogState }
}
