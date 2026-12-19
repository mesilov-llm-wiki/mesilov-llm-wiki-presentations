---
layout: none
---

<section id="ops" class="deck">
<div class="head rise">
<h2 class="wk-title">Пять команд вики</h2>
<p class="small">Навыки агента в llm-wiki-skill <span class="opsver">v0.3.0</span> от 01.12.2026<span class="wk-sup">[1]</span></p>
</div>
<div class="row opsrow rise" style="--i:1; align-items:stretch">
<div class="card wikicard grow">
<p class="tag">wiki-query</p>
<h3 class="h3">Ответ</h3>
<p class="small">Когда: вы задали вопрос</p>
<p class="body">Читает индекс и страницы, сверяет даты и версии, отвечает со ссылками на основания</p>
<div class="spacer"></div>
<p class="strong">Файлы не меняет</p>
</div>
<div class="card grow">
<p class="tag">wiki-ingest</p>
<h3 class="h3">Приём</h3>
<p class="small">Когда: вы принесли источник</p>
<p class="body">Сохраняет оригинал в <code>raw/</code>, дополняет связанные страницы, глоссарий и журнал</p>
<div class="spacer"></div>
<p class="strong">Новую версию кладёт рядом, старую не перезаписывает</p>
</div>
<div class="card grow">
<p class="tag">wiki-update</p>
<h3 class="h3">Правка</h3>
<p class="small">Когда: знание надо уточнить</p>
<p class="body">Исправляет, объединяет и разделяет страницы, чинит ссылки и индекс</p>
<div class="spacer"></div>
<p class="strong">Только по основаниям — с записью в журнал</p>
</div>
<div class="card grow">
<p class="tag">wiki-lint</p>
<h3 class="h3">Проверка</h3>
<p class="small">Когда: по расписанию или по просьбе</p>
<p class="body">Ищет битые ссылки, сирот, утверждения без оснований, противоречия и устаревшее</p>
<div class="spacer"></div>
<p class="strong">По умолчанию — отчёт, правит по просьбе</p>
</div>
<div class="card grow">
<span class="opsnew">новое в v0.3.0</span>
<p class="tag">wiki-research</p>
<h3 class="h3">Исследование</h3>
<p class="small">Когда: в вики не хватает оснований</p>
<p class="body">Ищет внешние источники по пробелам вики, сохраняет их в <code>raw/</code>, записывает датированный ответ</p>
<div class="spacer"></div>
<p class="strong">По памяти не пишет — только по полученным источникам</p>
</div>
</div>

<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://github.com/mesilov/llm-wiki-skill/releases/tag/v0.3.0" target="_blank">mesilov/llm-wiki-skill v0.3.0</a> <span class="wk-host">— github.com</span></li>
<li><a href="https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f" target="_blank">Karpathy, LLM Wiki</a> <span class="wk-host">— gist.github.com</span></li>
</ol>
</div>
</section>

<style>
#ops .opsrow { gap: 20px; }
#ops .opsrow .card { padding: 26px 24px; flex-basis: 0; min-width: 0; }
#ops .opsrow .h3 { font-size: 34px; }
#ops .opsrow .small { font-size: 22px; }
#ops .opsrow .body { font-size: 26px; }
#ops .opsrow .strong { font-size: 23px; }
#ops .opsver { font-family: 'JetBrains Mono', 'Courier New', monospace; font-weight: 600; color: var(--accent); }
#ops .opsnew { position: absolute; top: -15px; right: 20px; font-size: 16px; font-weight: 600; line-height: 1.3; letter-spacing: 1px; text-transform: uppercase; color: #FBF6EE; background: var(--accent); border-radius: 8px; padding: 4px 12px; white-space: nowrap; }
</style>

<!--
У Карпати три операции: ingest, query, lint. В llm-wiki-skill версии 0.3.0 от 1 декабря 2026 года навыков пять. Добавлены два. wiki-update — правка уже существующих страниц, объединение и разделение. wiki-research — новый навык версии 0.3.0: исследование вопроса с поиском внешних источников. Он сначала смотрит, что уже есть в вики, ищет первичные и опровергающие источники только по пробелам, сохраняет их обычными единицами raw и записывает датированный ответ в существующие страницы. Без доступа к внешним источникам он сообщает ограничение и отвечает только по вики: значения по памяти не называет и в вики не записывает. Разница между ingest и research: ingest начинается с переданного материала, research — с вопроса. Важная разница с Карпати: wiki-query ничего не записывает. Если хороший ответ стоит сохранить — это отдельный явный шаг через ingest, update или research, с основанием и записью в журнал. Рядом с навыками — CLI в bin/wiki. Команды lint, raw-lint, status, find-orphans, affected и doctor только читают и подсказывают агенту; для режима OKF 0.3 добавлены okf-lint, okf-scan и meta-lint — они тоже только читают. Пишут две команды: update обновляет сами навыки и не трогает raw/ и knowledge/ без согласия, migrate --write переводит вики в формат OKF 0.3 и перед записью делает backup. У lint нет --fix: осмысленные исправления делает агент. И lint = 0 ещё не значит «всё верно» — скрипт ловит механику, смысл проверяет агент.
-->
