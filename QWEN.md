# QWEN.md — Хроники отряда (dnd-chrono-game)

> **Актуально по состоянию на 2026-09-20.** Миграция на Vue 3 + Vite + TypeScript + Tailwind **завершена** (включая Фазу 8 — перенос в корень). Рефакторинг Artur/Aza/El на «main-обёртку + файлы глав» применён к Artur и Aza (коммит `89ac073`); для **Эла выбран другой формат — одна `ElMainPage.vue` с табличным layout (48 эпизодов)** (коммиты `14e850d`+`24a9881`). Тема Эла **реализована как «Drow Noir»** (фиолетово-индиго палитра, `DrowBackground`, IBM Plex Sans + Cormorant SC + JetBrains Mono через Google Fonts, фиолетовое свечение картинок через `mix-blend-mode: screen` + `filter: grayscale`, угловые карточки эпизодов через `clip-path`). Audio-card Азы с sonata.mp3 вынесена в `src/components/AzaAudioCard.vue`, рендерится в `AzaChapter20` (глава «Валлаки») на исходной позиции. **Правило: визуальную проверку всегда запрашивать у пользователя** — см. раздел «Рабочие правила» ниже.

## Обзор проекта

**Летопись D&D-кампании** в виде дневников шести персонажей отряда, входящего в туман Баровии. Каждый персонаж ведёт свой собственный дневник с уникальным визуальным стилем (шрифт, палитра, орнаменты, эффекты бумаги).

- **Тип:** Контентный (творческий писательский проект).
- **Стек:** **Vue 3 + Vite + TypeScript (strict) + Tailwind v3.4**, деплой как статика на GitHub Pages.
- **Язык:** Русский (`<html lang="ru">` на всех страницах, включая имена файлов, комментарии в CSS и текст).
- **Хостинг:** **GitHub Pages** (репозиторий `SiberianFoboZ/dnd-chrono-game`, ветка `master`).
- **Repo URL:** `github.com:SiberianFoboZ/dnd-chrono-game.git`
- **Путь в файловой системе:** `C:\Users\vk241\.github\dnd-chrono-game\`
- **Сайт:** `https://siberianfoboz.github.io/dnd-chrono-game/`

## Состояние миграции

Миграция с inline-HTML (по одному `.html` на персонажа) на Vue SPA **полностью завершена**. Детальный план — в `MIGRATION_PLAN_V1.MD` (источник истины по архитектурным решениям).

| Фаза | Содержание | Статус |
|---|---|---|
| 1 | Инициализация Vite-проекта | ✅ |
| 2 | Базовая инфраструктура (router, types, characters) | ✅ |
| 3 | Дизайн-система (themes, `useTheme`, CSS-эффекты) | ✅ |
| 4 | Переиспользуемые компоненты (DiaryLayout, Chapter, Paragraph, Image, Backgrounds) | ✅ |
| 5.1 | Миграция Артура | ✅ |
| 5.2 | Миграция Азы | ✅ |
| 5.3 | Миграция Эла | ✅ |
| 5.4 | Миграция Зираэллы | ✅ |
| 5.5 | Заглушки Барандура + Малбрина | ✅ |
| 5.6 | HomePage (главное меню) | ✅ |
| 7 | GitHub Actions + 404.html | ✅ |
| 8 | Удаление старой статики + перенос в корень | ✅ (192b2cd) |

## Структура каталога

