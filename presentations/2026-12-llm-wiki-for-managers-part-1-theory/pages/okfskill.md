---
layout: none
---

<section id="okfskill" class="deck alt">
<div class="head rise">
<h2 class="wk-title">llm-wiki-skill</h2>
<p class="small">llm-wiki-skill <span style="font-family:'JetBrains Mono', 'Courier New', monospace; font-weight:600; color:var(--accent)">v0.3.0</span> добавляет агенту навыки: одна команда <code>install.py</code> ставит их в Codex, Claude Code, OpenCode или DeepSeek Harness</p>
</div>
<div class="rise" style="--i:1">
<table class="tbl" style="font-size:26px">
<thead><tr class="thr"><th style="width:16%">Слой</th><th style="width:26%">OKF v0.3<span class="wk-sup">[2]</span></th><th>llm-wiki-skill<span class="wk-sup">[1]</span></th></tr></thead>
<tbody><tr><td>Источники</td><td class="tdsoft">Не определяет</td><td><code>raw/ГГГГ-ММ-ДД-slug/README.md</code>: откуда + <code>x-llmwiki-retrieved</code>, проверяет <code>raw-lint</code></td></tr>
<tr><td>Вики</td><td class="tdacc">Бандл, концепты, type</td><td><code>knowledge/</code> + <code>index.md</code>: синтез по понятиям; с v0.3.0 — режим OKF 0.3</td></tr>
<tr><td>Доверие</td><td class="tdacc">verified, stale_after</td><td><code>verified</code> ставит только человек, доверие считает <code>okf-scan</code></td></tr>
<tr><td>Схема</td><td class="tdsoft">Не определяет</td><td><code>SCHEMA.md</code>: факт ≠ гипотеза ≠ решение, противоречия хранятся</td></tr>
<tr><td>Операции</td><td class="tdsoft">Не определяет</td><td>5 навыков агента: query, ingest, update, lint, research + CLI <code>bin/wiki/</code></td></tr>
<tr><td>Термины</td><td class="tdsoft">type — свободная метка</td><td><code>GLOSSARY.md</code>: каноническое имя, синонимы — в <i>_Avoid_</i></td></tr>
<tr><td>История</td><td class="tdacc">log.md — опционально</td><td><code>log.md</code> обязателен: дата, что изменилось, основание, страницы</td></tr>
<tr><td>Письмо</td><td class="tdsoft">Не определяет</td><td>Технический русский: УТР по ГОСТ Р 58049-2017 (SimpleEn-RU)<span class="wk-sup">[3]</span></td></tr></tbody>
</table>
</div>
<p class="strong rise" style="--i:2">Код и установка: <a href="https://github.com/mesilov/llm-wiki-skill" target="_blank" style="color:var(--accent)">https://github.com/mesilov/llm-wiki-skill</a></p>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://github.com/mesilov/llm-wiki-skill/releases/tag/v0.3.0" target="_blank">mesilov/llm-wiki-skill v0.3.0</a> <span class="wk-host">— github.com</span></li>
<li><a href="https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md" target="_blank">Open Knowledge Format v0.3, SPEC.md</a> <span class="wk-host">— github.com</span></li>
<li><a href="https://github.com/GregoryPletnev/SimpleEn-RU" target="_blank">SimpleEn-RU</a> <span class="wk-host">— github.com</span></li>
</ol>
</div>
</section>

<!--
OKF описывает только слой вики. Всё остальное, что нужно живой вики, приходится делать самим — и llm-wiki-skill это как раз то, что делаем мы. На слайде версия 0.3.0 от 1 декабря 2026 года. Источники лежат в raw: папка на источник с датой получения, в README два поля — откуда и когда получено; дата получения записывается ключом x-llmwiki-retrieved, потому что в OKF такого поля нет. Новая версия сохраняется рядом, оригинал не перезаписывается. Схема — обычный текст: различать факты, гипотезы и решения, сохранять противоречия. Операции — пять навыков и CLI: к query, ingest, update и lint в версии 0.3.0 добавился research — исследование вопроса с поиском внешних источников. Две вещи сверх Karpathy: глоссарий и журнал обязательны. Глоссарий — ответ на проблему свободного type: одно понятие, одно каноническое название, отвергнутые синонимы в списке Avoid. Журнал фиксирует каждое значимое изменение знания с основанием; заголовок раздела — дата, новые даты сверху. Главное изменение версии 0.3.0 — поддержка OKF 0.3. В версии 0.2.0 был сознательно выбран минимальный формат, в 0.3.0 это решение пересмотрено. Режим включается полем okf_version: "0.3" в корневом index.md; новая вики из install.py --init-wiki создаётся сразу в этом режиме. У страниц знаний появляется frontmatter: type, description и основания в sources, утверждение связывается с источником сноской. Режим необязателен: без okf_version вики работает как раньше. Существующую вики переводит команда bin/wiki/migrate: без флагов она только показывает план, пишет с --write и перед записью делает backup. Формат проверяет okf-lint — это валидатор из апстрима OKF без изменений; meta-lint перечисляет пробелы в метаданных. Про доверие: generated пишет навык при содержательной правке, verified ставится только по прямому сообщению человека, что он проверил страницу, stale_after — только по указанию человека или по сроку из источника. Агент сам себе доверие не выписывает. Уровень доверия и свежесть считает команда okf-scan, а wiki-query вставляет её ярлык в ответ дословно. То, чего в OKF нет, остаётся в тексте страниц: факт, гипотеза или решение, противоречия, условия применимости, Avoid. Важно: llm-wiki-skill — не сервис и не формат, а набор навыков для агента. Одна команда install.py добавляет пять навыков и CLI в Codex, Claude Code, OpenCode или DeepSeek Harness; обновляется по каналам main и release. И ещё одна вещь сверх Karpathy — письмо. В навык встроен полный SimpleEn-RU: правила упрощённого технического русского языка, УТР, по разделу 8.2 ГОСТ Р 58049-2017 — до 20 слов в предложении, один термин на одно понятие, прямой порядок слов, условие перед командой. Агент читает эти правила перед любым ответом и правкой текста. Оговорка из самого проекта: это авторский пересказ стандарта, а не подтверждение соответствия ГОСТу; raw и цитаты ради стиля не переписываются.
-->
