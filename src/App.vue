<script setup lang="ts">
</script>

<template>
  <router-view />
</template>

<style>
body {
  margin: 0;
  min-height: 100vh;
  /* Фон берётся из текущей DiaryLayout через CSS-переменную --color-bg.
     Если тема не определяет bg, fallback: bgDeep (тёмные темы вроде ziraela)
     → parchment (#f5f0e8). Так DrowBackground / GothicBackground /
     ForestBackground не «просвечивают» мимо карточки дневника. */
  background: var(--color-bg, var(--color-bgDeep, #f5f0e8));
  font-family: "Ink Free", "Segoe Print", "Caveat", "Bad Script", cursive;
  color: #2c2c2c;
}
</style>