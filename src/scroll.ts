// 章节定位与目录高亮都以吸顶导航的底边为准。
export function siteHeaderBottom(): number {
  return document.querySelector<HTMLElement>('.site-header')?.getBoundingClientRect().bottom || 0
}

export function articleHeadingPosition(heading: HTMLElement) {
  return { top: Math.max(0, window.scrollY + heading.getBoundingClientRect().top - siteHeaderBottom()), behavior: 'instant' as const }
}