```
C:\Users\vk241\.github\dnd-chrono-game\
├── .gitignore              # Qwen workspace, *.bak, node_modules/, dist/, *.tsbuildinfo
├── index.html              # Vite-шаблон (<div id="app"></div>) + SPA restoration script
├── package.json            # name: "dnd-chrono-game-web"
├── package-lock.json
├── vite.config.ts          # base: '/dnd-chrono-game/', outDir: dist, alias @ → src/
├── tailwind.config.ts      # Палитры 4 персонажей + safelist diary-page-*
├── postcss.config.js       # Tailwind + Autoprefixer
├── tsconfig.json           # References → app + node
├── tsconfig.app.json       # strict, paths @/* → src/*
├── tsconfig.node.json
├── MIGRATION_PLAN_V1.MD    # План миграции (источник истины по архитектуре)
├── QWEN.md                 # Этот файл
│
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions → Pages (Node 24, FORCE_JAVASCRIPT_ACTIONS_TO_NODE24)
│
├── scripts/
│   ├── copy-404.cjs                # Постбилд: генерирует dist/404.html (SPA fallback)
│   ├── split-pages-by-chapter.cjs  # Сплиттер ArturPage/AzaPage → main + chapters (для ре-генерации)
│   ├── verify-chapter-balance.cjs  # Проверка баланса <div>/</div> во всех главах
│   └── rename-el-images.cjs        # Одноразовая утилита: переименование image<N>.<ext> → Image<N>-<part>.png
│
├── public/                 # Копируется 1:1 в dist/
│   ├── fonts/              # 4 шрифта (GreatVibes, Comforter, Agretta, ofont_ru_Corinthia)
│   └── images/
│       ├── artur/          # 16 файлов: 13 jpeg (русские имена с подчёркиваниями: 01_деревня.jpeg … 14_две_могилы.jpeg; 06_портрет_32_года удалён как сирота) + 3 Irena_*.jpg (Ирина в Валлаки)
│       ├── aza/            # 16 jpg (1.jpg … 16.jpg) + UUID-артефакт 2DD617AE-…jpg
│       ├── el/             # 57 файлов в формате Image<N>-<part>.png (Image1.png … Image47.png, Image9-rotate90.png, Image42-rotate90.png) + 14 частей для много-картиночных эпизодов (Image20-1/2/3, Image22-1/2/3, Image34-1/2/3, Image38-1..5)
│       ├── irena/          # заглушка (персонаж не имеет иллюстраций)
│       └── ziraela/        # 4 файла
│
├── src/
│   ├── main.ts             # createApp + router + mount('#app')
│   ├── App.vue             # <router-view />
│   │
│   ├── router/index.ts     # 7 маршрутов + redirect 404
│   │
│   ├── types/character.ts  # Character, Status, ThemeKey
│   ├── data/characters.ts  # Реестр 6 персонажей
│   │
│   ├── themes/
│   │   ├── index.ts        # Theme type + getTheme(slug)
│   │   ├── artur.ts        # parchment, "Ink Free..."
│   │   ├── aza.ts          # gothic, "Corinthia"
│   │   ├── el.ts           # Drow Noir: фиолетово-индиго палитра, IBM Plex Sans body, background: "drow" → DrowBackground, display: "ElComforter" → "ElGreatVibes" → "Cormorant SC" → cursive
│   │   ├── irena.ts        # minimal (регистрация)
│   │   ├── ziraela.ts      # forest, "Agretta"
│   │   ├── barandur.ts     # minimal
│   │   └── malbrin.ts      # minimal
│   │
│   ├── composables/useTheme.ts   # CSS-переменные на <html>
│   │
│   ├── components/
│   │   ├── DiaryLayout.vue        # themeKey + Background-компонент + слот
│   │   ├── DiaryChapter.vue       # <h2> + ::before/::after орнаменты
│   │   ├── DiaryParagraph.vue     # text-indent + drop-cap
│   │   ├── DiaryImage.vue         # img + caption (left/right/none)
│   │   ├── ImageCaption.vue       # <p class="image-caption">
│   │   ├── DiaryFooter.vue        # «Запись обрывается...»
│   │   ├── AzaAudioCard.vue       # Интерактивная карточка с sonata.mp3 (логика + разметка + стили)
│   │   └── backgrounds/
│   │       ├── ParchmentBackground.vue   # светлая бумага
│   │       ├── GothicBackground.vue      # тёмная готика + звёздная пыль
│   │       ├── BookBackground.vue        # старая книга + пожелтение
│   │       ├── ForestBackground.vue      # лес + луна + звёзды
│   │       ├── DrowBackground.vue        # Drow Noir: многослойный фон подземья — градиент + 3 слоя мерцающих звёзд + 9 магических огоньков с пульсацией + 2 плавающих тумана + сталактиты сверху (SVG) + 2 паутины в углах (mix-blend-mode: screen) + магическая руна по центру + виньетка. Позиция `fixed` → покрывает весь viewport, не зависит от высоты контента.
│   │       └── MinimalBackground.vue     # для заглушек
│   │
│   ├── pages/
│   │   ├── HomePage.vue       # Список из characters.ts + статусы + цитата
│   │   ├── ArturMainPage.vue  # Тонкая обёртка (~196 строк): импорты 30 ArturChapter*.vue + :deep()-стили
│   │   ├── AzaMainPage.vue    # Тонкая обёртка (~410 строк): SVG torn-edge, header, divider, импорты 21 AzaChapter*.vue + audio-card через <AzaChapter20> + :deep()-стили
│   │   ├── ElMainPage.vue     # Drow Noir, табличный layout: одна <table> с 48 <tr class="episode">; текст слева в .episode-text (clip-path угловые карточки + drop-cap + нумерация через CSS counter), картинки справа в .episode-images (mix-blend-mode: screen + filter: grayscale → фиолетовый тон); обёрнут в <DiaryLayout theme-key="el">; DrowBackground + угловые корнеры в header
│   │   ├── ZiraelaPage.vue    # 9 <article class="entry"> + forest-silhouette SVG (~917 строк; пока НЕ рефакторен)
│   │   ├── IrenaPage.vue      # «Эти страницы ещё не написаны...»
│   │   ├── BarandurPage.vue   # «Эти страницы ещё не написаны...»
│   │   ├── MalbrinPage.vue    # «Эти страницы ещё не написаны...»
│   │   └── main/                          # Главы дневников Artur и Aza (импортируются в Main-страницы)
│   │       ├── artur/ArturChapter1..30.vue   # 30 глав по <div class="page"> (~28–439 строк каждая)
│   │       └── aza/AzaChapter1..21.vue       # 21 глава по <h2> (~17–813 строк каждая; Chapter20 содержит <AzaAudioCard />)
│   │
│   └── assets/styles/
│       ├── tailwind.css       # @tailwind + @layer components (.diary-page-*)
│       ├── diary-effects.css  # .drop-cap, .diary-image.left/.right, .typo, ...
│       └── fonts.css          # @font-face Corinthia, Comforter, Agretta
│
└── dist/                     # Билд (gitignored)
```

