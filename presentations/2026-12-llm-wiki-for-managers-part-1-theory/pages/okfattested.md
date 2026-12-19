---
layout: none
---

<section id="okfattested" class="deck alt">
<div class="head rise">
<h2 class="wk-title">Attested Computation: число, посчитанное как положено</h2>
</div>
<div class="rowl rise" style="--i:1">
<div class="col" style="width:720px; flex:none">
<p class="code" style="font-size:20px">---<br><span class="k">type:</span> Attested Computation<br><span class="k">title:</span> Revenue for fiscal year<br><span class="k">runtime:</span> bigquery<br><span class="k">parameters:</span><br>&nbsp;&nbsp;- { name: year, type: integer,<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;required: true }<br><span class="k">executor:</span><br>&nbsp;&nbsp;resource: /references/skills/run-on-bq.md<br>&nbsp;&nbsp;receipt: [job_id, executed_sql, result]<br><span class="k">attester:</span><br>&nbsp;&nbsp;resource: /references/attesters/sql-equality.py<br>---<br><span class="c"># Computation → ```sql SELECT SUM(amount) …```</span></p>
</div>
<div class="col grow" style="gap:20px">
<table class="tbl" style="font-size:24px">
<thead><tr class="thr"><th style="width:30%">Поле</th><th>Назначение</th></tr></thead>
<tbody><tr><td class="tdacc">runtime *</td><td>Где и как выполнять: bigquery, dbt, python</td></tr>
<tr><td class="tdacc">parameters</td><td>Типизированные «дырки», которые заполняет агент</td></tr>
<tr><td class="tdacc">computation</td><td>Путь к файлу с расчётом вместо блока в тексте</td></tr>
<tr><td class="tdacc">executor</td><td>Как запустить и что вернуть в квитанции (receipt)</td></tr>
<tr><td class="tdacc">attester</td><td>Детерминированный код без LLM: сверяет квитанцию</td></tr></tbody>
</table>
<p class="strong" style="font-size:26px">Агент подставляет только значения параметров — сам SQL писать и править нельзя.</p>
<p class="small">verified — определение ещё совпадает с политикой (медленно, в файле). Аттестация — этот запуск посчитан одобренным способом (на каждый вызов, в файл не пишется).</p>
</div>
</div>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md" target="_blank">Open Knowledge Format v0.3, SPEC.md</a> <span class="wk-host">— github.com</span></li>
</ol>
</div>
</section>

<!--
Пятый вопрос — аттестация: было ли число получено так, как мы договорились. Для этого есть особый тип концепта — Attested Computation. Каждый расчёт — отдельный концепт со своей проверкой и сроком: выручка может быть свежей, а прибыль — просроченной. Метрика просто ссылается на расчёт обычной ссылкой. Как это работает: агент находит расчёт, подставляет только параметры, исполнитель запускает и возвращает квитанцию — например, job_id и выполненный SQL. Аттестер — обычный код без LLM — заново собирает тот же запрос и сравнивает с тем, что реально выполнилось. Переписанный запрос или подменённый файл проверку не пройдут. Без runtime и attester показывать значение как аттестованное запрещено. Сам OKF ничего не запускает: он фиксирует интерфейс, а не упаковку.
-->
