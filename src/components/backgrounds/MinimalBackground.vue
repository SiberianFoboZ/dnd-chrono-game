<template>
  <!-- `data-intended-bg` ставит DiaryLayout, когда эта страница должна использовать Minimal.
       Глобальный CSS-страховка в tailwind.css делает .minimal-bg прозрачным, если этот
       атрибут ОТСУТСТВУЕТ — так лишний MinimalBackground не «просвечивает» на /el и др. -->
  <div v-bind="$attrs" class="minimal-bg" aria-hidden="true"></div>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })
</script>

<style scoped>
.minimal-bg {
  position: absolute;
  inset: 0;
  z-index: -10;
  background: #f5f0e8;
  pointer-events: none;
}
</style>