## Персонажи и состояние дневников

| Персонаж              | Класс / роль               | Status     | Шрифт / тема (Vue) | Состояние страницы |
|-----------------------|----------------------------|------------|--------------------|--------------------|
| **Артур Могрейн**     | Паладин, бывший каратель   | `active`   | `artur` — `"Ink Free", "Segoe Print"...` · `parchment` · drop-cap `#2c2c2c` | `ArturMainPage.vue` (~**196** строк, тонкий рендер) + `src/pages/main/artur/ArturChapter1..30.vue` (30 страниц, ~28–439 строк каждая). Конвенция «двух рук» (Артур + Аза): классы `.strikethrough` (рука Артура) и `.aza-edit` / `.aza-voice` (рука Азы) — см. `diary-effects.css`. |
| **Аза** (Пепельная Роза) | Бард, цыганка, рассказчица | `active`   | `aza` — `"Corinthia"` · `gothic` · drop-cap `#8b1e2b` · ♥ ♥ ♥ | `AzaMainPage.vue` (~**410** строк: SVG torn-edge + header + footer + `:deep()`-стили) + `src/pages/main/aza/AzaChapter1..21.vue` (21 глава по `<h2>`, ~17–813 строк). Audio-card с sonata.mp3 — отдельный компонент `src/components/AzaAudioCard.vue`, рендерится внутри `AzaChapter20` (глава «Валлаки») на исходной позиции. |
| **Эл**                | Дроу, покинувшая подземье  | `active`   | `el` — **Drow Noir** · `background: "drow"` · drop-cap `#c8a8ff` · `◆` орнаменты · IBM Plex Sans body + **ElComforter** (display) + **ElGreatVibes** (drop-cap) + JetBrains Mono для нумерации | `ElMainPage.vue` (~**1535** строк, **одна** табличная страница): 48 `<tr class="episode">`, текст в `.episode-text` (clip-path угловые карточки + drop-cap ::first-letter + нумерация через CSS counter), картинки в `.episode-images` (`mix-blend-mode: screen` + `filter: grayscale` → фиолетовый тон на ч/б эскизах). Обернут в `<DiaryLayout theme-key="el">`, рендерит `DrowBackground.vue` (фиолетовый градиент + точечные «звёзды» + SVG-паутина). Шрифты: локальные `ElComforter-Regular.ttf` + `ElGreatVibes-Regular.ttf` (из `new_add_text/el/`) для декоративных элементов через `var(--font-display)`, Google Fonts Cormorant SC + IBM Plex Sans + JetBrains Mono (кириллица) — все с кириллицей. Картинки: `Image<N>-<part>.png` (capital I, `.png`), 57 файлов в `public/images/el/` |
| **Барандур**          | Дварф                      | `wip`      | `barandur` — `"Ink Free"...` · `minimal` | `BarandurPage.vue` (~46 строк, заглушка) |
| **Малбрин**           | Дроу (светлая)             | `wip`      | `malbrin` — `"Ink Free"...` · `minimal` | `MalbrinPage.vue` (~46 строк, заглушка) |
| **Ирина Колян**       | Дочь бургомистра           | `wip`      | `irena` — `"Ink Free"...` · `minimal` | `IrenaPage.vue` (~46 строк, заглушка; зарегистрирована в `characters.ts`, есть 3 фото в `public/images/artur/Irena_*.jpg` как diegetic-вставки) |
| **Зираэлла Ларус**    | Высший эльф, охотница      | `active`   | `ziraela` — `"Agretta"` · `forest` · drop-cap `#3a5e3a` · ❦ ✦ ❦ | `ZiraelaPage.vue` (~**917** строк, 9 `<article class="entry">` + forest-silhouette SVG) |

Источник истины: `src/data/characters.ts` (реестр) и `src/themes/*.ts` (темы).

### Размеры файлов дневников (после рефакторинга 2026-09-19)

После рефакторинга `ArturPage.vue` и `AzaPage.vue` разнесены в **main-обёртку + файлы глав по `<div class="page">` / `<h2>`**. Правка текста делается в файлах `src/pages/main/<slug>/<Slug>Chapter<N>.vue`, файл `MainPage` — только тонкий рендер + `:deep()`-стили.

