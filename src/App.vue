<script setup>
import { RouterView } from "vue-router";
import MainMenu from "@/components/MainMenu.vue";
</script>

<template>
  <main-menu></main-menu>
  <RouterView v-slot="{ Component, route }">
    <Transition name="page" mode="out-in">
      <component :is="Component" :key="route.name" />
    </Transition>
  </RouterView>
</template>

<style>
:root {
  --lm-bg: #f6f8fc;
  --lm-surface: rgba(255, 255, 255, 0.72);
  --lm-surface-strong: rgba(255, 255, 255, 0.92);
  --lm-border: rgba(15, 23, 42, 0.1);
  --lm-text: #0f172a;
  --lm-text-muted: #475569;
  --lm-accent: #0ea5e9;
  --lm-accent-2: #6366f1;
  --lm-radius-sm: 10px;
  --lm-radius-md: 16px;
  --lm-radius-pill: 999px;
  --lm-shadow-soft: 0 10px 30px rgba(15, 23, 42, 0.08);
  --lm-font-sans:
    "Inter", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont,
    "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC",
    sans-serif;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  min-height: 100vh;
  font-family: var(--lm-font-sans);
  line-height: 1.5;
  color: var(--lm-text);
  background: var(--lm-bg);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

button,
input,
select,
textarea {
  font: inherit;
}

a {
  color: inherit;
}

::selection {
  background: rgba(14, 165, 233, 0.24);
}

.page-enter-active,
.page-leave-active {
  transition:
    opacity 0.28s ease,
    transform 0.28s cubic-bezier(0.2, 0.8, 0.2, 1);
  will-change: opacity, transform;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .page-enter-active,
  .page-leave-active {
    transition-duration: 0.01ms;
  }

  .page-enter-from,
  .page-leave-to {
    transform: none;
  }
}
</style>
