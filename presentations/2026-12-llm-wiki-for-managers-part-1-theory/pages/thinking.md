---
layout: none
---

<section id="thinking" class="deck">
<div class="head rise">
<h2 class="wk-title">Когда происходит «мышление»</h2>
</div>
<div class="col rise" style="--i:1; gap:16px">
<p class="tag" style="color:#2F5D8A">RAG · ДУМАЕТ НА КАЖДОМ ВОПРОСЕ<span class="wk-sup">[1]</span></p>
<div class="row" style="gap:12px; align-items:stretch">
<p class="node noderag tnode">Вопрос</p>
<x-shape kind="arrow-right" class="arrow"></x-shape>
<p class="node noderag tnode">Векторный поиск</p>
<x-shape kind="arrow-right" class="arrow"></x-shape>
<p class="node noderag tnode">Топ-чанки</p>
<x-shape kind="arrow-right" class="arrow"></x-shape>
<p class="node noderag tnode">Модель заново связывает фрагменты</p>
<x-shape kind="arrow-right" class="arrow"></x-shape>
<p class="node noderag tnode">Ответ</p>
</div>
</div>
<div class="col rise" style="--i:2; gap:16px">
<p class="tag">LLM-ВИКИ · ДУМАЕТ ОДИН РАЗ, ПРИ ЗАПИСИ<span class="wk-sup">[2]</span></p>
<div class="row" style="gap:12px; align-items:stretch">
<p class="node nodewiki tnode">Новый источник</p>
<x-shape kind="arrow-right" class="arrow"></x-shape>
<p class="node nodewiki tnode">Агент читает один раз</p>
<x-shape kind="arrow-right" class="arrow"></x-shape>
<p class="node nodewiki tnode">Страницы обновлены и связаны</p>
<p class="small" style="width:96px; flex:none; align-self:center; text-align:center">потом</p>
<p class="node nodewiki tnode">Вопрос</p>
<x-shape kind="arrow-right" class="arrow"></x-shape>
<p class="node nodewiki tnode">Индекс, затем нужные страницы</p>
<x-shape kind="arrow-right" class="arrow"></x-shape>
<p class="node nodewiki tnode">Ответ</p>
</div>
</div>
<div class="spacer"></div>
<p class="quote rise" style="--i:3">RAG думает над фрагментами в момент вопроса. Вики думает в момент записи — а потом читает готовое.</p>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://arxiv.org/abs/2005.11401" target="_blank">Lewis et al., Retrieval-Augmented Generation</a> <span class="wk-host">— arxiv.org</span></li>
<li><a href="https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f" target="_blank">Karpathy, LLM Wiki</a> <span class="wk-host">— gist.github.com</span></li>
</ol>
</div>
</section>

<style>
.tnode { flex: 1; display: flex; align-items: center; justify-content: center; padding: 16px 18px; }
</style>

<!--
Главный слайд доклада. RAG, длинный контекст и LLM-вики различаются тем, когда происходит «мышление». RAG и длинный контекст думают в момент вопроса: первый над фрагментами, второй над всем сразу. LLM-вики думает в момент записи и позже читает готовые страницы, где связи и противоречия уже записаны. OKF — не четвёртый подход, а файловый формат для вики.
-->