| Файл | Строк | Назначение |
|------|-------|-----------|
| `ArturMainPage.vue`                | 196  | Тонкий рендер: `<article class="artur-diary">` + `<ArturChapter1..30 />` + `<RouterLink>` + scoped CSS с `:deep()` |
| `src/pages/main/artur/ArturChapter1..30.vue` | 28–439 | 30 глав по `<div class="page">`. ArturChapter21 (Валлаки) самый крупный — 439 строк (внутри 6 под-entries: Дорога, Валлаки, Синяя Вода, Реликвии, Исмарк, Расследование) |
| `AzaMainPage.vue`                  | 410  | SVG torn-edge + header + divider + `<article class="entry">` + `<AzaChapter1..21 />` + `<footer>` + scoped CSS с `:deep()` |
| `src/pages/main/aza/AzaChapter1..21.vue`   | 17–813 | 21 глава по `<h2>`. AzaChapter20 (Валлаки) самый крупный — 813 строк (содержит `<AzaAudioCard />`); AzaChapter21 (У бургомистра) — 455 строк |
| `src/components/AzaAudioCard.vue`  | ~95 | Интерактивная карточка с sonata.mp3 (логика `sonata`/`toggleSonata` + разметка + scoped CSS) |
| `ElMainPage.vue`                   | ~1240 | Один файл = весь дневник Эла. Табличный layout (`.diary-table` с 47 `.episode`), `<style scoped>` со стилями таблицы + sans-serif override. Тексты эпизодов и ссылки на картинки редактируются прямо здесь |
| `scripts/split-pages-by-chapter.cjs` | — | Сплиттер исходных `<slug>Page.vue` → main + chapters (для ре-генерации) |
| `scripts/verify-chapter-balance.cjs` | — | Проверка баланса `<div>`/`</div>` во всех главах |
| `scripts/rename-el-images.cjs`      | ~170 | Одноразовый: `image<N>.<ext>` → `Image<N>-<part>.png` (capital I, `.png`, multi-part для много-картиночных эпизодов, rotate-подсказки сохраняются как `Image<N>-rotate<deg>.png`) |

## Стилистические конвенции

Для хроники Артура см. [правила создания рисунков и образцы из дневника](docs/artur-illustrations.md).

### CSS-переменные темы (устанавливаются `useTheme` на `<html>`)

- `--font-display` — основной шрифт персонажа
- `--drop-cap` — цвет буквицы
- `--color-{paletteKey}` — цвета палитры (paper, ink, accent, gold, bg, moss, violet, …)
- `--ornament-top`, `--ornament-bottom` — строки орнаментов (`♥ ♥ ♥`, `❦ ✦ ❦`, …)

### Tailwind `@layer components` (в `src/assets/styles/tailwind.css`)

Все `diary-page-*` — формат A4 (`max-width: 794px ≈ 210mm`), центрированы:

- `.diary-page-artur` — светлая бумага `#f5f0e8`, текст `#2c2c2c`
- `.diary-page-aza` — без фона (фон даёт `GothicBackground`), A4
- `.diary-page-el` — тёмный фон `#2a1f14`, текст `#f4e8d0`
- `.diary-page-ziraela` — без фона (фон даёт `ForestBackground`), A4
- `.diary-page-minimal` — для заглушек Барандура/Малбрина (`max-width: 720px`)

Классы перечислены в `tailwind.config.ts` → `safelist` (динамически подставляются через `:class="pageClass"` в `DiaryLayout.vue`).

### Общие классы (в `src/assets/styles/diary-effects.css`)

- `.text-indent-paragraph` — параграф с книжным отступом первой строки
- `.drop-cap::first-letter` — буквица
- `.diary-image` — изображение с `position: relative; z-index: 1` (важно — иначе перекроется фоном `.entry::before/::after`)
- `.diary-image.left` / `.right` — обтекание с `--rot`
- `.image-caption` — подпись
- `.typo`, `.strikethrough`, `.strikethrough-red` — зачёркивания
- `.margin-note`, `.sidebar-note` — заметки
- `.shout`, `.underline-wavy`, `.insert-above` — эффекты текста
- `.section-break`, `.chapter-break`, `.chapter-label` — разрывы
- `.prophecy-box`, `.gem-box` (`.red/.green/.blue`) — рамки
- `.aza-edit` — **курсивная inline-вставка Азы в тексте предложения** (для «двух рук»): `font-family: "Corinthia", "Great Vibes", cursive; color: #991007; font-style: italic`. Замена длинных inline-стилей Азы (`style="font-style: italic; font-family: 'Corinthia', 'Great Vibes', cursive; color: #991007"`).
- `.aza-voice` — **голос Азы в боковых заметках** (для `<div class="sidebar-note aza-voice">`): `font-family: "Corinthia", "Great Vibes", cursive; color: #991007` (без `font-style: italic` — italic даёт сам `.sidebar-note`).

#### Специфика scoped-стилей и `.aza-voice`

Vue `<style scoped>` добавляет к селектору `data-v-…`-атрибут, что повышает специфичность (`(0,1,1,0)`). Из-за этого scoped `.sidebar-note { color: #6a5a4a }` **перебивает** unscoped `.aza-voice { color: #991007 }`. Решение — добавить в scoped страницы явный override с двумя классами:

