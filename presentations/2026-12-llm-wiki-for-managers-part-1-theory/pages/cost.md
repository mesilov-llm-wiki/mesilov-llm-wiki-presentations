---
layout: none
section: "Экономика и пределы масштаба"
---

<section id="cost" class="deck">
<div class="head rise">
<h2 class="wk-title">Сколько токенов читается на вопрос</h2>
</div>
<div class="row rise" style="--i:1; align-items:stretch">
<div class="card ragcard grow">
<p class="tag" style="color:#2F5D8A">RAG · ТОП-5 ЧАНКОВ</p>
<p class="big" style="color:#2F5D8A">≈4 000</p>
<p class="small">Разово: эмбеддинг источников</p>
</div>
<div class="card wikicard grow">
<p class="tag">LLM-ВИКИ · ИНДЕКС + 5 СТРАНИЦ</p>
<p class="big">≈14 000</p>
<p class="small">Разово: ≈3,6 млн токенов на ingest 100 источников</p>
</div>
<div class="card grow">
<p class="tag" style="color:#4D5466">ДЛИННЫЙ КОНТЕКСТ · ВСЁ</p>
<p class="big" style="color:#1B2030">≈667 000</p>
<p class="small">Разово: ничего</p>
</div>
</div>
<div class="row rise" style="--i:2; align-items:stretch">
<div class="card grow"><p class="strong">≈6 вопросов — и вики окупает весь ingest по сравнению с длинным контекстом</p></div>
<div class="card grow"><p class="strong">Против RAG вики не выигрывает никогда: она читает больше и платит за качество — связи и противоречия уже записаны</p></div>
</div>
<p class="small rise" style="--i:3">Допущения:<span class="wk-sup">[1]</span> 100 источников × 5000 слов; 300 страниц × 600 слов; строка индекса — 25 слов; чанк — 800 токенов.</p>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://www.taskade.com/blog/llm-wiki-explained" target="_blank">J. Xie, LLM Wiki Explained</a> <span class="wk-host">— taskade.com</span></li>
</ol>
</div>
</section>

<!--
Считаем токены, а не деньги: цены за токен меняются каждые несколько месяцев. Один ingest — около 36 000 токенов: сам источник, индекс, чтение и переписывание примерно 12 страниц. Два вывода. Против длинного контекста вики окупает весь ingest примерно за 6 вопросов. Против RAG по токенам она не выигрывает никогда. Для простого lookup эта дополнительная работа потрачена зря, для вопроса поперёк десяти документов она и есть ответ.
-->
