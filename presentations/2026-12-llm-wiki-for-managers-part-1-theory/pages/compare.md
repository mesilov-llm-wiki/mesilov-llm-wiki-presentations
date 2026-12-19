---
layout: none
section: "LLM-вики против RAG и длинного контекста"
---

<section id="compare" class="deck">
<div class="head rise">
<h2 class="wk-title">RAG, длинный контекст, LLM-вики</h2>
</div>
<div class="rise" style="--i:1">
<table class="tbl">
<thead><tr class="thr"><th style="width:24%"></th><th style="width:24%">RAG</th><th style="width:24%">Длинный контекст</th><th>LLM-вики</th></tr></thead>
<tbody><tr><td class="tdsoft">Когда идёт работа</td><td>На каждый вопрос</td><td>На каждый вопрос</td><td class="tdacc">Один раз на источник, при ingest</td></tr>
<tr><td class="tdsoft">Что читает модель</td><td>Лучшие совпавшие чанки</td><td>Всю коллекцию</td><td class="tdacc">Индекс, затем несколько страниц</td></tr>
<tr><td class="tdsoft">Знание накапливается</td><td>Нет</td><td>Нет</td><td class="tdacc">Да</td></tr>
<tr><td class="tdsoft">Главный сбой</td><td>Нужный чанк не найден</td><td>Цена; факты теряются в середине промпта<span class="wk-sup">[1]</span></td><td class="tdacc">Доверились неверной странице</td></tr></tbody>
</table>
</div>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://arxiv.org/abs/2307.03172" target="_blank">Liu et al., Lost in the Middle</a> <span class="wk-host">— arxiv.org</span></li>
</ol>
</div>
</section>

<!--
Сводная таблица. Обратите внимание на последнюю строку: у каждого подхода свой характерный сбой. У вики он самый коварный — неверная страница выглядит как факт. Где что подходит: 50 документов с вопросами поперёк — вики; 20 документов на разовый анализ — длинный контекст, ноль настройки; 2 миллиона тикетов — RAG; цены и остатки, меняющиеся ежечасно, — RAG или прямой запрос к системе; разные права у разных пользователей — RAG с фильтрами доступа.
-->
