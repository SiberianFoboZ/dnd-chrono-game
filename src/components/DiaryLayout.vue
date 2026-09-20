<script setup lang="ts">
import { useTheme } from "@/composables/useTheme";
import { getTheme } from "@/themes";
import type { ThemeKey } from "@/types/character";
import { computed } from "vue";
import BookBackground from "./backgrounds/BookBackground.vue";
import DrowBackground from "./backgrounds/DrowBackground.vue";
import ForestBackground from "./backgrounds/ForestBackground.vue";
import GothicBackground from "./backgrounds/GothicBackground.vue";
import MinimalBackground from "./backgrounds/MinimalBackground.vue";
import ParchmentBackground from "./backgrounds/ParchmentBackground.vue";

const props = defineProps<{ themeKey: ThemeKey }>();

useTheme(() => props.themeKey);

const theme = computed(() => getTheme(props.themeKey));

// Явный флаг: какие фоны рендерить. Minimal — только для «голых» тем (Artur/Barani/Malbrin/Irena
// и любых неизвестных, чтобы ничего не сломалось). Раньше использовался v-else на MinimalBackground,
// но если v-if/v-else-if по какой-то причине ошибочно срабатывали (например, из-за HMR-кеша,
// устаревшего бандла или темы, чей background не входит в enum), светлый #f5f0e8 фон
// просвечивал поверх тёмного — баг, замеченный 2026-09-20.
const showParchment = computed(() => theme.value.background === "parchment");
const showGothic = computed(() => theme.value.background === "gothic");
const showBook = computed(() => theme.value.background === "book");
const showForest = computed(() => theme.value.background === "forest");
const showDrow = computed(() => theme.value.background === "drow");
const showMinimal = computed(
  () =>
    theme.value.background === "minimal" ||
    (!showParchment.value &&
      !showGothic.value &&
      !showBook.value &&
      !showForest.value &&
      !showDrow.value)
);

const pageClass = computed(() => {
  const k = props.themeKey;
  return k === "barandur" || k === "malbrin" || k === "irena"
    ? "diary-page-minimal"
    : `diary-page-${k}`;
});
</script>

<template>
  <div class="diary-layout" :style="{ fontFamily: theme.fontFamily }">
    <ParchmentBackground v-if="showParchment" />
    <GothicBackground v-else-if="showGothic" />
    <BookBackground v-else-if="showBook" />
    <ForestBackground v-else-if="showForest" />
    <DrowBackground v-else-if="showDrow" />
    <MinimalBackground v-else-if="showMinimal" data-intended-bg="true" />

    <main class="diary-layout__main" :class="pageClass">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.diary-layout {
  position: relative;
  min-height: 100vh;
  isolation: isolate;
  /* Фон страницы — из темы (--color-bg). Это покрывает всю высоту контента,
     а не только viewport, чтобы при скролле не было светлых полос. */
  background: var(--color-bg, transparent);
}

.diary-layout__main {
  position: relative;
  z-index: 1;
  margin-left: auto;
  margin-right: auto;
  max-width: 794px; /* A4 safety net — на случай если Tailwind класс diary-page-* не подхватится */
  width: 100%;
}
</style>
