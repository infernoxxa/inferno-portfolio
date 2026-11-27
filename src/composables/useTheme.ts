export type Theme = 'light' | 'dark'

/** 与 theme-init.js 共用同一个键，首屏才能在绘制前定好主题 */
export const THEME_STORAGE_KEY = 'inferno-theme'

/** 上一次雾扫完成前忽略重复点击，避免打断正在播放的转场 */
let sweeping = false

export function currentTheme(): Theme {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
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

type TransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> }
}

/**
 * 换主题。
 *
 * 支持 View Transitions 时：浏览器先把当前页面拍成一张快照，再执行 update 换成新主题、
 * 拍第二张，然后由 CSS 里的遮罩动画把新快照从右往左揭开 —— 雾的前沿走到哪里，
 * 哪里才是新主题；雾没到的地方仍是旧主题，全程可见。动画结束时两张快照直接移除，
 * 底下的 DOM 早已是新主题，所以没有第二次重绘。
 *
 * 不支持时直接换色，不做动画，也不退回"整屏盖住再换"的老做法。
 *
 * 返回目标主题；返回 null 表示上一段雾还在跑，调用方据此忽略这次点击。
 * 这里刻意不读 prefers-reduced-motion：雾是站点主题转场的本体，产品上要求始终播放。
 */
export function beginThemeSweep(): Theme | null {
  if (typeof document === 'undefined') return null
  if (sweeping) return null

  const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark'
  const doc = document as TransitionDocument

  if (typeof doc.startViewTransition !== 'function') {
    applyTheme(next)
    return next
  }

  const transition = doc.startViewTransition(() => applyTheme(next))
  sweeping = true
  const unlock = () => { sweeping = false }
  void transition.finished.then(unlock, unlock)
  return next
}
