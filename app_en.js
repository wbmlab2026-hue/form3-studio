'use strict';
const $=s=>document.querySelector(s), page=$('#page'), presets=window.FORM3_PRESETS;
const keys=['header','status','inventory','npcs','dialogue','choices'];
const titles=['Header','Status','Items','NPCs','Log','Choices'];
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const join=(a,f)=>a.map(f).join(''), num=i=>String(i+1).padStart(2,'0');
const repeat=(n,f)=>join(Array.from({length:n},(_,i)=>i),f);
const svg=(box,body)=>'<svg aria-hidden="true" viewBox="'+box+'">'+body+'</svg>';
function coast(){
  let seed=17;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const ridge=(y,h,opacity,start)=> {
    let last=y;
    return '<g opacity="'+opacity+'">'+repeat(145,i=>{
      const x=start+i*3;
      last+=(rand()-.5)*6;
      const top=Math.round(last-h*Math.sin(i/19)**2);
      return '<path d="M'+x+' '+top+'l-7 9 7 -4 -12 16 13 -6 -10 13 12 -5 -9 18 9 -7 -6 19" stroke-width="'+(rand()*3+.5)+'"/>';
    })+'</g>';
  };
  return svg('0 0 440 200',`
  <circle cx="235" cy="74" r="41" fill="#bd4934"/>
  <g stroke="#302e26" fill="none">
  ${ridge(129,19,.16,40)}
  ${repeat(100,()=>'<path opacity=".38" d="M'+Math.floor(rand()*440)+' '+Math.floor(140+rand()*60)+'h'+Math.floor(rand()*60)+'"/>')}
  ${ridge(143,16,.48,155)}
  <path fill="#282823" d="M130 190l34-14 31-5 20-14 36-5 34-24 37 4 32-13 46 17 40-10v74H137Z"/>
  ${ridge(183,33,.9,170)}
  <path fill="#f4efe6" stroke-width="2" d="M291 132l8-75h18l8 75Z"/>
  <path fill="#25231e" d="M308 57h9l8 75h-17zM292 55h32v5h-32zm4-15h24v14h-24zm-3-2 15-10 15 10zM308 29V17"/>
  <path stroke="#f4efe6" stroke-width="3" d="M300 42v9m6-9v9m6-9v9"/>
  <path stroke-width="3" d="M302 74v6m-2 16v6m-2 14v6"/>
  <path d="M291 55V46h34v9M274 139v-22h17v19m-22-19 13-9 12 9Z"/>
  ${repeat(90,i=>'<path opacity=".55" stroke="#f4efe6" d="M'+(190+rand()*250)+' '+(180+rand()*25-(i%4)*7)+'l-14 4"/>')}
  ${[[102,79],[134,67],[162,82],[182,52],[369,47]].map(([x,y])=>'<path stroke-width="1.6" d="M'+x+' '+y+'q6 0 9 5 3-7 11-8"/>').join('')}
  </g>`);
}
function radar(){
  return svg('-104 -104 208 208',`<g fill="none" stroke="currentColor">
    ${repeat(4,i=>'<circle opacity=".45" r="'+(i+1)*22+'"/>')}
    ${repeat(72,i=>'<path transform="rotate('+i*5+')" d="M0 -98v'+(i%6?4:11)+'"/>')}
    <path opacity=".6" d="M-88 0H88M0-88V88"/>
    <g class="sweep">${repeat(40,i=>'<path opacity="'+i/155+'" transform="rotate('+i+')" d="M0 0V-87"/>')}<path d="M0 0L57-66"/></g>
    <circle cx="34" cy="-32" r="4" fill="#E6A23C"/><circle cx="-48" cy="25" r="3" fill="currentColor"/>
  </g>`);
}
const icons=['M12 21L3 12C-2 4 8 1 12 7C16 1 26 4 21 12Z','M1 12Q12 -4 23 12Q12 28 1 12ZM9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0','M1 8q3 -4 7 0t7 0t7 0M1 13q3 -4 7 0t7 0t7 0M1 18q3 -4 7 0t7 0t7 0','M4 3h16v18H4ZM8 8h8M8 12h8M8 16h5'];
const icon=i=>svg('0 0 24 24','<path fill="none" stroke="currentColor" stroke-width="1.6" d="'+icons[i%4]+'"/>');
const meter=p=>'<div class="meter"><i style="width:'+Math.min(100,Math.max(0,p))+'%"></i></div>';
const value=s=>'<strong>'+esc(s.value)+ '<small>'+esc(s.unit)+'</small></strong>';
const warning=s=>s.status==='normal'?'':'warn';
const loc=l=>[l.name,l.sector,l.depthOrAlt,l.weather].map(esc).join(' · ');
const sub=(d,o)=>o.brief?'':'<p>'+esc(d.subtitle)+'</p>';
const heading=(a,b)=>'<h3>'+a+'<small>'+b+'</small></h3>';
const people=(d,o,format)=>join(d,(n,i)=>format(n,i)+
  (o.fold?'':'<small>Trust '+esc(n.trust)+'%</small>'+meter(n.trust))+'</div>');
