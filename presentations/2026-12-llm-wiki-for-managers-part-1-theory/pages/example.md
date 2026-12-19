---
layout: none
---

<section id="example" class="deck">
<div class="head rise">
<h2 class="wk-title">Как выглядит папка</h2>
</div>
<div class="row rise" style="--i:1; gap:48px">
<p class="code" style="width:700px; flex:none; box-sizing:border-box">research-wiki/<br>├── AGENTS.md&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="c">схема</span><br>├── raw/&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="c">неизменяемые источники</span><br>│&nbsp;&nbsp;&nbsp;├── 2026-04-02-pricing-acme.md<br>│&nbsp;&nbsp;&nbsp;└── 2026-04-09-earnings-call.md<br>└── wiki/<br>&nbsp;&nbsp;&nbsp;&nbsp;├── index.md&nbsp;&nbsp;&nbsp;<span class="c">каталог</span><br>&nbsp;&nbsp;&nbsp;&nbsp;├── log.md&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="c">дневник</span><br>&nbsp;&nbsp;&nbsp;&nbsp;├── overview.md<br>&nbsp;&nbsp;&nbsp;&nbsp;├── entities/<br>&nbsp;&nbsp;&nbsp;&nbsp;├── concepts/<br>&nbsp;&nbsp;&nbsp;&nbsp;└── sources/</p>
<div class="col grow">
<p class="tag">wiki/concepts/usage-based-pricing.md</p>
<p class="codelight"><span class="k"># Оплата по потреблению</span><br>Оплата за объём работы, а не за места.<br>Три из пяти вендоров перешли на неё<br>с января по апрель 2026.<br>- Приняли: [Acme](../entities/acme-corp.md)<br>- Противоречит: [звонку Q1](../sources/q1.md)<br>Источники: [тарифы Acme](../sources/acme.md)</p>
<p class="body">Обычный Markdown в git: история версий, ветки и совместная работа — бесплатно.<span class="wk-sup">[1]</span></p>
</div>
</div>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f" target="_blank">Karpathy, LLM Wiki</a> <span class="wk-host">— gist.github.com</span></li>
</ol>
</div>
</section>

<!--
Место для живого демо: открыть такую папку в редакторе или Obsidian, добавить один источник в raw/ и попросить агента сделать ingest — показать резюме и diff. Страница — обычный Markdown со ссылками, без специального просмотрщика. Karpathy: «вики — это просто git-репозиторий из markdown-файлов». Её можно заархивировать и через год отдать другой модели.
-->
