---
layout: none
section: "Google Open Knowledge Format v0.3: поля и назначение"
---

<section id="okf" class="deck alt">
<div class="head rise">
<h2 class="wk-title">Open Knowledge Format v0.3: зачем он нужен</h2>
</div>
<div class="rowl rise" style="--i:1">
<div class="col" style="width:600px; flex:none">
<p class="h3">Открытый формат для знаний о данных и системах.<span class="wk-sup">[1]</span></p>
<p class="body">Каталог Markdown-файлов с YAML-фронтматтером. Без реестра схем, без центрального органа, без обязательных инструментов.</p>
<p class="key">Можете сделать cat — можете прочитать.<br>Можете сделать git clone — можете поставить.</p>
<p class="small">Читаемо без инструментов · парсится без SDK · видно в diff · переносимо</p>
</div>
<div class="grow">
<p class="small" style="margin-bottom:12px">Корпус непрерывно пишут агенты, поэтому читателю нужны ответы на пять вопросов:</p>
<table class="tbl" style="font-size:26px">
<thead><tr class="thr"><th style="width:30%">Вопрос</th><th style="width:30%">Что это</th><th>Поля</th></tr></thead>
<tbody><tr><td>Из чего сделано?</td><td>Происхождение</td><td class="tdacc">sources</td></tr>
<tr><td>Насколько верить?</td><td>Доверие</td><td class="tdacc">generated, verified</td></tr>
<tr><td>Это ещё правда?</td><td>Свежесть</td><td class="tdacc">stale_after</td></tr>
<tr><td>Это текущая версия?</td><td>Жизненный цикл</td><td class="tdacc">status, superseded_by</td></tr>
<tr><td>Число посчитано как положено?</td><td>Аттестация</td><td class="tdacc">Attested Computation</td></tr></tbody>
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
OKF опубликовали в Google Cloud в июне 2026, через 69 дней после гиста Karpathy. Сейчас актуальна версия 0.3. Назначение формата: универсальный формат, который могут писать люди, агенты и пайплайны, и читать агенты, интерфейсы, поисковые индексы и обычный код. Формат намеренно минимальный: стандартизирует только то, что делает корпус самоописывающимся, остальное решает автор. Главная мысль v0.2–0.3: когда страницы пишут агенты, Markdown с фронтматтером не отвечает на пять вопросов — откуда это, можно ли верить, правда ли ещё, текущая ли версия и посчитано ли число одобренным способом. OKF делает эти пять вещей полями первого класса.
-->