const options=(d,o,format)=>'<div class="options">'+join(d,(c,i)=>
  '<button data-choice="'+i+'" aria-pressed="'+(o.selected===i)+'">'+format(c,i)+'</button>')+'</div>';
const risk=c=>esc(c.tag)+' · '+esc(c.risk)+' Risk';
const renderers={
 song:{
  header:(d,o)=>`<div class="woodcut">${coast()}</div><div class="seal">${esc(d.chapter)}</div>
  <div class="book"><small>◆ ${esc(d.genre)}</small><h1>${esc(d.title)}</h1>${sub(d,o)}</div><address>${loc(d.location)}</address>`,
  status:d=>join(d,(s,i)=>`<div class="${warning(s)}">${icon(i)}${esc(s.label)} ${value(s)}${meter(s.value/s.max*100)}</div>`),
  inventory:d=>heading('Carried Items',d.length+' items')+'<ul>'+join(d,x=>'<li>'+esc(x)+'</li>')+'</ul>',
  npcs:(d,o)=>heading('Dramatis Personae','Cast')+people(d,o,n=>`<div><b>${esc(n.name)}</b> · ${esc(n.role)}<p>${esc(n.mood)}</p>`),
  dialogue:d=>heading('Watchman Ledger','Chronicle')+join(d,x=>`<div class="note"><b>${esc(x.speaker)}<time>${esc(x.time)}</time></b><p>${esc(x.text)}</p></div>`),
  choices:(d,o)=>heading('Next Action','Choose')+options(d,o,(c,i)=>`<b>${num(i)}</b> ${esc(c.label)}<small>${risk(c)}</small>`)
 },
 swiss:{
  header:(d,o)=>`<div class="file"><b>✚ DOSSIER / ${esc(d.id)}</b><small>${esc(d.genre)}</small></div><h1>${esc(d.title)}</h1><b>${esc(d.chapter)}</b>${sub(d,o)}<address>${loc(d.location)}</address>`,
  status:d=>'<table><thead><tr><th>NO.</th><th>METRIC</th><th>VALUE</th><th>MAX</th></tr></thead><tbody>'+join(d,(s,i)=>`<tr class="${warning(s)}"><td>${num(i)}</td><td>${esc(s.label)}</td><td>${value(s)}</td><td>${esc(s.max)}</td></tr>`)+'</tbody></table>',
  inventory:d=>heading('01 EVIDENCE','ITEMS')+join(d,(x,i)=>'<div class="row">E–'+num(i)+' '+esc(x)+'</div>'),
  npcs:(d,o)=>heading('02 CONTACTS','INDEX')+people(d,o,(n,i)=>`<div class="row">P–${num(i)} <b>${esc(n.name)}</b><p>${esc(n.role)} / ${esc(n.mood)}</p>`),
  dialogue:d=>heading('03 TRANSCRIPT','LOG')+join(d,(x,i)=>`<div class="row"><b>[${num(i)}] ${esc(x.speaker)}</b><time>${esc(x.time)}</time><p>${esc(x.text)}</p></div>`),
  choices:(d,o)=>heading('04 ACTIONS','SELECT')+options(d,o,(c,i)=>`<b>${num(i)} / </b>${esc(c.label)}<small>${risk(c)} ↗</small>`)
 },
 sonar:{
  header:(d,o)=>`<div class="scope">${radar()}</div><b>● SONAR / ${esc(d.id)}</b><h1>${esc(d.title)}</h1>${sub(d,o)}<small>${esc(d.chapter)} // ${esc(d.genre)}</small><address>${loc(d.location)}</address>`,
  status:d=>join(d,(s,i)=>`<div class="${warning(s)}"><small>CH.${num(i)} / ${esc(s.label)}</small>${value(s)}${meter(s.value/s.max*100)}</div>`),
  inventory:d=>heading('EQUIPMENT BAY','LOADOUT')+join(d,(x,i)=>'<p>▣ '+num(i)+' / '+esc(x)+'</p>'),
  npcs:(d,o)=>heading('COMMS LINK','LINK')+people(d,o,n=>`<div><b>◉ ${esc(n.name)}</b> / ${esc(n.role)}<p>${esc(n.mood)}</p>`),
  dialogue:d=>heading('RADIO LOG','RX / TX')+join(d,x=>`<div class="radio"><time>${esc(x.time)}</time><b>${x.role==='player'?'TX':'RX'} ${esc(x.speaker)}</b><p>${esc(x.text)}</p></div>`),
  choices:(d,o)=>heading('TACTICAL ORDERS','ARM')+options(d,o,c=>`<i></i>${esc(c.label)}<small>${risk(c)}</small>`)
 }
};
let theme='swiss', regions={}, past=[], future=[], count=0;
const commands=[
 ['Hide Items','inventory','hide',/item|inventory|hide/i],
 ['Larger Log','dialogue','large',/log|dialogue|font|enlarge/i],
 ['Compact Stats','status','compact',/compact|stat|row/i],
 ['Gold Title','header','gold',/gold|cobalt|blue|title/i],
 ['Fold Trust','npcs','fold',/trust|npc|fold/i],
 ['High Contrast','choices','contrast',/contrast|border/i],
 ['2-Col Choices','choices','columns',/col|choice|grid/i],
 ['Trim Subtitle','header','brief',/subtitle|trim|brief/i]
];
function hash(str){
 let h=2166136261;
 for(let i=0;i<str.length;i++) h=Math.imul(h^str.charCodeAt(i),16777619);
 return (h>>>0).toString(16).padStart(8,'0');
}
function snapshot(){
 return keys.map(k=>{
  const node=$('#'+k), dom=node.outerHTML, state=JSON.stringify([theme,regions[k]]);
  return {node,dom,state,code:hash(dom)+' / '+hash(state)};
 });
}
function paint(k){
 const {data,style}=regions[k], el=document.createElement('section');
 el.id=k;
 el.className=Object.keys(style).filter(x=>style[x]===true).join(' ');
 el.hidden=!!style.hide;
 el.innerHTML=renderers[theme][k](data,style);
 $('#'+k).replaceWith(el);
}
function audit(before,target,action){
 const after=snapshot();
 const diff=keys.filter((k,i)=>before && (before[i].dom!==after[i].dom ||
   before[i].state!==after[i].state || before[i].node!==after[i].node));
 const j=keys.indexOf(target);
 const ok=!before || (diff.length===1 && diff[0]===target && before[j].code!==after[j].code);
 $('#hashes').innerHTML='<small>REGION   DOM / STATE</small>'+join(after,(s,i)=>
  '<div class="'+(diff.includes(keys[i])?'changed':'')+'">'+titles[i]+'<code>'+s.code+'</code></div>');
 $('#report').textContent=!before?'6 region baselines locked':ok?
   action+' mutated ONLY ['+target+'] · 5 other regions 0 diff':'FAIL · mutated '+diff.join(', ');
 $('#undo').disabled=!past.length; $('#redo').disabled=!future.length;
 $('#result').textContent='';
 return ok;
}
function apply(entry,style,action){
 const before=snapshot();
 regions[entry.k].style=style;
 paint(entry.k);
 return audit(before,entry.k,action);
}
function change(k,next){
 const prev=regions[k].style;
 if(JSON.stringify(prev)===JSON.stringify(next)){ $('#hint').textContent='Already in this state'; return false; }
 const entry={k,prev,next};
 past.push(entry);future=[];
 return apply(entry,next,'Edit #'+(++count));
}
function step(redo=false){
 const e=(redo?future:past).pop();
 if(!e)return false;
 (redo?past:future).push(e);
 return apply(e,redo?e.next:e.prev,redo?'Redo':'Undo');
}
function run(i,text=''){
 $('#hint').textContent='';
 const [,k,prop]=commands[i], s={...regions[k].style};
 if(i===3){
   const blue=/cobalt|blue/i.test(text);
   s.gold=!blue && (!!text || !s.gold); s.blue=blue;
 }else s[prop]=text?!/reset|cancel|show|expand|restore|off/i.test(text):!s[prop];
 return change(k,s);
}
$('#commands').innerHTML=join(commands,([name],i)=>'<button title="Click again to toggle" data-i="'+i+'">'+name+'</button>');
$('#commands').onclick=e=>{if(e.target.dataset.i)run(+e.target.dataset.i)};
$('form').onsubmit=e=>{
 e.preventDefault();
 const text=$('input').value.trim();
 const i=commands.findIndex(c=>c[3].test(text));
 if(i<0){$('#hint').textContent='Use a target keyword below (1 region per patch)';return}
 run(i,text);$('input').value='';
};
page.onclick=e=>{
 const b=e.target.closest('[data-choice]');
 if(b)change('choices',{...regions.choices.style,selected:+b.dataset.choice});
};
$('#undo').onclick=()=>step();$('#redo').onclick=()=>step(true);
document.onkeydown=e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!e.target.matches('input,textarea')){
   e.preventDefault();step(e.shiftKey);
 }
};
$('#test').onclick=()=>{
 let passed=0;
 const history=[snapshot()];
 for(let i=0;i<8;i++){
  if(!run(i))break;
  history.push(snapshot());passed++;
 }
 if(passed===8)for(let n of [7,6]){
  if(!step()||!snapshot().every((s,i)=>s.dom===history[n][i].dom && s.state===history[n][i].state))break;
  passed++;
 }
 $('#result').textContent=passed===10?'PASS · 8 isolated patches + 2 undos verified (redo ready)':'FAIL · '+passed+'/10';
};
function mark(id,v){
 document.querySelectorAll('#'+id+' button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
}
function display(){
 page.className=theme;
 page.innerHTML=keys.map(k=>'<section id="'+k+'"></section>').join('');
 keys.forEach(paint);mark('theme',theme);audit();
}
function loadWorld(w){
 const check=(x,t)=>Object.keys(t).every(k=>typeof x?.[k]===typeof t[k] &&
   (typeof t[k]!=='object'||(Array.isArray(t[k])?Array.isArray(x[k])&&x[k].every(v=>
   typeof t[k][0]==='string'?typeof v==='string':check(v,t[k][0])):check(x[k],t[k]))));
 if(!check(w,presets.normal)||w.stats.some(s=>!Number.isFinite(s.value)||!Number.isFinite(s.max)||s.max<=0)
   ||w.npcs.some(n=>!Number.isFinite(n.trust)))throw Error('Check required fields, numeric types, and positive max');
 const {stats,inventory,npcs,dialogue,choices,...header}=w;
 regions=Object.fromEntries([header,stats,inventory,npcs,dialogue,choices].map((data,i)=>[keys[i],{data,style:{}}]));
 past=[];future=[];count=0;
 display();$('#valid').textContent='Valid JSON · changing data resets patch history';
}
function preset(v){
 const w={...presets[v]};
 $('#json').value=JSON.stringify(w,null,2);loadWorld(w);mark('preset',v);
}
$('#json').oninput=e=>{
 try{loadWorld(JSON.parse(e.target.value));mark('preset','custom')}
 catch(err){$('#valid').textContent='Keeping last valid preview · '+err.message}
};
for(const [id,fn] of Object.entries({
 theme:v=>{theme=v;display()},preset,
 layout:v=>page.dataset.layout=v,
 size:v=>$('#viewport').classList.toggle('mobile',v==='mobile')
})){
 $('#'+id).onclick=e=>{
  const v=e.target.closest('button')?.dataset.v;
  if(v){fn(v);mark(id,v)}
 };
}
page.dataset.layout='dual';mark('layout','dual');mark('size','wide');preset('normal');
const qs=new URLSearchParams(location.search);
if(['song','swiss','sonar'].includes(qs.get('theme'))){theme=qs.get('theme');display();}
if(['normal','stress'].includes(qs.get('preset'))){preset(qs.get('preset'));}
if(['single','dual'].includes(qs.get('layout'))){page.dataset.layout=qs.get('layout');mark('layout',qs.get('layout'));}
if(qs.get('size')==='mobile'){$('#viewport').classList.add('mobile');mark('size','mobile');}
if(qs.get('selftest')==='1'){$('#test').click();}