```css
.sidebar-note.aza-voice {
  color: #991007;
  font-family: "Corinthia", "Great Vibes", cursive;
}
```

Специфичность `(0,2,1,0)` выигрывает у `(0,1,1,0)`. Сейчас этот override (`:deep(.sidebar-note.aza-voice)`) живёт в `<style scoped>` `ArturMainPage.vue`; если понадобятся азовские сайдбары в других страницах (Aza, El, Ziraela) — добавить аналогично.

### Соглашения по написанию Vue-страниц дневника

> **Исключение:** `ElMainPage.vue` следует **другому** паттерну — одна табличная страница с табличным layout. На 2026-09-20 добавлена полноценная Drow Noir-тема: обёрнут в `<DiaryLayout theme-key="el">`, рендерит `DrowBackground.vue`, IBM Plex Sans + Cormorant SC + JetBrains Mono, угловые карточки эпизодов, drop-cap, фиолетовая тонировка картинок. Подробности — в разделах «Эл — табличный формат» и «Персонажи и состояние дневников» ниже.

#### Фон страницы — через CSS-переменную `--color-bg`

Глобальный `body` в `App.vue` берёт фон из темы:

```css
body {
  background: var(--color-bg, var(--color-bgDeep, #f5f0e8));
}
```

Логика:
- Большинство тёмных тем (El: `bg: '#08070d'`, Aza: `bg: '#0e0a0a'`) определяют `bg` напрямую.
- Ziraela определяет `bgDeep: '#050a08'` без `bg` — fallback на `bgDeep` даёт тёмный фон.
- Artur/Barandur/Irena/Malbrin не имеют ни `bg`, ни `bgDeep` — fallback на светлый `#f5f0e8` (parchment), что совпадает с их parchment/minimal-фоном.

`DiaryLayout.vue` дополнительно ставит `background: var(--color-bg, transparent)` на `.diary-layout`, чтобы при скролле (контент длиннее viewport) не было светлых полос с боков от карточки дневника. `DrowBackground`/`GothicBackground`/`ForestBackground` остаются декоративным слоем (звёзды, паутина) поверх этого фона.

**Правило:** при добавлении новой темы указывать в `palette.bg` цвет фона страницы. Без этого body останется светлым и фон будет просвечивать мимо карточки.

### Страховка от фонового «просвечивания» (наблюдение 2026-09-20)

На странице `/el` пользователь заметил, что `.minimal-bg[data-v-XXX]` отрендерен в DOM и задаёт светлый `#f5f0e8` фон, хотя по `v-else-if` в `DiaryLayout.vue` MinimalBackground не должен рендериться на не-минимальной теме (там должен быть `DrowBackground`). Вероятная причина — рассинхрон HMR Vite после изменения `DiaryLayout.vue` (Vue не перезагружает корневой компонент при изменениях импортов в `<script setup>`).

**Решение — двухуровневое:**

1. **`DiaryLayout.vue` теперь использует computed-флаги** (`showParchment`, `showGothic`, `showBook`, `showForest`, `showDrow`, `showMinimal`) вместо `v-else` — логика рендеринга фонов явно перечислена, минимум двусмысленности.
2. **`MinimalBackground.vue` ставит `data-intended-bg="true"`** (через `data-intended-bg` на `<MinimalBackground>` в DiaryLayout) — атрибут передаётся на корневой `<div class="minimal-bg">` через `inheritAttrs: false` + `v-bind="$attrs"`.
3. **Глобальный CSS-override в `tailwind.css`:** `.minimal-bg:not([data-intended-bg]) { background: transparent !important; }`. Если MinimalBackground по какой-то причине оказался на не-минимальной странице, его фоновый цвет принудительно прозрачный. Специфичность (`0,1,1`) выше, чем у scoped `.minimal-bg[data-v-XXX]` (`0,1,0,0`).

Это значит: даже если пользователь открыл страницу с устаревшим JS-бандлом, CSS-страховка не даст MinimalBackground «просвечивать» мимо правильного фона.

1. **`<template>` оборачивает контент в `<DiaryLayout theme-key="<slug>">`** — он подставляет фон и тему. Применяется к ArturMainPage, AzaMainPage, ElMainPage, ZiraelaPage.
2. **Main-страница содержит `<style scoped>` с `:deep()`** для селекторов, таргетящих элементы внутри дочерних глав (`ArturMainPage.vue`, `AzaMainPage.vue`). Прямые селекторы (`.divider`, `.audio-card`, `header`, `footer`, RouterLink) — без `:deep()`, они таргетят только элементы в шаблоне main-страницы.
3. **Файлы глав (`ArturChapter*.vue`, `AzaChapter*.vue`)** — **без** `<style>`-блока; только `<template>`. Все стили глав живут в соответствующей main-странице через `:deep()`. Исключение: главы с собственной интерактивной логикой (например, `AzaChapter20` содержит `<AzaAudioCard />`) могут иметь `<script setup lang="ts">` для импорта компонента.
4. **Шрифты** подключаются двумя способами:
   - Локальные `.ttf`/`.otf` через `@font-face` в `src/assets/styles/fonts.css` (Corinthia, GreatVibes, Agretta, Comforter).
   - Google Fonts через `<link>` в `index.html` (Cormorant SC, IBM Plex Sans, JetBrains Mono — все с кириллицей, используются в Drow Noir-теме Эла).
   - Семейство доступно по CSS-переменной `--font-display` (для локальных шрифтов) или напрямую через `font-family` в `<style scoped>`.
