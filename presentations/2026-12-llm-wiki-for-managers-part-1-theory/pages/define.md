---
layout: none
section: "Проблема RAG и идея LLM-вики"
---

<section id="define" class="deck">
<div class="head rise">
<h2 class="wk-title">Что такое LLM-вики</h2>
</div>
<div class="rowl rise" style="--i:1">
<div class="col grow">
<p class="quote">Папка связанных Markdown-файлов<span class="wk-sup">[1]</span>, которые модель пишет и обслуживает за вас.</p>
<ul class="lst">
<li>Вы добавляете источники и задаёте вопросы</li>
<li>Модель читает каждый источник один раз и обновляет все затронутые страницы</li>
<li>Ответы начинаются с уже готовых страниц</li>
</ul>
<p class="key">Знание компилируется один раз — и дальше поддерживается.</p>
</div>
<div class="card" style="width:600px; flex:none; gap:24px">
<p class="tag">РАБОЧАЯ ДОГОВОРЁННОСТЬ</p>
<div class="row" style="gap:20px; align-items:center"><p class="strong" style="width:200px">Obsidian<span class="wk-sup">[2]</span></p><x-shape kind="arrow-right" class="arrow"></x-shape><p class="strong">IDE</p></div>
<div class="row" style="gap:20px; align-items:center"><p class="strong" style="width:200px">LLM</p><x-shape kind="arrow-right" class="arrow"></x-shape><p class="strong">программист</p></div>
<div class="row" style="gap:20px; align-items:center"><p class="strong" style="width:200px">Вики</p><x-shape kind="arrow-right" class="arrow"></x-shape><p class="strong">кодовая база</p></div>
<p class="cite">«Obsidian — это IDE; LLM — программист; вики — кодовая база». — Karpathy<span class="wk-sup">[3]</span></p>
</div>
</div>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://daringfireball.net/projects/markdown/" target="_blank">Markdown</a> <span class="wk-host">— daringfireball.net</span></li>
<li><a href="https://obsidian.md/" target="_blank">Obsidian</a> <span class="wk-host">— obsidian.md</span></li>
<li><a href="https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f" target="_blank">Karpathy, LLM Wiki</a> <span class="wk-host">— gist.github.com</span></li>
</ol>
</div>
</section>

<!--
Определение. Главное отличие от RAG — в последней фразе: знание компилируется один раз при добавлении источника, а не собирается заново на каждый вопрос. Самая цитируемая фраза гиста — про IDE, программиста и кодовую базу: вики — это код, а модель — тот, кто его пишет. Obsidian здесь просто удобный просмотрщик.
-->
