---
layout: none
---

<section id="okfbundle" class="deck">
<div class="head rise">
<h2 class="wk-title">Бандл: папка, файл на концепт</h2>
</div>
<div class="rowl rise" style="--i:1">
<div class="col" style="width:560px; flex:none">
<p class="code">acme/<br>&nbsp;&nbsp;<span class="k">index.md</span> &nbsp;<span class="c"># метаданные бандла</span><br>&nbsp;&nbsp;<span class="k">log.md</span> &nbsp;&nbsp;&nbsp;<span class="c"># история изменений</span><br>&nbsp;&nbsp;tables/<br>&nbsp;&nbsp;&nbsp;&nbsp;index.md<br>&nbsp;&nbsp;&nbsp;&nbsp;orders.md &nbsp;<span class="c"># концепт</span><br>&nbsp;&nbsp;references/<br>&nbsp;&nbsp;&nbsp;&nbsp;sql-equality.py <span class="c"># ассет</span><br>&nbsp;&nbsp;README.md &nbsp;<span class="c"># не концепт</span></p>
<p class="codelight" style="font-size:22px; padding:20px 28px">---<br><span class="k">okf_version:</span> "0.3"<br><span class="k">title:</span> Acme retail analytics<br><span class="k">description:</span> Таблицы и метрики…<br><span class="k">license:</span> CC-BY-4.0<br>---</p>
</div>
<div class="col grow" style="gap:20px">
<div class="bar-note"><p class="strong" style="font-size:26px">Концепт — это одна единица знания в бандле, то есть один Markdown-файл. Он может описывать что-то конкретное (таблицу, API), абстрактную идею (метрику, бизнес-процесс) или что-то между ними.</p></div>
<table class="tbl" style="font-size:24px">
<thead><tr class="thr"><th style="width:28%">Элемент</th><th>Правило v0.3</th></tr></thead>
<tbody><tr><td>Бандл</td><td>Дерево Markdown-файлов; лучше всего — git-репозиторий</td></tr>
<tr><td>Концепт</td><td>.md с непустым <span class="tdacc">type</span>; ID — путь без .md</td></tr>
<tr><td>Не концепт</td><td>.md без type: README, AGENTS.md, SKILL.md — пропускаются</td></tr>
<tr><td>Ассет</td><td>Любой не-.md файл: картинка, код аттестера</td></tr>
<tr><td>Ссылки</td><td>Только [текст](путь): от файла или /от корня. [[wikilinks]] — не ссылки</td></tr>
<tr><td>index.md</td><td>В любой папке; в корне — метаданные бандла</td></tr>
<tr><td>log.md</td><td>Даты YYYY-MM-DD, новые сверху, без фронтматтера</td></tr></tbody>
</table>
</div>
</div>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md" target="_blank">Open Knowledge Format v0.3, SPEC.md</a> <span class="wk-host">— github.com</span></li>
</ol>
</div>
</section>

<!--
Устройство не изменилось с первой версии: бандл — папка, каждый файл — один концепт, ссылки — обычные Markdown-ссылки. v0.3 уточнила правила. Концепт — только .md-файл с непустым type; файлы без type, вроде README или SKILL.md, читатель просто пропускает, и бандл остаётся валидным. Всё не-.md — ассеты. Ссылки резолвятся от папки файла или от корня, если путь начинается со слэша; викиссылки в двойных скобках ссылками не считаются. Новое в 0.3: корневой index.md может нести метаданные бандла — версию формата, название, описание и лицензию. Описание нужно агенту, у которого много бандлов: по одной фразе он выбирает, какой открыть.
-->
