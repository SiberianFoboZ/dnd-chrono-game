import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  safelist: [
    // Динамические классы DiaryLayout (через :class="pageClass")
    'diary-page-artur',
    'diary-page-aza',
    'diary-page-el',
    'diary-page-ziraela',
    'diary-page-minimal',
  ],
  theme: {
    extend: {
      colors: {
        artur: {
          paper: '#f5f0e8',
          ink: '#2c2c2c',
        },
        aza: {
          bg: '#0e0a0a',
          paper: '#efe4d0',
          paper2: '#d9c9a8',
          accent: '#8b1e2b',
          gold: '#b89968',
        },
        el: {
          bg: "#08070d",
          bgDeep: "#040308",
          panel: "#15101f",
          panelBorder: "#2a1d44",
          accent: "#9b5cff",
          accentDeep: "#5e3aa8",
          accentBright: "#c8a8ff",
          text: "#e8e0ff",
          textDim: "#9a8cb8",
          gold: "#b8985a",
          blood: "#7a3a3a",
          danger: "#c84a4a",
        },
        ziraela: {
          bgDeep: '#050a08',
          bgMid: '#112420',
          paper: '#f3ead0',
          paper2: '#e3d4ad',
          moss: '#3a5e3a',
          gold: '#b89968',
          silver: '#c2c7d4',
          violet: '#8a5cb6',
        },
        placeholder: {
          paper: '#f5f0e8',
          ink: '#4a4a4a',
        },
      },
    },
  },
  plugins: [],
} satisfies Config
