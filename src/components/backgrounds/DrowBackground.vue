<template>
  <div class="drow-bg" aria-hidden="true">
    <!-- 1. Глубокий фоновый градиент -->
    <div class="drow-bg__gradient"></div>

    <!-- 2. Слой звёзд (3 размера для глубины) -->
    <div class="drow-bg__stars drow-bg__stars--small"></div>
    <div class="drow-bg__stars drow-bg__stars--mid"></div>
    <div class="drow-bg__stars drow-bg__stars--large"></div>

    <!-- 3. Магические огоньки (пульсирующие) -->
    <div class="drow-bg__fireflies">
      <span
        v-for="i in 9"
        :key="i"
        class="drow-bg__firefly"
        :style="fireflyStyle(i)"
      ></span>
    </div>

    <!-- 4. Магический туман (плавающие радиальные пятна) -->
    <div class="drow-bg__mist"></div>
    <div class="drow-bg__mist drow-bg__mist--alt"></div>

    <!-- 5. Сталактиты сверху -->
    <svg
      class="drow-bg__stalactites"
      viewBox="0 0 1200 200"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="stalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#1a1230" />
          <stop offset="60%" stop-color="#0c081a" />
          <stop offset="100%" stop-color="#08070d" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path
        fill="url(#stalGrad)"
        d="M0,0 L0,40 L40,38 L60,80 L80,36 L120,40 L150,90 L180,38 L220,42 L260,110 L300,40 L340,46 L380,130 L420,40 L460,44 L500,150 L540,42 L580,46 L620,170 L660,42 L700,48 L740,190 L780,46 L820,50 L860,180 L900,48 L940,52 L980,160 L1020,50 L1060,54 L1100,140 L1140,52 L1200,60 L1200,0 Z"
      />
    </svg>

    <!-- 6. Паутина в углах -->
    <svg
      class="drow-bg__web drow-bg__web--tl"
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g
        stroke="#c8a8ff"
        stroke-width="0.7"
        fill="none"
        opacity="0.4"
      >
        <line x1="0" y1="0" x2="200" y2="0" />
        <line x1="0" y1="0" x2="0" y2="200" />
        <line x1="0" y1="0" x2="180" y2="180" />
        <line x1="0" y1="0" x2="0" y2="160" />
        <line x1="0" y1="0" x2="160" y2="0" />
        <path d="M 0 0 Q 50 20 100 10" />
        <path d="M 0 0 Q 20 50 10 100" />
      </g>
      <g fill="#c8a8ff" opacity="0.6">
        <circle cx="0" cy="0" r="1.5" />
        <circle cx="100" cy="10" r="1" />
        <circle cx="10" cy="100" r="1" />
        <circle cx="50" cy="20" r="0.8" />
        <circle cx="20" cy="50" r="0.8" />
      </g>
    </svg>

    <svg
      class="drow-bg__web drow-bg__web--tr"
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g
        stroke="#9b5cff"
        stroke-width="0.6"
        fill="none"
        opacity="0.35"
      >
        <line x1="200" y1="0" x2="0" y2="0" />
        <line x1="200" y1="0" x2="200" y2="200" />
        <line x1="200" y1="0" x2="20" y2="180" />
        <path d="M 200 0 Q 150 30 100 15" />
        <path d="M 200 0 Q 180 60 160 110" />
      </g>
      <g fill="#9b5cff" opacity="0.55">
        <circle cx="200" cy="0" r="1.5" />
        <circle cx="100" cy="15" r="1" />
        <circle cx="160" cy="110" r="0.9" />
      </g>
    </svg>

    <!-- 7. Магический «глаз» (центральный акцент) -->
    <div class="drow-bg__rune">
      <svg
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g
          stroke="#c8a8ff"
          stroke-width="0.6"
          fill="none"
          opacity="0.45"
        >
          <circle cx="50" cy="50" r="38" />
          <circle cx="50" cy="50" r="22" />
          <polygon points="50,8 92,50 50,92 8,50" />
        </g>
        <g fill="#9b5cff" opacity="0.7">
          <circle cx="50" cy="50" r="2" />
        </g>
      </svg>
    </div>

    <!-- 8. Тонкая сетка-разметка -->
    <div class="drow-bg__vignette"></div>
  </div>
</template>

<script setup lang="ts">
// Позиции 9 магических огоньков — генерируем псевдорандомно, но детерминированно,
// чтобы при HMR они не «прыгали».
const fireflyPositions = [
  { left: 8, top: 18, size: 4, color: "#c8a8ff", delay: 0, duration: 6 },
  { left: 22, top: 65, size: 3, color: "#9b5cff", delay: 1.5, duration: 7 },
  { left: 45, top: 30, size: 5, color: "#b8985a", delay: 3, duration: 8 },
  { left: 68, top: 78, size: 3.5, color: "#c8a8ff", delay: 0.5, duration: 6.5 },
  { left: 82, top: 22, size: 4, color: "#9b5cff", delay: 2.5, duration: 7.5 },
  { left: 12, top: 88, size: 3, color: "#b8985a", delay: 4, duration: 8.5 },
  { left: 55, top: 50, size: 4.5, color: "#c8a8ff", delay: 1, duration: 7 },
  { left: 38, top: 12, size: 3.5, color: "#9b5cff", delay: 3.5, duration: 6 },
  { left: 90, top: 60, size: 4, color: "#b8985a", delay: 2, duration: 7.5 },
] as const