5. **Изображения:** `<img src="/images/<slug>/<file>">` (абсолютные пути от корня сайта).
6. **Буквица:** `.entry p:first-of-type::first-letter` — крупная, цвет через `var(--drop-cap)`. В `AzaMainPage.vue` это `:deep(.entry p:first-of-type::first-letter)` — drop-cap применяется к первому `<p>` первой главы (как в исходнике).
7. **Drop-cap и псевдоэлементы:** иллюстрации внутри `.entry` ОБЯЗАНЫ иметь `position: relative; z-index: 1` (см. `assets/styles/diary-effects.css`), иначе их перекроет фоновая текстура листа.
8. **Имена файлов изображений:** на русском с подчёркиваниями (`01_деревня.jpeg`) или просто числовые (`1.jpg`, `2.png`).
9. **Параграфы:** `text-align: justify`, `text-indent: 1.5em`.
10. **Языковая конвенция:** контент полностью на русском. Не переводить без явного запроса.

## Рабочие правила

### Визуальную проверку всегда запрашивать у пользователя

Для любых дизайн-/визуальных задач (стили страниц, темы, layout, цветовые схемы, типографика, эффекты фото):

- ❌ **Не запускать** `npm run dev` в фоне «чтобы посмотреть как выглядит».
- ❌ **Не использовать** headless-браузер, скриншоты, Playwright/Puppeteer и т.п.
- ✅ **Делать**: реализовать код → прогнать `npm run type-check` + `npm run build` для технической валидации (TS, баланс тегов, билд проходит) → **остановиться и попросить пользователя открыть страницу в браузере и рассказать, что выглядит правильно, а что нет**.
- Type-check и build — это **технические** проверки (синтаксис, типы, ассеты). Они не могут подтвердить, что дизайн **выглядит хорошо** — это субъективная оценка, которую делает только пользователь своими глазами.
- Если пользователь сам попросит скриншот или автоматическую проверку — выполнить.

Это правило действует с 2026-09-20.

### Проверка сделанной работы

- После редактирования Vue-страницы: `npm run type-check` + `npm run build`.
- Проверка баланса тегов для страниц дневников: подсчёт `<tr>`/`</tr>`, `<td>`/`</td>` через Node-однострочник.
- **Никогда** не пытаться визуально «оценить» результат — только технические проверки. Визуальную оценку делает пользователь.

## Команды для запуска

Все команды выполняются **из корня репозитория** (не из `web/` — `web/` опустел после Фазы 8).

### Локальная разработка

```bash
npm install          # один раз (или npm ci после обновления lock)
npm run dev          # Vite dev-сервер на http://localhost:5173
```

Пути к шрифтам/изображениям работают корректно, потому что Vite резолвит `/fonts/*` и `/images/*` из `public/`.

### Сборка production-бандла

```bash
npm run build        # vue-tsc -b && vite build && node scripts/copy-404.cjs
```

Результат в `dist/`:

- `dist/index.html` — точка входа SPA (с restoration-скриптом)
- `dist/404.html` — генерируется `scripts/copy-404.cjs` (SPA fallback для refresh на глубоких маршрутах)
- `dist/assets/*.{js,css}` — lazy-loaded чанки страниц
- `dist/fonts/`, `dist/images/` — статика из `public/`

### Локальный preview собранного билда

```bash
npm run preview      # локальный сервер для dist/
```

### Тип-чек без сборки

```bash
npm run type-check   # vue-tsc --noEmit
```

**Тестирование:** отсутствует (проект контентный).
**Линтеры:** не используются.

## Деплой

### Текущий способ — GitHub Actions

`.github/workflows/deploy.yml`:

1. Триггер: `push` в `master` или `workflow_dispatch`.
2. **Node 24** (`FORCE_JAVASCRIPT_ACTIONS_TO_NODE24: "true"` в env — убирает deprecation-варнинг от JS-actions, которые иначе цепляются за Node 20 из образа раннера).
3. `actions/checkout@v4` → `actions/setup-node@v4` (Node 24, кеш npm по `package-lock.json`) → `npm ci` → `npm run build`.
4. `actions/upload-pages-artifact@v3` загружает `./dist/` как артефакт.
5. `actions/deploy-pages@v4` деплоит артефакт на GitHub Pages (GitHub-native, без ветки `gh-pages`).

**Требования к репозиторию** (настраивается один раз через GitHub UI):

- Settings → Pages → Source: **GitHub Actions** (не branch).
- Settings → Actions → General → Workflow permissions: **Read and write permissions** + **Allow GitHub Actions to create and approve pull requests**.

