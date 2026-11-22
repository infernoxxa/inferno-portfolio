<script setup lang="ts">
import { useTheme } from '../composables/useTheme'

const { fogState } = useTheme()
</script>

<template>
  <div v-if="fogState" :key="fogState.key" class="theme-fog" :class="`to-${fogState.to}`" aria-hidden="true">
    <div class="fog-body">
      <svg class="fog-defs" aria-hidden="true" focusable="false">
        <defs>
          <filter id="fog-edge-a" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.005 0.009" numOctaves="4" seed="9" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="185" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="fog-edge-b" x="-30%" y="-20%" width="160%" height="140%" color-interpolation-filters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.008 0.014" numOctaves="3" seed="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="150" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <div class="fog-layer fog-core"></div>
      <div class="fog-layer fog-a"></div>
      <div class="fog-layer fog-b"></div>
    </div>
  </div>
</template>
