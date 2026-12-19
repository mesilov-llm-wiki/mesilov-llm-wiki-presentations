# mesilov-llm-wiki-presentations

Презентации по экосистеме **mesilov-llm-wiki**: доклады, воркшопы и обучающие колоды про LLM-вики — папку Markdown-файлов, которую агент сам пишет и поддерживает.

Все презентации сделаны на [Slidev](https://sli.dev/): слайды — это Markdown и HTML в обычных файлах. Править их можно в любом редакторе и смотреть в браузере.

## Презентации

| Папка | Что внутри |
|---|---|
| [`2026-12-llm-wiki-for-managers-part-1-theory`](presentations/2026-12-llm-wiki-for-managers-part-1-theory/) | llm-wiki для менеджеров, часть 1: теория |
| [`2026-12-llm-wiki-for-managers-part-2-workshop`](presentations/2026-12-llm-wiki-for-managers-part-2-workshop/) | llm-wiki для менеджеров, часть 2: воркшоп (каркас) |

## Что нужно поставить

- **Node.js 22.22 или новее** — этого требует Slidev.
- **pnpm 12** — версия закреплена в `package.json` (`packageManager`). Установка: <https://pnpm.io/installation>.

## Первый запуск после checkout

```bash
git clone https://github.com/mesilov-llm-wiki/mesilov-llm-wiki-presentations.git
cd mesilov-llm-wiki-presentations
pnpm install
```

`pnpm install` в корне ставит Slidev сразу для всех презентаций (репозиторий — pnpm-workspace) и скачивает Chromium для выгрузки в PDF.

## Посмотреть и собрать презентацию

Команды запускаются из папки нужной презентации:

```bash
cd presentations/2026-12-llm-wiki-for-managers-part-1-theory
pnpm dev       # откроет http://localhost:3030, правки видны сразу
pnpm build     # статический сайт в dist/
pnpm export    # PDF-файл
```

- Режим докладчика с заметками и таймером: <http://localhost:3030/presenter>.
- Собрать все презентации разом из корня: `pnpm build`. Так удобно проверить, что ничего не сломалось.

## Как поправить слайд

Каждый слайд — отдельный файл:

```
presentations/<презентация>/
├── slides.md        ← настройки колоды и порядок слайдов
├── pages/
│   ├── cover.md     ← один файл = один слайд
│   └── plan.md
├── style.css        ← общие стили колоды
├── components/      ← Vue-компоненты, которые используются в слайдах
└── public/          ← картинки; в слайде путь вида /deck-assets/photo.jpg
```

- **Поменять текст**: откройте `pages/<id>.md`. Имя файла совпадает с `id` у `<section>` внутри. Найти слайд по тексту проще всего поиском по папке `pages/`.
- **Заметки докладчика**: HTML-комментарий `<!-- … -->` в конце файла слайда.
- **Добавить слайд**: создайте `pages/<id>.md` (проще скопировать похожий) и вставьте в `slides.md` на нужное место блок:
  ```md
  ---
  src: ./pages/<id>.md
  ---
  ```
- **Поменять порядок или убрать слайд**: переставьте или удалите блок `src:` в `slides.md`. Файл в `pages/` можно оставить.
- **Стили**: стили одного слайда пишите в `<style>` внутри его файла (Slidev применит их только к этому слайду). `style.css` правьте, только когда меняется вся колода.

Перед коммитом запустите `pnpm build` в папке презентации или в корне.

## Новая презентация

1. Скопируйте каркас: `cp -R presentations/2026-12-llm-wiki-for-managers-part-2-workshop presentations/<ГГГГ-ММ>-<тема>` (без `node_modules` и `dist`).
2. В `package.json` новой папки поменяйте `name` на имя папки, в `slides.md` — `title`.
3. Замените слайды в `pages/` и список `src:` в `slides.md`.
4. Запустите `pnpm install` в корне и добавьте строку в таблицу «Презентации» выше.

## Правила репозитория

- **Только Slidev.** Его версия задана один раз в `pnpm-workspace.yaml` (раздел `catalog`). В `package.json` презентации пишется `"@slidev/cli": "catalog:"`, а не своя версия. Обновить Slidev для всех — поменять версию в каталоге и выполнить `pnpm install`.
- **Один слайд — один файл** в `pages/`. В `slides.md` только настройки и порядок.
- Папки называются `<ГГГГ-ММ>-<тема>` — месяц выступления и тема латиницей через дефис.
- `dist/`, `node_modules/` и PDF в git не коммитятся.
- В части 1 не запускайте `pnpm sync`: скрипт перезапишет слайды из устаревшей копии в `deck/project/`.
