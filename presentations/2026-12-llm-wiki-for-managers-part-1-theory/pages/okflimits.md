---
layout: none
---

<section id="okflimits" class="deck">
<div class="head rise">
<h2 class="wk-title">Что OKF требует, а что оставляет вам</h2>
</div>
<div class="row rise" style="--i:1; align-items:stretch">
<div class="card grow">
<h3 class="h3">Снисходительный читатель<span class="wk-sup">[1]</span></h3>
<p class="body">Читатели НЕ ДОЛЖНЫ отклонять бандл из-за:</p>
<ul class="lsts">
<li>отсутствующих необязательных полей</li>
<li>неизвестных значений type и лишних ключей</li>
<li>битых перекрёстных ссылок</li>
<li>отсутствующего index.md</li>
</ul>
<div class="spacer"></div>
<p class="strong" style="font-size:24px">Но фронтматтер должен парситься — иначе файл не соответствует спецификации.</p>
</div>
<div class="card grow" style="gap:16px">
<h3 class="h3">Покрывает 1 из 3 слоёв</h3>
<div class="row" style="gap:16px; align-items:center"><x-icon name="Check" style="width:32px; height:32px; color:#A8461A"></x-icon><p class="strong">Вики: бандл, концепты, type, index, log</p></div>
<div class="row" style="gap:16px; align-items:center"><p class="body" style="width:32px; text-align:center">—</p><p class="body">Сырые источники — не определяет</p></div>
<div class="row" style="gap:16px; align-items:center"><p class="body" style="width:32px; text-align:center">—</p><p class="body">Файл схемы — не определяет</p></div>
<div class="row" style="gap:16px; align-items:center"><p class="body" style="width:32px; text-align:center">—</p><p class="body">Ingest, query, lint — не определяет</p></div>
<div class="spacer"></div>
<p class="small">Non-goal: «предписание инфраструктуры хранения, выдачи или запросов»<span class="wk-sup">[1]</span></p>
</div>
</div>
<p class="small rise" style="--i:2">Формат открыт, но самый лёгкий путь пока ведёт через Google: референсный агент просит ключ Gemini, Knowledge Catalog принимает OKF.<span class="wk-sup">[2]</span></p>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md" target="_blank">Open Knowledge Format v0.3, SPEC.md</a> <span class="wk-host">— github.com</span></li>
<li><a href="https://cloud.google.com/blog/products/data-analytics/how-the-open-knowledge-format-can-improve-data-sharing" target="_blank">Introducing the Open Knowledge Format</a> <span class="wk-host">— cloud.google.com</span></li>
</ol>
</div>
</section>

<!--
Правило снисходительного читателя было в спецификации с первой версии: OKF должен оставаться полезным, пока бандлы растут, рефакторятся и частично генерируются агентами. Частая ошибка — думать, что принимать нужно вообще любой файл; нет, фронтматтер должен парситься. Главное: OKF описывает только слой вики. Источники, схему и операции он оставляет вам. И честно о происхождении: формат вендорно-нейтрален на бумаге, но сделан командой BigQuery.
-->
