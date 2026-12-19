---
layout: none
---

<section id="schema" class="deck alt">
<div class="head rise">
<h2 class="wk-title">Схема — самый важный файл</h2>
</div>
<div class="rowl rise" style="--i:1">
<div class="col grow" style="gap:32px">
<p class="quote">«…то, что делает LLM дисциплинированным обслуживателем вики, а не универсальным чат-ботом».</p>
<p class="cite">— Karpathy о файле схемы, «ключевом конфигурационном файле»<span class="wk-sup">[1]</span></p>

</div>
<div class="colt" style="width:760px; flex:none">
<p class="code"><span class="k"># AGENTS.md</span><br><span class="k">## Типы страниц</span><br>entity · concept · source · comparison<br><span class="k">## Именование</span><br>kebab-case, один концепт — один файл<br><span class="k">## Ingest</span><br>1. резюме → wiki/sources/<br>2. обновить связанные страницы<br>3. строка в index.md и log.md<br><span class="k">## Правило</span><br>каждое утверждение — со ссылкой на raw/</p>
<p class="small">Набросок схемы для вики по конкурентам</p>
</div>
</div>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f" target="_blank">Karpathy, LLM Wiki</a> <span class="wk-host">— gist.github.com</span></li>
<li><a href="https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" target="_blank">Effective context engineering for AI agents</a> <span class="wk-host">— anthropic.com</span></li>
</ol>
</div>
</section>

<!--
Файл схемы люди пропускают чаще всего, а он важнее всего. Это CLAUDE.md или AGENTS.md: типы страниц, именование, стиль ссылок и что делать при ingest, query и lint. Справа — мой набросок, не цитата из гиста. Практический совет: дайте агенту сам гист Karpathy и попросите написать такую схему под вашу тему.
-->
