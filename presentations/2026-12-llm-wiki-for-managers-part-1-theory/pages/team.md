---
layout: none
section: "Командная вики и обслуживание по расписанию"
---

<section id="team" class="deck alt">
<div class="head rise">
<h2 class="wk-title">Кто запускает обслуживание?</h2>
</div>
<p class="quote rise" style="--i:1">Модель сделала обслуживание дешёвым. Она не сделала его происходящим.<span class="wk-sup">[1]</span></p>
<div class="rise" style="--i:2">
<table class="tbl">
<thead><tr class="thr"><th style="width:30%">Потребность</th><th style="width:30%">Личная вики</th><th>Командная вики</th></tr></thead>
<tbody><tr><td class="tdsoft">Кто запускает ingest</td><td>Владелец, вручную</td><td class="tdacc">Автоматизация при новом источнике</td></tr>
<tr><td class="tdsoft">Кто запускает lint</td><td>Владелец, когда вспомнит</td><td class="tdacc">Расписание, каждую неделю</td></tr>
<tr><td class="tdsoft">Кто может править</td><td>Один человек</td><td class="tdacc">Роли: одни пишут, другие читают</td></tr>
<tr><td class="tdsoft">Как ловятся ошибки</td><td>Владелец читает резюме</td><td class="tdacc">Назначенный верификатор</td></tr></tbody>
</table>
</div>
<div class="row rise" style="--i:3; gap:24px; align-items:stretch">
<div class="card wikicard grow" style="padding:24px 28px; gap:8px">
<p class="tag">CI/CD-ПАЙПЛАЙН</p>
<p class="small">На каждый merge request в вики: <code>bin/wiki/lint</code> и <code>raw-lint</code> как обязательная проверка, агентный wiki-lint — отчётом в MR</p>
</div>
<div class="card wikicard grow" style="padding:24px 28px; gap:8px">
<p class="tag">РЕГЛАМЕНТНЫЕ ДЖОБЫ GITLAB</p>
<p class="small">Pipeline schedules: еженедельный lint, поиск сирот и просроченных stale_after, ingest новых источников — итог в MR на ревью</p>
</div>
</div>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://www.taskade.com/blog/llm-wiki-explained" target="_blank">J. Xie, LLM Wiki Explained</a> <span class="wk-host">— taskade.com</span></li>
</ol>
</div>
</section>

<!--
Karpathy сам упоминает бизнес-кейс: внутренняя вики из тредов Slack, расшифровок встреч, проектных документов и звонков с клиентами — «возможно, с людьми в цикле, проверяющими обновления». Но дизайн предполагает одного владельца. Обзор всех 1061 комментариев к гисту: почти каждое решение в гисте рассчитано на одного человека с одним агентом, а у простого markdown нет ответа на вопрос о правах. В личной вики владелец и есть планировщик. В команде эта работа ничья — и вики умирает, как все корпоративные вики до 2026 года.

Практический ответ — сделать обслуживание частью инфраструктуры, а не памяти владельца. Вики живёт в git, значит её можно обслуживать так же, как код. CI/CD-пайплайн на каждый merge request: механические проверки ссылок и источников блокируют слияние, агентная проверка смысла оставляет отчёт в MR. Регламентные джобы GitLab — pipeline schedules — раз в неделю запускают lint, ищут страницы-сироты и просроченные stale_after, разбирают новые источники и приносят результат отдельным MR. Человек остаётся верификатором: он ревьюит MR, а не вспоминает, что пора запустить проверку.
-->
