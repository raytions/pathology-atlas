var e=document.getElementById(`compare-data`)?.textContent??`[]`,t=JSON.parse(e),n=new Map(t.map(e=>[e.id,e])),r=Array.from(document.querySelectorAll(`.compare-select`)),i=document.getElementById(`shared-only`),a=document.getElementById(`copy-compare-link`),o=document.getElementById(`compare-root`),s={evaluation:`border-moss/40 bg-moss-soft text-moss`,"fine-tuning":`border-hema/35 bg-hema-soft text-hema`,pretraining:`border-eosin/40 bg-eosin-soft text-eosin`,background:`border-rule bg-paper text-ink-2`};function c(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function l(){let e=new Set,t=[];for(let i of r){let r=i.value;r&&n.has(r)&&!e.has(r)&&(e.add(r),t.push(r))}return t}function u(e){r.forEach((t,n)=>{t.value=e[n]??``}),d()}function d(){let e=l(),t=new URLSearchParams;e.length&&t.set(`m`,e.join(`,`)),i?.checked&&t.set(`shared`,`1`);let r=t.toString();if(history.replaceState(null,``,r?`?${r}`:location.pathname),!o)return;if(!e.length){o.innerHTML=`<p class="text-sm text-ink-2">Select at least one model above or pick a preset to compare.</p>`;return}let a=e.map(e=>n.get(e)),u=a.map(e=>`
      <th scope="col" class="min-w-[13rem] border-b border-rule-strong px-3 py-3 text-left align-top">
        <a href="${c(e.href)}" class="font-serif text-xl font-normal text-ink hover:text-hema">${c(e.name)}</a>
        <span class="mt-0.5 block text-xs font-normal text-ink-3">${c(e.category)}${e.year?` · ${e.year}`:``}</span>
      </th>
    `).join(``),d=(e,t)=>`
      <tr class="border-b border-rule align-top">
        <th scope="row" class="field-label w-40 py-3 pr-4 text-left font-normal">${c(e)}</th>
        ${a.map(e=>`<td class="px-3 py-3 text-sm text-ink">${t(e)}</td>`).join(``)}
      </tr>
    `,f=new Map;for(let e of a){let t=new Set;for(let n of e.relations)f.has(n.dataset)||f.set(n.dataset,{id:n.dataset,title:n.datasetTitle,href:n.datasetHref,count:0}),t.has(n.dataset)||(t.add(n.dataset),f.get(n.dataset).count+=1)}let p=Array.from(f.values()).filter(e=>!i?.checked||e.count>=2).sort((e,t)=>t.count-e.count||e.title.localeCompare(t.title)),m=p.length?p.map(e=>`
          <tr class="border-b border-rule align-top">
            <th scope="row" class="py-2.5 pr-4 text-left font-normal">
              <a href="${c(e.href)}" class="font-serif text-base text-ink hover:text-hema">${c(e.title)}</a>
            </th>
            ${a.map(t=>{let n=t.relations.filter(t=>t.dataset===e.id);return n.length?`<td class="px-3 py-2.5">${n.map(e=>{let t=s[e.use]??s.background,n=e.taskTitle?` (${e.taskTitle})`:``;return`<a href="${c(e.anchor)}" class="mb-1 mr-1 inline-block border px-1.5 py-0.5 text-[0.72rem] no-underline ${t}" title="${c(e.useShort+n)}">${c(e.useShort)}</a>`}).join(``)}</td>`:`<td class="px-3 py-2.5 text-xs text-ink-3">—</td>`}).join(``)}
          </tr>
        `).join(``):`<tr><td colspan="${a.length+1}" class="py-4 text-sm text-ink-2">No ${i?.checked?`shared `:``}dataset relations recorded for this combination.</td></tr>`;o.innerHTML=`
      <table class="w-full border-collapse text-left">
        <thead>
          <tr>
            <th scope="col" class="field-label w-40 border-b border-rule-strong py-3 pr-4 font-normal">Attribute</th>
            ${u}
          </tr>
        </thead>
        <tbody>
          ${d(`Venue`,e=>e.venue?c(e.venue):`<span class="not-verified">Preprint / unverified</span>`)}
          ${d(`Input`,e=>c(e.input.join(`, `)))}
          ${d(`Output`,e=>c(e.output.join(`, `)))}
          ${d(`Code licence`,e=>c(e.codeLicense))}
          ${d(`Weights access`,e=>c(e.weightsAvail))}
          ${d(`Weights licence`,e=>c(e.weightsLicense))}
          ${d(`Model lineage`,e=>e.lineage.length?e.lineage.map(e=>`<span class="block text-xs">${c(e)}</span>`).join(``):`<span class="text-xs text-ink-3">None recorded</span>`)}
        </tbody>
      </table>

      <h2 class="mt-10 text-2xl">Dataset coverage &amp; pretraining overlap (${p.length})</h2>
      <p class="mt-1 text-xs text-ink-3">Click any badge to jump directly to the cited source note on that model's page. Pretraining badges highlight potential overlap with downstream benchmarks.</p>
      <table class="mt-3 w-full border-collapse text-left">
        <thead>
          <tr>
            <th scope="col" class="field-label w-40 border-b border-rule-strong py-2 pr-4 font-normal">Dataset</th>
            ${a.map(e=>`<th scope="col" class="field-label border-b border-rule-strong px-3 py-2 font-normal">${c(e.name)}</th>`).join(``)}
          </tr>
        </thead>
        <tbody>${m}</tbody>
      </table>
    `}r.forEach(e=>e.addEventListener(`change`,d)),i?.addEventListener(`change`,d),document.querySelectorAll(`.preset-btn`).forEach(e=>{e.addEventListener(`click`,()=>{u((e.dataset.ids??``).split(`,`).filter(Boolean))})}),a?.addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(location.href);let e=a.textContent;a.textContent=`Link copied`,window.setTimeout(()=>{a.textContent=e},2e3)}catch{}});var f=new URLSearchParams(location.search),p=(f.get(`m`)??``).split(`,`).map(e=>e.trim()).filter(e=>n.has(e));if(f.get(`shared`)===`1`&&i&&(i.checked=!0),p.length===1){let e=p[0]===`uni2-h`?`virchow2`:`uni2-h`;u([p[0],e])}else p.length>=2?u(p.slice(0,4)):u([`uni2-h`,`virchow2`,`h-optimus-1`,`hibou-l`]);