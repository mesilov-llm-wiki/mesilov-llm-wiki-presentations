# llm-wiki для менеджеров — Slidev

Колода собрана в [Slidev](https://sli.dev/) из копии Slides-артефакта в `deck/project/`.

```bash
pnpm install
pnpm dev      # просмотр на http://localhost:3030, заметки — в режиме докладчика (/presenter)
pnpm build    # статический сайт в dist/
pnpm export   # PDF (нужен playwright-chromium)
```

## Откуда брались слайды (история)

> С 27.11.2026 источник слайдов — `pages/*.md` (см. «Слайды по файлам» ниже). `deck/project/` больше не обновляется и остаётся как исходная копия артефакта.

Раньше `slides.md` и `style.css` генерировал `pnpm sync` (`scripts/deck-to-slidev.mjs`) из `deck/project/`:

- каждый `slides/<id>.html` → слайд с `layout: none`, `<aside>` → заметки докладчика;
- `deck.css` + `scripts/slides-base.css` (поведение просмотрщика Slides: отступы, таблицы, фигуры) → `style.css`;
- элементы просмотрщика `<x-shape>`, `<x-connector>`, `<x-icon>` реализованы в `components/`;
- картинки артефакта (`/_blob/<id>`) берутся из `deck/assets/` по таблице `scripts/blob-map.json` и копируются в `public/deck-assets/`. Новая картинка в колоде — новая строка в этой таблице, иначе `sync` остановится с ошибкой;
- слайды, которых нет в `order` из `deck.json` (сейчас `timeline`), пропускаются.

Если правите прямо в `slides.md`, не запускайте `pnpm sync`: он перезапишет файл.

## Слайды по файлам

Сейчас колода разбита по слайдам: каждый слайд лежит в `pages/<id>.md` (`id` — это `id` у `<section>`), а `slides.md` хранит только общие настройки и порядок слайдов (`src: ./pages/<id>.md`).

- Порядок слайдов меняется в `slides.md`, содержимое — в `pages/`. Новый слайд — новый файл в `pages/` и строка `src:` в `slides.md`.
- Если параллельно работают несколько чатов, у каждого свои файлы в `pages/`. Общий `style.css` правит один чат, остальные кладут стили в `<style>` внутри своего слайда (в Slidev он действует только на этот слайд).
- `pnpm sync` теперь запускать нельзя: он соберёт всё обратно в один `slides.md` из `deck/project/` и затрёт правки в `pages/`.
- Защита: если `slides.md` уже собран из `pages/`, `pnpm sync` останавливается с ошибкой и ничего не перезаписывает. `deck/project/` теперь отстаёт от `pages/`.
