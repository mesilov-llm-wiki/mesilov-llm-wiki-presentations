---
layout: none
---

<section id="withllm" class="deck">
<div class="head rise">
<h2 class="wk-title">Два ответа на одну проблему</h2>
</div>
<div class="row rise" style="--i:1; align-items:stretch">
<div class="card ragcard grow" style="gap:16px">
<p class="tag" style="color:#2F5D8A">RAG · RETRIEVAL-AUGMENTED GENERATION</p>
<h3 class="h3">Поиск по кускам<span class="wk-sup">[1]</span></h3>
<p class="body">Документы режут на фрагменты и индексируют. Под каждый вопрос находят похожие фрагменты и подкладывают модели.</p>
<p class="strong">Зачем: модель отвечает по вашим данным, а не по памяти — без дообучения.</p>
<div class="spacer"></div>
<div class="row" style="gap:12px; align-items:center">
<p class="node noderag grow" style="white-space:nowrap; padding:16px 12px">вопрос</p><x-shape kind="arrow-right" class="arrow"></x-shape>
<p class="node noderag grow" style="white-space:nowrap; padding:16px 12px">похожие куски</p><x-shape kind="arrow-right" class="arrow"></x-shape>
<p class="node noderag grow" style="white-space:nowrap; padding:16px 12px">ответ</p>
</div>
</div>
<x-shape kind="arrow-right" class="arrow"></x-shape>
<div class="card wikicard grow" style="gap:16px">
<p class="tag">LLM-ВИКИ</p>
<h3 class="h3">Бюрократ — сама модель<span class="wk-sup">[2]</span></h3>
<p class="body">Модель читает каждый новый источник один раз и обновляет все затронутые страницы. Ответы начинаются с готовых страниц.</p>
<p class="strong">Зачем: знание накапливается, а порядок держит не человек.</p>
<div class="spacer"></div>
<div class="row" style="gap:12px; align-items:center">
<p class="node nodewiki grow" style="white-space:nowrap; padding:16px 12px">источник</p><x-shape kind="arrow-right" class="arrow"></x-shape>
<p class="node nodewiki grow" style="white-space:nowrap; padding:16px 12px">страницы вики</p><x-shape kind="arrow-right" class="arrow"></x-shape>
<p class="node nodewiki grow" style="white-space:nowrap; padding:16px 12px">ответ</p>
</div>
</div>
</div>
<div class="bar-note rise" style="--i:2"><p class="strong">RAG ищет заново на каждый вопрос. Вики один раз записывает знание и дальше поддерживает его.</p></div>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://arxiv.org/abs/2005.11401" target="_blank">Lewis et al., Retrieval-Augmented Generation</a> <span class="wk-host">— arxiv.org</span></li>
<li><a href="https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f" target="_blank">Karpathy, LLM Wiki</a> <span class="wk-host">— gist.github.com</span></li>
</ol>
</div>
</section>

<!--
С приходом LLM появилось два ответа. Первый — RAG, retrieval-augmented generation: документы режут на фрагменты, индексируют, и под каждый вопрос система находит похожие фрагменты и подкладывает их модели. Зачем: модель отвечает по вашим данным, а не по тому, что запомнила при обучении, и для этого не нужно её дообучать. Но RAG ничего не поддерживает в порядке — он только ищет. Второй ответ — LLM-вики: модель сама становится тем бюрократом. Она читает каждый источник один раз, обновляет страницы, и знание накапливается.
-->