### Как работает SPA fallback на GitHub Pages

GitHub Pages не умеет в rewrite для SPA history-mode. Используется техника rafgraph/spa-github-pages (MIT) — двухфайловая конструкция:

1. **`index.html`** содержит restoration-скрипт в `<head>`: если URL вида `/dnd-chrono-game/?/artur` (т.е. в `location.search` идёт `?/...`), скрипт декодирует query и заменяет URL на чистый `/dnd-chrono-game/artur` через `history.replaceState`. После этого Vue Router читает корректный маршрут.
2. **`dist/404.html`** генерируется `scripts/copy-404.cjs` после `vite build`: redirect-скрипт берёт текущий URL `/dnd-chrono-game/<route>`, отрезает сегменты до `pathSegmentsToKeep = 1` (т.е. оставляет `dnd-chrono-game`) и перенаправляет на `/dnd-chrono-game/?/<route>`.

Без этого refresh / прямой заход на `/artur`, `/aza`, … возвращал бы 404 → копию `index.html` → Vue Router видел бы `/404.html` → catch-all редиректил бы на `/`.

## Рабочий процесс с git

- Ветка: `master`.
- Remote: `origin` → `github.com:SiberianFoboZ/dnd-chrono-game.git`.
- Сообщения коммитов — на русском, формат «{Объект}: {действие}» (например, `artur: перенос в Vue-страницу и theme`).
- **НЕ коммитить** `dist/` и `node_modules/` (в `.gitignore` корня).
- **Push:** по явному запросу пользователя. Никогда не пушить автоматически.

## Заметки и ограничения

- **Vue 3.5 + TypeScript strict** — код в `src/**` типизирован; `vue-tsc -b` запускается на каждом билде.
- **Vite 8** с `base: '/dnd-chrono-game/'` — все ассеты подставляются с префиксом репозитория.
- **Vue Router history mode** + `404.html` fallback — refresh на `/artur`, `/aza`, … корректно работает на GitHub Pages.
- **Шрифты:** все `.ttf`/`.otf` лежат в `public/fonts/`. Подключаются через `src/assets/styles/fonts.css` (`@font-face`). Файл `ofont_ru_Corinthia.ttf` лежит рядом для архива, но не используется в активном CSS.
- **Изображения:** все скопированы в `public/images/<slug>/`. Исходники в корне репо удалены вместе со старой статикой (Фаза 8).
- **UUID-файл `public/images/aza/2DD617AE-5435-...jpg`** — случ. артефакт, скопирован как есть.
- **Извлечение иллюстраций из .docx:** skill `extract-docx`. Изображения хранятся в `word/media/` внутри docx. Извлекать в `<slug>/files/` с числовыми именами.
- **Git-ignored:** `.qwen/` (рабочая область Qwen Code), `*.bak`, `node_modules/`, `dist/`, `.vite/`, `*.tsbuildinfo`, `.env*`.
- **Связь персонажей:** Артур и Аза встретились первыми. Эл, Барандур, Малбрин и Зираэлла — часть того же отряда. В дневниках упоминаются друг друга.

## Завершённый рефакторинг модулей дневников (2026-09-19)

> ✅ **Завершено в три цикла за один день.** Artur и Aza — формат «main-обёртка + файлы глав» (коммит `89ac073`). **Эл — другой выбор: одна `ElMainPage.vue` с табличным layout** (коммиты `14e850d`+`24a9881`).

### Artur и Aza (коммит `89ac073`)

- **Главы — отдельные Vue SFC**, импортируются в main-страницу. Гранулярность:
  - **Artur:** 1 глава = 1 `<div class="page">` (всего 30). Внутри ArturChapter21 (Валлаки) — 6 под-entries в одном файле.
  - **Aza:** 1 глава = 1 `<h2>` (всего 21). Внутри одной `<article class="entry">` в main-странице рендерятся все 21 глав как фрагменты (Vue 3 multi-root).
- **Main-страница:**
  - `ArturMainPage.vue` (196 строк): `<article class="artur-diary">` + `<ArturChapter1..30 />` + `<RouterLink>`.
  - `AzaMainPage.vue` (410 строк): SVG-фильтр `torn-edge`, header, divider, `<article class="entry">` с 21 `<AzaChapter* />`, footer. Без audio-card (она внутри `<AzaChapter20 />`).
- **CSS — `<style scoped>` с `:deep()`** в main-странице для селекторов, таргетящих элементы внутри глав (`.page`, `.entry`, `.entry-title`, `.sidebar-note`, `.margin-note`, `.shout`, `.image-caption`, `.prophecy-box`, `.gem-box`, `p`). Прямые селекторы (`header`, `.divider`, `.audio-card`, `.back`, `.entry` wrapper) — без `:deep()`, таргетят только прямых потомков main.
- **Audio-card** (`src/components/AzaAudioCard.vue`, ~95 строк) — самодостаточный компонент: `<script setup>` (`sonata`/`sonataPlaying`/`toggleSonata`/`sonataUrl`) + `<template>` + scoped CSS. Импортируется в `AzaChapter20.vue` через `<script setup lang="ts">` и рендерится на исходной позиции.

