import type { Theme } from "./index";

// Тема Эл — "Drow Noir": дроу, подземье → поверхность, тёмно-фиолетовая палитра
// с индиго-акцентом. Угловатые рамки, моноширинный шрифт для пометок, глитч на фото.
export const el: Theme = {
  palette: {
    bg: "#08070d", // фон страницы — почти чёрный с фиолетовым оттенком
    bgDeep: "#040308", // ещё темнее — для зон углубления
    panel: "#15101f", // фон карточки эпизода
    panelBorder: "#2a1d44", // фиолетовая рамка
    accent: "#9b5cff", // основной фиолетовый акцент (Ллос)
    accentDeep: "#5e3aa8", // тёмный фиолет для орнаментов
    accentBright: "#c8a8ff", // светлый лиловый для заголовков и drop-cap
    text: "#e8e0ff", // основной текст — почти белый с лиловым оттенком
    textDim: "#9a8cb8", // приглушённый текст для пометок
    gold: "#b8985a", // тусклое золото для тонких акцентов
    blood: "#7a3a3a", // тускло-бордовый для strikethrough/правок
    danger: "#c84a4a", // ярче — для опасных пометок
  },
  fontFamily:
    '"ElComforter", "ElGreatVibes", "Cormorant SC", cursive',
  background: "drow",
  ornamentTop: "◆",
  ornamentBottom: "◆",
  dropCapColor: "#c8a8ff",
};