function fireflyStyle(i: number) {
  const p = fireflyPositions[(i - 1) % fireflyPositions.length]
  return {
    left: `${p.left}%`,
    top: `${p.top}%`,
    width: `${p.size}px`,
    height: `${p.size}px`,
    background: p.color,
    boxShadow: `0 0 ${p.size * 3}px ${p.color}, 0 0 ${p.size * 6}px ${p.color}`,
    animationDelay: `${p.delay}s`,
    animationDuration: `${p.duration}s`,
  }
}
</script>

<style scoped>
.drow-bg {
  position: fixed;
  inset: 0;
  z-index: -10;
  pointer-events: none;
  overflow: hidden;
}

/* === 1. Базовый градиент === */
.drow-bg__gradient {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      ellipse at 20% 30%,
      rgba(94, 58, 168, 0.18),
      transparent 55%
    ),
    radial-gradient(
      ellipse at 80% 70%,
      rgba(155, 92, 255, 0.1),
      transparent 50%
    ),
    radial-gradient(
      ellipse at 50% 100%,
      rgba(60, 30, 110, 0.12),
      transparent 60%
    ),
    linear-gradient(180deg, #050308 0%, #08070d 60%, #04030a 100%);
}

/* === 2. Звёзды (3 размера) === */
.drow-bg__stars {
  position: absolute;
  inset: 0;
  background-repeat: repeat;
}
.drow-bg__stars--small {
  background-image:
    radial-gradient(1px 1px at 20% 30%, rgba(200, 168, 255, 0.7), transparent),
    radial-gradient(1px 1px at 40% 70%, rgba(155, 92, 255, 0.5), transparent),
    radial-gradient(1px 1px at 60% 20%, rgba(200, 168, 255, 0.6), transparent),
    radial-gradient(1px 1px at 80% 50%, rgba(155, 92, 255, 0.5), transparent),
    radial-gradient(1px 1px at 10% 80%, rgba(200, 168, 255, 0.4), transparent),
    radial-gradient(1px 1px at 50% 10%, rgba(155, 92, 255, 0.6), transparent),
    radial-gradient(1px 1px at 90% 90%, rgba(200, 168, 255, 0.5), transparent),
    radial-gradient(1px 1px at 30% 50%, rgba(155, 92, 255, 0.4), transparent);
  background-size: 240px 240px;
  animation: drow-stars-twinkle 8s ease-in-out infinite;
}
.drow-bg__stars--mid {
  background-image:
    radial-gradient(1.5px 1.5px at 15% 25%, rgba(184, 152, 90, 0.6), transparent),
    radial-gradient(1.5px 1.5px at 75% 65%, rgba(200, 168, 255, 0.55), transparent),
    radial-gradient(1.5px 1.5px at 45% 85%, rgba(155, 92, 255, 0.5), transparent),
    radial-gradient(1.5px 1.5px at 85% 15%, rgba(184, 152, 90, 0.5), transparent),
    radial-gradient(1.5px 1.5px at 25% 75%, rgba(200, 168, 255, 0.5), transparent);
  background-size: 360px 360px;
  animation: drow-stars-twinkle 11s ease-in-out infinite reverse;
}
.drow-bg__stars--large {
  background-image:
    radial-gradient(2px 2px at 30% 40%, rgba(200, 168, 255, 0.7), transparent),
    radial-gradient(2px 2px at 70% 60%, rgba(184, 152, 90, 0.5), transparent),
    radial-gradient(2.5px 2.5px at 50% 20%, rgba(155, 92, 255, 0.55), transparent);
  background-size: 480px 480px;
  animation: drow-stars-twinkle 13s ease-in-out infinite;
}

/* === 3. Магические огоньки === */
.drow-bg__fireflies {
  position: absolute;
  inset: 0;
}
.drow-bg__firefly {
  position: absolute;
  border-radius: 50%;
  filter: blur(0.3px);
  animation: drow-firefly-pulse 7s ease-in-out infinite;
}

/* === 4. Магический туман === */
.drow-bg__mist {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      circle at 30% 40%,
      rgba(155, 92, 255, 0.12) 0%,
      transparent 35%
    ),
    radial-gradient(
      circle at 70% 30%,
      rgba(94, 58, 168, 0.1) 0%,
      transparent 30%
    );
  filter: blur(40px);
  animation: drow-mist-drift 25s ease-in-out infinite;
}
.drow-bg__mist--alt {
  animation: drow-mist-drift-alt 30s ease-in-out infinite;
}

/* === 5. Сталактиты сверху === */
.drow-bg__stalactites {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 180px;
  opacity: 0.7;
  pointer-events: none;
}

/* === 6. Паутина в углах === */
.drow-bg__web {
  position: absolute;
  width: 220px;
  height: 220px;
  opacity: 0.85;
  mix-blend-mode: screen;
}
.drow-bg__web--tl {
  top: -20px;
  left: -20px;
}
.drow-bg__web--tr {
  top: -20px;
  right: -20px;
  transform: scaleX(-1);
}

/* === 7. Магическая руна === */
.drow-bg__rune {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 220px;
  height: 220px;
  opacity: 0.15;
  animation: drow-rune-spin 60s linear infinite;
}

/* === 8. Виньетка === */
.drow-bg__vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse at center,
    transparent 50%,
    rgba(0, 0, 0, 0.55) 100%
  );
  pointer-events: none;
}
</style>