### Эл — табличный формат (коммиты `14e850d`+`24a9881`)

Подход «main + главы» для Эла **не применён** — пользователь предпочёл **один файл `ElMainPage.vue`** с табличной вёрсткой. Причины:

1. Текст дневника из `new_add_text/el/dnevnik1.docx.html` имеет 47 эпизодов с очень неравномерной длиной (1-119 параграфов). Разбиение на отдельные файлы глав добавило бы шум без выигрыша в навигации.
2. Пользовательский стиль «текст слева — картинки справа» естественно ложится на `<table>` с двумя колонками.
3. Файлы изображений (57 шт.) переименованы в `Image<N>-<part>.png` (capital I, всегда `.png`) — единая конвенция для ссылки.

**Структура файла:**

- `<table class="diary-table">` с `<tbody>`, в нём 48 `<tr class="episode">` (счёт через CSS `counter-increment: episode` на `.episode`).
- Каждый `<tr>` содержит `<td class="episode-text">` (абзацы) + `<td class="episode-images">` (1+ `<img>`).
- `<style scoped>` со стилями таблицы в стиле **Drow Noir** (тёмно-фиолетовая палитра, clip-path угловые карточки эпизодов, drop-cap через `::first-letter`, нумерация через `::before { content: "◆ NN" }`).
- **Обернут в `<DiaryLayout theme-key="el">`** — вызывает `useTheme("el")`, рендерит `DrowBackground.vue` (фиолетовый градиент + «звёзды» + SVG-паутина).
- Тема в `src/themes/el.ts` — полная: палитра 11 цветов (включая `panel: #15101f` для карточки), IBM Plex Sans body, drop-cap `#c8a8ff`, ornament `◆`, `background: "drow"`. Шрифты (Cormorant SC / IBM Plex Sans / JetBrains Mono) подключены через Google Fonts в `index.html`.

**DrowBackground — многослойный атмосферный фон (2026-09-20):**

Занимает весь viewport через `position: fixed; inset: 0; z-index: -10`. Слои (от дальнего к ближнему):
1. **Градиент** — radial-gradient с фиолетовыми пятнами + linear-gradient от тёмного `#050308` к `#04030a`
2. **3 слоя звёзд** — мелкие (240px тайл), средние (360px), крупные (480px); каждый слой мерцает с разной скоростью (8s/11s/13s) через `drow-stars-twinkle` keyframe
3. **9 магических огоньков** — `<span>` с фиолетовым/золотым фоном и `box-shadow` свечением; пульсируют через `drow-firefly-pulse` (7s, разные delay)
4. **2 слоя тумана** — `radial-gradient` пятна с `filter: blur(40px)`, дрейфуют через `drow-mist-drift`/`drow-mist-drift-alt` (25s/30s)
5. **Сталактиты** — SVG сверху (180px высота, preserveAspectRatio="none"), фиолетовый градиент
6. **2 паутины в углах** — SVG в `mix-blend-mode: screen`, видимые узлы-точки на нитях
7. **Магическая руна** — по центру, opacity 0.15, медленно вращается (60s)
8. **Виньетка** — `radial-gradient` затемнение по краям

Анимации уважают `prefers-reduced-motion` (отключаются).

**Что НЕ в скоупе (на сейчас):**
- **Тема Эла — DONE (2026-09-20).** Реализована как «Drow Noir»: фиолетово-индиго палитра, угловые карточки эпизодов через clip-path, drop-cap `Cormorant SC`, моноширинная нумерация `JetBrains Mono`, фиолетовое свечение картинок через `mix-blend-mode: screen`. Подробности — в разделе «Персонажи и состояние дневников» выше.

**⚠ Урок — обязательно устанавливать `background` в теме.** 2026-09-20 при первой реализации Drow Noir забыл поменять `background: "minimal"` → `"drow"` в `themes/el.ts`. Результат: DrowBackground не рендерился, вместо него работал `<MinimalBackground v-else-if="showMinimal">` со светлым `#f5f0e8`. Симптом: карточка дневника с фиолетовой рамкой сидит внутри светлой области (MinimalBackground), а тёмный body и DrowBackground не видны. Правило: при изменении темы (палитра, шрифт, фон) **всегда** проверять, что поле `background` указывает на новый `BackgroundKind`.
- Lazy-загрузка — не нужна, пользователь читает всё подряд.
- ZiraelaPage — пока не тронут (917 строк, ниже порога).

**Скрипты:**
- `scripts/split-pages-by-chapter.cjs` — Artur + Aza, hardcoded line ranges (legacy)
- `scripts/rename-el-images.cjs` — одноразовый, переименовал все image-файлы Эла за один прогон

**План-источник:** согласован в чате 2026-09-19 в три итерации (20-chapter plan → сброс на blank → табличный single-file).
