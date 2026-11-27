// 在样式表加载前恢复主题，同源脚本可在正式站的 CSP 下执行。
;(function () {
  let theme = 'light'
  try {
    if (localStorage.getItem('inferno-theme') === 'dark') theme = 'dark'
  } catch {
    // 浏览器禁用站点存储时使用默认主题。
  }
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#11424e' : '#ffffff'
})()
