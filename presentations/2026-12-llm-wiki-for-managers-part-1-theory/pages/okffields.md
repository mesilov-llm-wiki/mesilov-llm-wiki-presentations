---
layout: none
---

<section id="okffields" class="deck alt">
<div class="head rise">
<h2 class="wk-title">Поля концепта в OKF v0.3: обязательно только type</h2>
</div>
<div class="row rise" style="--i:1; align-items:stretch; gap:24px">
<div class="card grow" style="padding:28px 32px">
<p class="tag">ОПИСАНИЕ</p>
<table class="tbl" style="font-size:24px">
<tbody><tr><td style="width:38%" class="tdacc"><b>type</b> *</td><td>Вид концепта: Metric, Playbook, BigQuery Table. Свободная строка, реестра нет</td></tr>
<tr><td class="tdacc">title</td><td>Имя для людей; нет — берут из имени файла</td></tr>
<tr><td class="tdacc">description</td><td>Одна фраза для индекса, поиска и превью</td></tr>
<tr><td class="tdacc">resource</td><td>URI описываемого объекта: таблицы, API</td></tr>
<tr><td class="tdacc">tags</td><td>Сквозные категории</td></tr>
<tr><td class="tdacc">x-&lt;автор&gt;-&lt;имя&gt;</td><td>Свои ключи; читатель обязан их сохранять</td></tr></tbody>
</table>
</div>
<div class="card wikicard grow" style="padding:28px 32px">
<p class="tag">ПРОИСХОЖДЕНИЕ · ДОВЕРИЕ · ЖИЗНЕННЫЙ ЦИКЛ</p>
<table class="tbl" style="font-size:24px">
<tbody><tr><td style="width:38%" class="tdacc">sources[]</td><td>Из чего сделано: resource *, id, author, usage_count, last_modified</td></tr>
<tr><td class="tdacc">usage_window</td><td>Период, за который считали usage_count</td></tr>
<tr><td class="tdacc">generated</td><td>Кто написал (by *) и когда менялся смысл (at)</td></tr>
<tr><td class="tdacc">verified[]</td><td>Кто и когда подтвердил: by *, at *</td></tr>
<tr><td class="tdacc">status</td><td>draft · stable (по умолчанию) · deprecated</td></tr>
<tr><td class="tdacc">superseded_by</td><td>Путь к замене устаревшего концепта</td></tr>
<tr><td class="tdacc">stale_after</td><td>Дата, после которой надо перепроверить</td></tr></tbody>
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
Звёздочка — обязательный ключ. Слева — описание концепта: type, единственное всегда обязательное поле, плюс title, description, resource и tags. Свои поля можно добавлять где угодно; рекомендация 0.3 — называть их x-автор-имя, такие имена будущие версии не займут. Читатель обязан не только принять незнакомый ключ, но и сохранить его, если правит файл. Справа — три семейства из v0.2, уточнённые в 0.3. sources — список материалов с объективными сигналами: автор, сколько раз этим пользовались, когда источник менялся. Оценку доверия OKF не хранит: она субъективна и быстро стареет — читатель выводит её сам. Для отдельного утверждения в тексте ставят сноску с id источника. generated и verified разделены нарочно: кто написал — не обязательно тот, кто проверил. Новое в 0.3 — superseded_by: при переименовании оставляют короткий deprecated-концепт со ссылкой на новый путь, и старые ссылки не ломаются.
-->
