---
layout: none
---

<section id="myths" class="deck alt">
<div class="head rise">
<h2 class="wk-title">Правда или миф?</h2>
</div>
<p class="body rise" style="--i:1">Тема двигалась быстро — часть популярных объяснений уже не совпадает с первоисточниками.</p>
<div class="rise" style="--i:2">
<table class="tbl">
<thead><tr class="thr"><th style="width:46%">Утверждение</th><th>Что говорят источники</th></tr></thead>
<tbody><tr><td class="tdsoft">«Вики хранит эмбеддинги в векторной базе»</td><td>Индекс «избавляет от embedding-RAG-инфраструктуры»<span class="wk-sup">[1]</span></td></tr>
<tr><td class="tdsoft">«У OKF нет механизма свежести»</td><td>Только в v0.1; v0.2 добавил stale_after и verified<span class="wk-sup">[2]</span></td></tr>
<tr><td class="tdsoft">«Читатель OKF обязан принять любой файл»</td><td>Нужен парсируемый фронтматтер<span class="wk-sup">[3]</span></td></tr>
<tr><td class="tdsoft">«OKF во много раз экономнее RAG по токенам»</td><td>В постах Google нет ни одного бенчмарка<span class="wk-sup">[4]</span></td></tr>
<tr><td class="tdsoft">«Папка заменяет векторную базу»</td><td>Поиск остаётся; большие вики возвращают его</td></tr></tbody>
</table>
</div>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f" target="_blank">Karpathy, LLM Wiki</a> <span class="wk-host">— gist.github.com</span></li>
<li><a href="https://cloud.google.com/blog/products/data-analytics/okf-v0-2-adds-trust-signals" target="_blank">OKF v0.2 tackles agentic trust</a> <span class="wk-host">— cloud.google.com</span></li>
<li><a href="https://github.com/open-knowledge-format/open-knowledge-format" target="_blank">Open Knowledge Format, спецификация</a> <span class="wk-host">— github.com</span></li>
<li><a href="https://cloud.google.com/blog/products/data-analytics/how-the-open-knowledge-format-can-improve-data-sharing" target="_blank">Introducing the Open Knowledge Format</a> <span class="wk-host">— cloud.google.com</span></li>
</ol>
</div>
</section>

<!--
Интерактив с залом: зачитываю утверждение слева, зал голосует «правда или миф», потом показываю правую колонку. Ещё один популярный миф: «Google изменил спецификацию, чтобы прощать неаккуратные файлы». Нет: снисходительное правило было уже в первой версии.
-->
