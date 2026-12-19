---
layout: none
---

<section id="runner" class="deck">
<div class="head rise">
<h2 class="wk-title">Обслуживание по расписанию</h2>
</div>
<div class="rowl rise" style="--i:1">
<div class="col" style="width:900px; flex:none; gap:8px">
<p class="node nodeleft">1. Понедельник: срабатывает расписание</p>
<x-shape kind="arrow-down" class="arrowd"></x-shape>
<p class="node nodeleft">2. Агент запускает lint</p>
<x-shape kind="arrow-down" class="arrowd"></x-shape>
<p class="node nodeleft nodewiki">3. Есть страницы с истёкшим сроком? Нет — запись в log.md до следующей недели</p>
<div class="row" style="gap:12px; justify-content:center"><x-shape kind="arrow-down" class="arrowd"></x-shape><p class="small">да</p></div>
<p class="node nodeleft">4. Агент пересобирает их из сырых источников</p>
<x-shape kind="arrow-down" class="arrowd"></x-shape>
<p class="node nodeleft nodeink">5. Владелец проверяет → verified и новая дата проверки<span class="wk-sup">[1]</span></p>
</div>
<div class="col grow" style="justify-content:center">
<p class="big">20–30</p>
<p class="strong">запланированных рутин в день гоняет команда Claude Code над своим кодом</p>
<p class="small">Например, удаление мёртвого кода и слияние дублирующих абстракций. — Б. Чёрный, 2026<span class="wk-sup">[2]</span></p>
<p class="key" style="margin-top:24px">Собрать: git-хост + кодинговый агент + планировщик.</p>
</div>
</div>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://cloud.google.com/blog/products/data-analytics/okf-v0-2-adds-trust-signals" target="_blank">OKF v0.2 tackles agentic trust</a> <span class="wk-host">— cloud.google.com</span></li>
<li><a href="https://www.ycrootaccess.com/p/boris-cherny-building-claude-code" target="_blank">Boris Cherny: Building Claude Code</a> <span class="wk-host">— ycrootaccess.com</span></li>
</ol>
</div>
</section>

<!--
Недостающий кусок — runner: что-то, что запускает агента без того, чтобы человек просил. Команда Claude Code гоняет 20–30 рутин в день над собственным кодом. Вики нужно то же: еженедельная рутина читает stale_after, пересобирает просроченные страницы из сырых источников и просит назначенного человека проверить. Здесь папка на одном ноутбуке перестаёт быть достаточной: командной вики нужны хранилище, агент, расписание, роли и шаг проверки в одном месте.
-->
