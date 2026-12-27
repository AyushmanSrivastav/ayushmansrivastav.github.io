const q=$('#q'),t=$('#t'),y=$('#y'),list=$('#list');
[...new Set(PUBS.map(p=>p.y).filter(Boolean))].sort().reverse().forEach(v=>y.add(new Option(v)));
function btn(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=()=>fn(b);return b}
function draw(){const hit=PUBS.filter(p=>(!t.value||p.t===t.value)&&(!y.value||p.y===y.value)&&p.c.toLowerCase().includes(q.value.toLowerCase()));
$('#n').textContent=hit.length+' results';list.replaceChildren(...hit.map(p=>{const li=document.createElement('li');li.append(p.c,document.createElement('br'),btn('Copy citation',b=>navigator.clipboard.writeText(p.c).then(()=>b.textContent='Copied')));
if(p.d){const a=document.createElement('a');a.href='https://doi.org/'+p.d;a.textContent='Publisher page';li.append(btn('Download BibTeX',async b=>{try{const r=await fetch(a.href,{headers:{Accept:'application/x-bibtex'}});if(!r.ok)throw 0;const d=document.createElement('a');d.href=URL.createObjectURL(new Blob([await r.text()]));d.download='citation.bib';d.click()}catch(e){b.textContent='BibTeX unavailable'}}),a)}return li}))}
q.oninput=t.onchange=y.onchange=draw;draw();