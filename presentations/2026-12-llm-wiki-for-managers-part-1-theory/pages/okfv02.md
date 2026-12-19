---
layout: none
---

<section id="okfv02" class="deck">
<div class="head rise">
<h2 class="wk-title">Доверие и свежесть: что вычисляет читатель</h2>
</div>
<div class="row rise" style="--i:1; gap:16px; align-items:stretch">
<div class="node grow"><p class="strong">Unverified</p><p class="small">нет актуальных проверок</p></div>
<x-shape kind="arrow-right" class="arrow"></x-shape>
<div class="node grow"><p class="strong">Machine-confirmed</p><p class="small">проверили process:, team:, агент</p></div>
<x-shape kind="arrow-right" class="arrow"></x-shape>
<div class="node nodewiki grow"><p class="strong">Human-reviewed</p><p class="small">проверил human:&lt;id&gt;</p></div>
</div>
<div class="row rise" style="--i:2; align-items:stretch; gap:24px">
<div class="card grow" style="padding:28px">
<p class="tag">ТОЛЬКО АКТУАЛЬНЫЕ ПРОВЕРКИ · v0.3</p>
<p class="body">Проверка считается, если <code>verified.at ≥ generated.at</code>. Агент переписал страницу после человека — человек новый текст не читал, уровень падает.</p>
</div>
<div class="card grow" style="padding:28px">
<p class="tag">КТО ДЕЙСТВОВАЛ</p>
<p class="body"><code>human:</code> человек · <code>team:</code> команда · <code>process:</code> автомат · <code>agent/версия</code>. Human-reviewed даёт только <code>human:</code>.</p>
</div>
<div class="card grow" style="padding:28px">
<p class="tag">STALE_AFTER</p>
<p class="body">Просрочено при now ≥ stale_after: «проверить заново», а не «ложь». Непонятная дата — никогда не свежая.</p>
</div>
</div>
<div class="bar-accent rise" style="--i:3"><p class="bar-accent-t">Сигналы рекомендательные, не контроль доступа. И поле — не процесс: в день stale_after ничто не проснётся.</p></div>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md" target="_blank">Open Knowledge Format v0.3, SPEC.md</a> <span class="wk-host">— github.com</span></li>
<li><a href="https://cloud.google.com/blog/products/data-analytics/okf-v0-2-adds-trust-signals" target="_blank">OKF v0.2 tackles agentic trust</a> <span class="wk-host">— cloud.google.com</span></li>
</ol>
</div>
</section>

<!--
Уровень доверия не пишут в файл — его вычисляет читатель из verified. Сигналы доверия появились в v0.2, а 0.3 закрыла главную дыру: теперь считаются только актуальные проверки, сделанные не раньше последнего смыслового изменения. Если агент переписал страницу после проверки человеком, страница больше не human-reviewed. Это одно из двух несовместимых изменений 0.3, но безопасное: уровень может только понизиться. Важно и соглашение об авторах: только префикс human: даёт высший уровень; team: — нет, потому что название команды не говорит, кто именно проверял. stale_after в 0.3 тоже уточнили: просрочка значит «перепроверить», а не «неверно». Честный предел остаётся: это дата в файле, работу должно делать что-то ещё — об этом раздел о командах.
-->
