---
layout: none
section: "Риски"
---

<section id="cascade" class="deck">
<div class="head rise">
<h2 class="wk-title">Главный риск — уверенная ошибка</h2>
</div>
<div class="rowl rise" style="--i:1">
<div class="col" style="width:640px; flex:none; gap:8px">
<p class="node">1. Агент неверно понял источник</p>
<x-shape kind="arrow-down" class="arrowd"></x-shape>
<p class="node">2. Ошибка на странице-резюме</p>
<x-shape kind="arrow-down" class="arrowd"></x-shape>
<p class="node">3. Страница понятия повторяет её</p>
<x-shape kind="arrow-down" class="arrowd"></x-shape>
<p class="node">4. Ответ ссылается на эту страницу</p>
<x-shape kind="arrow-down" class="arrowd"></x-shape>
<p class="node nodeink">5. Ответ записан как новая страница</p>
</div>
<div class="col grow">
<p class="quote">Устаревшая база выглядит как незнание. Устаревшая вики — как уверенная дезинформация.</p>
<p class="key">Защита</p>
<ul class="lst">
<li>Сырые источники неизменяемы — любую страницу можно пересобрать</li>
<li>Ссылка на источник у каждого утверждения</li>
<li>Обрабатывать по одному и читать каждое резюме — так делает сам Karpathy<span class="wk-sup">[1]</span></li>
</ul>
<p class="small">Ещё режимы сбоя: устаревание · выдуманные ссылки · дрейф типов · самоцитирование · конфликты записи · нет контроля доступа</p>
</div>
</div>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f" target="_blank">Karpathy, LLM Wiki</a> <span class="wk-host">— gist.github.com</span></li>
</ol>
</div>
</section>

<!--
Вики сбоит там, где RAG не сбоит. Свойство, из-за которого вики накапливает ценность — запись ответов обратно, — это же свойство распространяет ошибку. Защита — первый слой: раз сырые источники никогда не редактируются, любую страницу можно пересобрать из них. Другие режимы сбоя и смягчение: устаревание — плановый lint и срок годности; выдуманные ссылки — проверка ссылок; дрейф типов — закрытый список типов в схеме; самоцитирование — ссылка на источник для каждого утверждения; конфликты записи — git и один пишущий на страницу; доступ — разделять папки по аудиториям.
-->
