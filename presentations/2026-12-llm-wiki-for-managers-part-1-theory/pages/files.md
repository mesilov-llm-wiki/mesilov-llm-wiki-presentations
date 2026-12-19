---
layout: none
---

<section id="files" class="deck alt">
<div class="head rise">
<h2 class="wk-title">index.md и log.md</h2>
</div>
<div class="row rise" style="--i:1; align-items:stretch">
<div class="card grow" style="gap:16px">
<h3 class="h3">index.md — каталог</h3>
<p class="body">Одна строка на страницу: ссылка и короткое резюме. Агент читает его первым на каждом вопросе.</p>
<p class="code">- [Acme Corp](entities/acme-corp.md)<br>&nbsp;&nbsp;<span class="c">вендор, перешёл на оплату по объёму</span><br>- [Сжатие мест](concepts/seat-compression.md)<br>&nbsp;&nbsp;<span class="c">почему выручка от мест падает</span></p>
</div>
<div class="card grow" style="gap:16px">
<h3 class="h3">log.md — дневник</h3>
<p class="body">Каждый ingest, query и lint дописывает строку с датой. Фиксированный префикс — и журнал читается grep’ом.</p>
<p class="code">## [2026-04-02] <span class="k">ingest</span> | Тарифы Acme<br>## [2026-04-09] <span class="k">query</span>&nbsp; | Кто ушёл от мест?<br>## [2026-04-12] <span class="k">lint</span>&nbsp;&nbsp; | 2 противоречия</p>
</div>
</div>
<p class="body rise" style="--i:2">Поэтому векторная база сначала не нужна: индекс «работает удивительно хорошо при умеренном масштабе (~100 источников, ~сотни страниц)»<span class="wk-sup">[1]</span>.</p>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f" target="_blank">Karpathy, LLM Wiki</a> <span class="wk-host">— gist.github.com</span></li>
</ol>
</div>
</section>

<!--
Индекс — каталог: агент сначала читает его, а потом открывает только нужные страницы. Журнал — дневник действий агента; с фиксированным префиксом его можно разбирать обычными утилитами командной строки. Обратите внимание на осторожность Karpathy: «умеренный масштаб». К пределам вернёмся отдельно.
-->
