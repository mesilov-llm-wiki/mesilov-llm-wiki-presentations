---
layout: none
---

<section id="ontology" class="deck">
<div class="head rise">
<h2 class="wk-title">type — свободная метка</h2>
</div>
<div class="rowl rise" style="--i:1">
<div class="col grow" style="gap:28px">
<p class="body">Значения type «не регистрируются централизованно»<span class="wk-sup">[1]</span>. Один бандл пишет «таблица», другой — «реляционный актив»: оба валидны, но общий агент их не сведёт.</p>
<p class="quote">«Pydantic у двери, онтология у бухгалтерской книги».</p>
<p class="cite">— Frank Coyle, UC Berkeley, 2026<span class="wk-sup">[2]</span></p>
<p class="key">Снисходительно читай, строго пиши.</p>
</div>
<div class="col" style="width:760px; flex:none; gap:0px">
<div class="row wikicard" style="gap:24px; padding:24px 28px; border:2px solid #E0B998; border-radius:16px 16px 0 0"><p class="strong" style="width:240px; flex:none">Формат (OKF)</p><p class="body">Это валидный файл?</p></div>
<div class="row" style="gap:24px; padding:24px 28px; background:#FBFAF6; border:2px solid #DDD6C6; border-top:none"><p class="strong" style="width:240px; flex:none">Словарь</p><p class="body">Тип из согласованного списка?</p></div>
<div class="row" style="gap:24px; padding:24px 28px; background:#FBFAF6; border:2px solid #DDD6C6; border-top:none"><p class="strong" style="width:240px; flex:none">Правила</p><p class="body">Такое содержимое возможно?</p></div>
<div class="row" style="gap:24px; padding:24px 28px; background:#FBFAF6; border:2px solid #DDD6C6; border-top:none; border-radius:0 0 16px 16px"><p class="strong" style="width:240px; flex:none">Проверка</p><p class="body">Кто-то это подтвердил?</p></div>
<p class="small" style="margin-top:16px">OKF стандартизирует только контейнер — не смысл внутри.</p>
</div>
</div>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md" target="_blank">Open Knowledge Format v0.3, SPEC.md</a> <span class="wk-host">— github.com</span></li>
<li><a href="https://ai.engineer/talks/ontologies-for-agentic-systems" target="_blank">F. Coyle, Why Agentic Systems Need Ontologies</a> <span class="wk-host">— ai.engineer</span></li>
</ol>
</div>
</section>

<!--
OKF требует только поле type, и это свободная метка. Две команды могут написать валидные бандлы, которые общий агент не сможет объединить. Чинит это онтология — общий список типов и правил. Coyle: проверки типов ловят искажённый ввод, правила домена ловят второй возврат по одному заказу. Пример из жизни: Lassie, автоматизирующая биллинг стоматологий, рассказывала a16z, что им пришлось строить онтологию, чтобы все в экосистеме одинаково понимали «страховое требование». Практическое правило: прочесть неаккуратную страницу стоит одного повтора, записать неверный факт — всех последующих ответов.
-->
