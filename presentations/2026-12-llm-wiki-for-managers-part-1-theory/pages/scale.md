---
layout: none
---

<section id="scale" class="deck alt">
<div class="head rise">
<h2 class="wk-title">Индекс растёт со страницами</h2>
</div>
<div class="rowl rise" style="--i:1">
<div class="col" style="width:760px; flex:none; gap:16px">
<p class="strong">Токены индекса перед каждым ответом</p>
<div class="bars">
<div class="barcol"><p class="barval">≈3 тыс.</p><div class="bar" style="height:4px"></div></div>
<div class="barcol"><p class="barval">≈10 тыс.</p><div class="bar" style="height:9px"></div></div>
<div class="barcol"><p class="barval">≈33 тыс.</p><div class="bar" style="height:30px"></div></div>
<div class="barcol"><p class="barval">≈100 тыс.</p><div class="bar" style="height:90px"></div></div>
<div class="barcol"><p class="barval">≈333 тыс.</p><div class="bar" style="height:300px"></div></div>
</div>
<div class="barlabels"><p class="barlab">100</p><p class="barlab">300</p><p class="barlab">1 000</p><p class="barlab">3 000</p><p class="barlab">10 000</p></div>
<p class="small">Страниц в вики. Расчёт: 25 слов на строку индекса.</p>
</div>
<div class="col grow">
<table class="tbl">
<thead><tr class="thr"><th style="width:36%">Размер</th><th>Как агент находит страницы</th></tr></thead>
<tbody><tr><td>До 100 страниц</td><td>Только index.md</td></tr>
<tr><td class="tdacc">Сотни (Karpathy)<span class="wk-sup">[1]</span></td><td class="tdacc">index.md + текстовый поиск</td></tr>
<tr><td>Тысячи</td><td>Индексы по папкам + поиск</td></tr>
<tr><td>Десятки тысяч</td><td>Гибридный поиск по страницам</td></tr></tbody>
</table>
<div class="card" style="padding:24px">
<p class="small">M. Tuszynski, авг. 2026<span class="wk-sup">[2]</span>: дрейф линта — около 300 страниц; индекс перестал помещаться на ~100 000 токенов → добавил векторный индекс Postgres.</p>
</div>
</div>
</div>
<div class="kp rise" style="--i:2">
<div class="kp-photo"><img src="/deck-assets/karpathy-openai-2019.png" alt="Andrej Karpathy выступает с докладом, 2019"></div>
<div class="kp-say">
<p class="kp-bubble">Попробуй qmd<span class="wk-sup">[3]</span></p>
<p class="kp-cap">Andrej Karpathy. Фото: Gladwin Analytics, CC BY 3.0<span class="wk-sup">[4]</span></p>
</div>
</div>
<div class="wk-refs-pin">
<ol class="wk-reflist">
<li><a href="https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f" target="_blank">Karpathy, LLM Wiki</a> <span class="wk-host">— gist.github.com</span></li>
<li><a href="https://www.mpt.solutions/karpathys-llm-wiki-works-heres-what-broke-when-i-ran-it-at-real-scale/" target="_blank">M. Tuszynski, What Broke at Real Scale</a> <span class="wk-host">— mpt.solutions</span></li>
<li><a href="https://github.com/tobi/qmd" target="_blank">qmd</a> <span class="wk-host">— github.com</span></li>
<li><a href="https://commons.wikimedia.org/wiki/File:Andrej_Karpathy,_OpenAI.png" target="_blank">Andrej Karpathy, OpenAI</a> <span class="wk-host">— commons.wikimedia.org</span></li>
</ol>
</div>
</section>

<style>
#scale .kp { display: flex; align-items: center; gap: 40px; }
#scale .kp-photo { width: 164px; height: 164px; flex: none; border-radius: 50%; overflow: hidden; border: 4px solid var(--accent); box-sizing: border-box; background: var(--card); }
#scale .kp-photo img { position: absolute; width: 240px; max-width: none; left: -40px; top: -6px; }
#scale .kp-say { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
#scale .kp-bubble { position: relative; background: var(--accent); color: #FBF6EE; font-family: 'Manrope', Arial, sans-serif; font-size: 52px; font-weight: 800; line-height: 1; letter-spacing: -1px; padding: 24px 40px 26px; border-radius: 28px; }
#scale .kp-bubble::before { content: ''; position: absolute; left: -24px; top: 50%; transform: translateY(-50%); border-style: solid; border-width: 14px 26px 14px 0; border-color: transparent var(--accent) transparent transparent; }
#scale .kp-bubble .wk-sup { color: #FBE3CF; font-size: 0.38em; letter-spacing: 0; margin-left: 6px; vertical-align: 1.1em; }
#scale .kp-cap { font-size: 18px; line-height: 1.3; color: var(--soft); }
</style>

<!--
Индекс — та часть, которая задаёт предел: его длина растёт с каждой страницей, а агент читает его перед каждым ответом. При 300 страницах это мелочь, при 10 000 — больше многих целых промптов. Цифра Karpathy — около 100 источников и сотен страниц; жёсткий потолок ни один первоисточник не подтверждает. OKF разрешает index.md в каждом каталоге: верхний индекс, затем индекс папки, затем один файл. Это та же progressive disclosure, что у agent skills. Отчёт Tuszynski — последняя строка таблицы, достигнутая на практике.

Ирония: инструмент, который сам Karpathy предлагает для вики, переросшей индекс, — qmd, локальный гибридный BM25/векторный поиск с LLM-реранкингом. Поиск не умер, он сменил место в архитектуре: из центра — на край, из конвейера, который бежит до того, как агент подумал, — в инструменты, которые агент вызывает сам. Это называют agentic retrieval.
-->
