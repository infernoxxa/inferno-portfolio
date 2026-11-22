<script setup lang="ts">
import { ref } from 'vue'
import { beginThemeSweep, currentTheme } from '../composables/useTheme'

// 图标由 data-icon 驱动：点击的瞬间就开始转，不等雾把屏幕盖住。
// 首次渲染取当前主题，服务端没有 document，会渲染成太阳，客户端随后对齐。
const icon = ref<'sun' | 'moon'>(currentTheme() === 'dark' ? 'moon' : 'sun')

function toggle() {
  const next = beginThemeSweep()
  if (!next) return
  icon.value = next === 'dark' ? 'moon' : 'sun'
}
</script>

<template>
  <button class="theme-toggle" type="button" :data-icon="icon" aria-label="切换深浅主题" title="切换深浅主题" @click="toggle">
    <svg class="theme-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <g class="icon-sun">
        <circle cx="12" cy="12" r="4.1" />
        <path d="M12 1.9v2.3M12 19.8v2.3M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M1.9 12h2.3M19.8 12h2.3M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
      </g>
      <g class="icon-moon">
        <path d="M20.5 14.6A8.7 8.7 0 0 1 9.4 3.5 8.7 8.7 0 1 0 20.5 14.6Z" />
      </g>
    </svg>
  </button>
</template>
