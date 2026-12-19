---
layout: none
section: "Проблема RAG и идея LLM-вики"
---

<section id="problem" class="deck dark center">
<p class="eyebrow rise">ПРОБЛЕМА</p>
<p class="bigquote rise" style="--i:1; max-width:1520px">«LLM заново открывает знание с нуля на каждом вопросе. Накопления не происходит».</p>
<p class="cite rise" style="--i:1">— Andrej Karpathy, LLM Wiki, 4 апреля 2026<span class="wk-sup">[1]</span></p>
<p class="body rise" style="--i:2; max-width:1300px; margin-top:40px">В RAG модель под каждый вопрос получает новый набор фрагментов текста — и каждый раз заново связывает их между собой.</p>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f" target="_blank">Karpathy, LLM Wiki</a> <span class="wk-host">— gist.github.com</span></li>
</ol>
</div>
</section>

<!--
Это ключевая претензия к RAG. Retrieval-augmented generation под каждый вопрос достаёт новые чанки, и модель снова и снова делает одну и ту же работу по их связыванию. Ничего не накапливается: вчерашний хороший ответ сегодня никак не помогает.
-->
