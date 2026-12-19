---
layout: none
section: "Как устроена LLM-вики: три слоя, три операции, два файла"
---

<section id="layers" class="deck">
<div class="head rise">
<h2 class="wk-title">Три слоя</h2>
</div>
<div class="host rise" style="--i:1">
<div class="agent" style="left:632px; top:0px; width:400px; height:96px"><p class="agent-t">ИИ-агент</p></div>
<div class="card" style="position:absolute; left:0px; top:216px; width:512px; height:384px">
<p class="tag">01</p>
<h3 class="h3">Сырые источники</h3>
<p class="small">Статьи, научные работы, расшифровки, данные</p>
<p class="small">Собирает человек</p>
<p class="strong" style="font-size:24px">Неизменяемы — только чтение</p>
</div>
<div class="card wikicard" style="position:absolute; left:576px; top:216px; width:512px; height:384px">
<p class="tag">02</p>
<h3 class="h3">Вики</h3>
<p class="small">Резюме, страницы сущностей и понятий, сравнения</p>
<p class="small">Пишет агент</p>
<p class="strong" style="font-size:24px">«Вы её читаете; LLM её пишет»<span class="wk-sup">[1]</span></p>
</div>
<div class="card" style="position:absolute; left:1152px; top:216px; width:512px; height:384px">
<p class="tag">03</p>
<h3 class="h3">Схема</h3>
<p class="small">Один файл инструкций: CLAUDE.md<span class="wk-sup">[2]</span> или AGENTS.md<span class="wk-sup">[3]</span></p>
<p class="small">Пишут человек и агент вместе</p>
<p class="strong" style="font-size:24px">Правила имён и связей</p>
</div>
<x-connector class="conn" x1="256" y1="216" x2="632" y2="48" route="vh"></x-connector>
<x-connector class="conn" x1="1408" y1="216" x2="1032" y2="48" route="vh"></x-connector>
<x-connector class="conn" x1="832" y1="96" x2="832" y2="216"></x-connector>
<p class="clabel" style="left:300px; top:2px; width:280px">читает</p>
<p class="clabel" style="left:1092px; top:2px; width:280px; text-align:right">задаёт правила</p>
<p class="clabel" style="left:852px; top:138px; width:280px">пишет и обновляет</p>
</div>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f" target="_blank">Karpathy, LLM Wiki</a> <span class="wk-host">— gist.github.com</span></li>
<li><a href="https://code.claude.com/docs/en/memory" target="_blank">How Claude remembers your project</a> <span class="wk-host">— code.claude.com</span></li>
<li><a href="https://agents.md/" target="_blank">AGENTS.md</a> <span class="wk-host">— agents.md</span></li>
</ol>
</div>
</section>

<!--
Три слоя. Сырые источники неизменяемы: агент их читает и никогда не редактирует — это страховка, к которой мы вернёмся в разделе о рисках. Вики целиком пишет агент. Схема — один файл инструкций, который задаёт, как страницы называются, связываются и обновляются.
-->
