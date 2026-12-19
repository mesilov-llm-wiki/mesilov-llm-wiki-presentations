#!/usr/bin/env node
// Собирает slides.md и style.css для Slidev из копии Slides-артефакта в deck/project.
// Запуск: pnpm sync  (перезаписывает slides.md и style.css)
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

// Колода разбита на pages/<id>.md и правится там. Сборка из deck/project затёрла бы эти правки.
const current = existsSync(join(root, 'slides.md')) ? readFileSync(join(root, 'slides.md'), 'utf8') : ''
if (/^src: \.\/pages\//m.test(current)) {
  console.error('slides.md собран из pages/ — там теперь основная версия слайдов. sync перезаписал бы её из deck/project, поэтому остановлен. См. README, «Слайды по файлам».')
  process.exit(1)
}

const src = join(root, 'deck/project')
const deck = JSON.parse(readFileSync(join(src, 'deck.json'), 'utf8'))

// Картинки артефакта (/_blob/<id>) лежат локально в deck/assets; соответствие — в scripts/blob-map.json.
// Нужные файлы копируются в public/deck-assets/, Slidev отдаёт их по /deck-assets/<имя>.
const blobMap = JSON.parse(readFileSync(join(root, 'scripts/blob-map.json'), 'utf8'))
const usedAssets = new Set()
function mapBlob(id, slide) {
  const file = blobMap[id]
  if (!file) throw new Error(`${slide}: картинка /_blob/${id} не описана в scripts/blob-map.json`)
  if (!existsSync(join(root, 'deck/assets', file))) throw new Error(`${slide}: нет файла deck/assets/${file}`)
  usedAssets.add(file)
  return `/deck-assets/${file}`
}

const sectionStart = Object.fromEntries(
  Object.values(deck.sections ?? {}).map(s => [s.start, s.description]),
)

const yamlStr = s => JSON.stringify(s)

function convertSlide(id) {
  const html = readFileSync(join(src, 'slides', `${id}.html`), 'utf8').trim()
  const m = html.match(/^<section\b([^>]*)>([\s\S]*)<\/section>$/)
  if (!m) throw new Error(`${id}: файл не начинается с <section> или не заканчивается </section>`)
  let [, attrs, body] = m

  // Заметки докладчика: <aside> → HTML-комментарий в конце слайда (так их читает Slidev)
  let notes = ''
  body = body.replace(/<aside>([\s\S]*?)<\/aside>\s*$/, (_, t) => {
    notes = t.trim()
    return ''
  })
  if (notes.includes('-->')) throw new Error(`${id}: в заметках встречается "-->"`)

  // Служебные комментарии внутри слайда убираем: Slidev принял бы последний за заметки
  body = body.replace(/<!--[\s\S]*?-->\n?/g, '')
  // Пустые строки разорвали бы HTML-блок в markdown
  body = body.replace(/\n\s*\n/g, '\n').trim()
  // Vue требует <thead>/<tbody>: первая строка из <th> — шапка, остальные — тело
  body = body.replace(/(<table\b[^>]*>)([\s\S]*?)(<\/table>)/g, (all, open, rows, close) => {
    if (/<t(head|body)\b/.test(rows)) return all
    const m = rows.match(/^(\s*<tr\b[^>]*>(?:(?!<\/tr>)[\s\S])*?<th\b[\s\S]*?<\/tr>)([\s\S]*)$/)
    return m
      ? `${open}\n<thead>${m[1].trim()}</thead>\n<tbody>${m[2].trim()}</tbody>\n${close}`
      : `${open}\n<tbody>${rows.trim()}</tbody>\n${close}`
  })

  body = body.replace(/\/_blob\/([0-9a-f]+)/g, (_, blob) => mapBlob(blob, id))

  // data-transition задаётся глобально в шапке; класс deck — якорь для стилей
  attrs = attrs.replace(/\sdata-transition="[^"]*"/, '')
  if (/\sclass="/.test(attrs)) attrs = attrs.replace(/\sclass="([^"]*)"/, ' class="deck $1"')
  else attrs += ' class="deck"'

  const fm = ['layout: none']
  if (sectionStart[id]) fm.push(`section: ${yamlStr(sectionStart[id])}`)

  return { fm, content: `<section${attrs}>\n${body}\n</section>`, notes }
}

const fonts = Object.values(deck.faces ?? {}).map(f => f.family)

const head = [
  '---',
  `title: ${yamlStr(deck.title)}`,
  'theme: none',
  'canvasWidth: 1920',
  'aspectRatio: 16/9',
  'transition: fade',
  'fonts:',
  `  sans: ${yamlStr(fonts.includes('Inter') ? 'Inter' : fonts[0])}`,
  ...(fonts.includes('Manrope') ? ['  serif: "Manrope"'] : []),
  ...(fonts.includes('JetBrains Mono') ? ['  mono: "JetBrains Mono"'] : []),
  '  weights: "400,500,600,700,800"',
  '  italic: false',
]

const parts = deck.order.map((id, i) => {
  const { fm, content, notes } = convertSlide(id)
  const front = i === 0 ? [...head, ...fm, '---'] : ['---', ...fm, '---']
  return [front.join('\n'), '', content, ...(notes ? ['', `<!--\n${notes}\n-->`] : [])].join('\n')
})

writeFileSync(
  join(root, 'slides.md'),
  `${parts.join('\n\n')}\n`,
)

// style.css = базовые правила просмотрщика Slides + deck.css, привязанный к section.deck
const deckCss = readFileSync(join(src, 'deck.css'), 'utf8')
  // :where() сохраняет специфичность исходного `section {}`, иначе он перебил бы .dark/.alt
  .replace(/^section \{/m, ':where(section.deck) {')
const base = readFileSync(join(root, 'scripts/slides-base.css'), 'utf8')
writeFileSync(
  join(root, 'style.css'),
  `/* Сгенерировано scripts/deck-to-slidev.mjs — правьте deck/project/deck.css или scripts/slides-base.css */\n\n${base}\n/* ---- deck/project/deck.css ---- */\n\n${deckCss}`,
)

if (usedAssets.size) {
  mkdirSync(join(root, 'public/deck-assets'), { recursive: true })
  for (const file of usedAssets) copyFileSync(join(root, 'deck/assets', file), join(root, 'public/deck-assets', file))
}

const skipped = readdirSlides().filter(id => !deck.order.includes(id))
console.log(`slides.md: ${deck.order.length} слайдов; style.css обновлён; картинок: ${usedAssets.size}`)
if (skipped.length) console.log(`не входят в order, пропущены: ${skipped.join(', ')}`)

function readdirSlides() {
  return readdirSync(join(src, 'slides')).filter(f => f.endsWith('.html')).map(f => f.slice(0, -5))
}
