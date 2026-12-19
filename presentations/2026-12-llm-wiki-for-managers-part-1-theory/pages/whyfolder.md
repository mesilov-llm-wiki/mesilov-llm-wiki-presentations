---
layout: none
---

<section id="whyfolder" class="deck alt">
<div class="head rise">
<h2 class="wk-title">Почему папка часто бьёт RAG</h2>
</div>
<div class="rise" style="--i:1; display:grid; grid-template-columns:repeat(2, 1fr); gap:24px">
<div class="card" style="padding:28px; gap:10px">
<p class="tag">КОДИНГОВЫЕ АГЕНТЫ</p>
<p class="strong">Claude Code ушёл с RAG на агентный поиск<span class="wk-sup">[1]</span></p>
<p class="small">Тарик Шихипар: RAG для поиска контекста — «возможно, антипаттерн»<span class="wk-sup">[2]</span> для кодинговых агентов</p>
</div>
<div class="card" style="padding:28px; gap:10px">
<p class="tag">LOCOMO · LETTA, АВГ. 2025 · БЕНЧМАРК ВЕНДОРА<span class="wk-sup">[3]</span></p>
<p class="small">Агент с обычными файлами</p>
<div class="row" style="gap:16px; align-items:center"><div class="hbar" style="width:444px"></div><p class="strong">74,0%</p></div>
<p class="small">Графовая память Mem0</p>
<div class="row" style="gap:16px; align-items:center"><div class="hbar hbar2" style="width:411px"></div><p class="strong">68,5%</p></div>
</div>
<div class="card" style="padding:28px; gap:10px">
<p class="tag">ANTHROPIC, СЕНТ. 2024</p>
<p class="strong">База меньше 200 000 токенов (~500 страниц) — кладите всё в промпт<span class="wk-sup">[4]</span></p>
<p class="small">Contextual Retrieval: −49% провалов поиска, с реранкингом −67%</p>
</div>
<div class="card" style="padding:28px; gap:10px">
<p class="tag">KARPATHY, АПР. 2026</p>
<p class="strong">Индекс работает «при умеренном масштабе»<span class="wk-sup">[5]</span></p>
<p class="small">…и избавляет от embedding-инфраструктуры. Но он не говорит, что поиск устарел.</p>
</div>
</div>
<p class="key rise" style="--i:2">Общая причина: модель 2026 года сама читает оглавление и выбирает, что открыть.</p>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://x.com/bcherny/status/2017824286489383315" target="_blank">Boris Cherny, пост об агентном поиске</a> <span class="wk-host">— x.com</span></li>
<li><a href="https://blog.southparkcommons.com/p/how-to-get-the-most-out-of-claude" target="_blank">How to Get the Most Out of Claude Code</a> <span class="wk-host">— southparkcommons.com</span></li>
<li><a href="https://www.letta.com/blog/benchmarking-ai-agent-memory" target="_blank">Letta, Is a Filesystem All You Need?</a> <span class="wk-host">— letta.com</span></li>
<li><a href="https://www.anthropic.com/engineering/contextual-retrieval" target="_blank">Introducing Contextual Retrieval</a> <span class="wk-host">— anthropic.com</span></li>
<li><a href="https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f" target="_blank">Karpathy, LLM Wiki</a> <span class="wk-host">— gist.github.com</span></li>
</ol>
</div>
</section>

<!--
Четыре источника указывают в одну сторону, но у каждого свои границы. Claude Code — про кодовые базы, не про любые данные. Letta — один бенчмарк от вендора на разговорной памяти, и их файловый поиск сам по себе семантический; вывод скромный: специализированная память не обошла самый простой дизайн. Anthropic — малым коллекциям не нужен конвейер. Karpathy — самое осторожное заявление. Общая причина: модель 2023 года требовала, чтобы кто-то выбрал ей материал, модель 2026 года выбирает сама. Леса, помогавшие старой модели, теперь мешают.
-->
