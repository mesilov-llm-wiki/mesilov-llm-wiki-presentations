// Дополняет встроенный конфиг UnoCSS в Slidev.
// Классы колоды из deck/ не должны превращаться в утилиты: `.h3` иначе даёт height: 0.75rem.
export default {
  blocklist: ['h3'],
}
