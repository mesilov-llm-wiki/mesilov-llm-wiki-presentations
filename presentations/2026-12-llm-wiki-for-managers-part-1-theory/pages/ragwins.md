---
layout: none
---

<section id="ragwins" class="deck">
<div class="head rise">
<h2 class="wk-title">Что выбрать?</h2>
</div>
<div class="dt rise" style="--i:1">
<div class="dtrow">
<p class="node nodeleft dtq">1. Документов больше десятков тысяч?</p>
<div class="dtyes"><p class="small">да</p><x-shape kind="arrow-right" class="arrow"></x-shape></div>
<p class="node noderag dta">RAG или гибридный поиск</p>
</div>
<div class="dtno"><x-shape kind="arrow-down" class="arrowd"></x-shape><p class="small">нет</p></div>
<div class="dtrow">
<p class="node nodeleft dtq">2. Данные меняются раз в час или чаще?</p>
<div class="dtyes"><p class="small">да</p><x-shape kind="arrow-right" class="arrow"></x-shape></div>
<p class="node noderag dta">Запрашивайте живую систему</p>
</div>
<div class="dtno"><x-shape kind="arrow-down" class="arrowd"></x-shape><p class="small">нет</p></div>
<div class="dtrow">
<p class="node nodeleft dtq">3. У пользователей разный доступ к документам?</p>
<div class="dtyes"><p class="small">да</p><x-shape kind="arrow-right" class="arrow"></x-shape></div>
<p class="node noderag dta">RAG с фильтрами доступа</p>
</div>
<div class="dtno"><x-shape kind="arrow-down" class="arrowd"></x-shape><p class="small">нет</p></div>
<div class="dtrow">
<p class="node nodeleft dtq">4. Вопросы требуют синтеза по файлам?</p>
<div class="dtyes"><p class="small">да</p><x-shape kind="arrow-right" class="arrow"></x-shape></div>
<p class="node nodewiki dta">Постройте LLM-вики</p>
</div>
<div class="dtno"><x-shape kind="arrow-down" class="arrowd"></x-shape><p class="small">нет</p></div>
<div class="dtrow">
<p class="node nodeleft dtq">Положите файлы прямо в промпт<span class="wk-sup">[1]</span></p>
</div>
</div>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://www.anthropic.com/engineering/contextual-retrieval" target="_blank">Introducing Contextual Retrieval</a> <span class="wk-host">— anthropic.com</span></li>
</ol>
</div>
</section>

<!--
Дерево решений. Ещё два случая, где вики трудно: точное совпадение — резюме может потерять единственное нужное число, ищите по сырым источникам; юридические и аудиторские записи — переписанная страница не оригинал, нужен исходный документ с цитатой. Многие продакшн-системы используют и вики, и RAG.
-->
