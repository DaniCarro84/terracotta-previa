'use strict';
const one=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const toggle=one('.menu'),nav=one('#nav');
function expand(yes){toggle.setAttribute('aria-expanded',String(yes));toggle.setAttribute('aria-label',yes?'Cerrar menú':'Abrir menú');nav.classList.toggle('open',yes)}
toggle.onclick=()=>expand(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){expand(false);toggle.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('.bar'))expand(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('.bar'))expand(false)});
const scene=one('.scene');
if(scene){
 const shots=[['sala',scene.alt],['desayuno','Tosta de huevo y aguacate con croissants'],['tortilla','Tortilla de patata y un pincho recién cortado']];
 let i=0;
 all('[data-move]').forEach(b=>b.onclick=()=>{
  i=(i+Number(b.dataset.move)+shots.length)%shots.length;
  const [key,alt]=shots[i];
  one('picture source').srcset='./img/'+key+(i===0?'-m':'')+'.webp';
  scene.src='./img/'+key+'.webp';scene.alt=alt;
  one('#counter').textContent='0'+(i+1)+' / 03';
 })
}
const wa=txt=>'https://wa.me/34649894751?text='+encodeURIComponent(txt);
if(one('#q')){
 const norm=t=>t.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const items=all('.dish'), input=one('#q'), tabs=all('.tabs a'), cats=all('.category');
 function search(){
  let q=norm(input.value.trim()),n=0;
  items.forEach(el=>{el.hidden=!norm(el.textContent).includes(q);if(!el.hidden)n++});
  cats.forEach(el=>el.hidden=!el.querySelector('.dish:not([hidden])'));
  one('#matches').textContent=q?(n?n+(n===1?' resultado':' resultados'):'Sin resultados. Prueba con otro ingrediente.'):'';
 }
 input.addEventListener('input',search);
 function clearSearch(){input.value='';search()}
 all('.tabs a,.jump a').forEach(a=>a.onclick=clearSearch);
 window.addEventListener('hashchange',clearSearch);
 const active=()=>{const current=cats.filter(c=>!c.hidden&&c.getBoundingClientRect().top<=155).pop();tabs.forEach(a=>a.classList.toggle('active',!!current&&a.hash==='#'+current.id))};
 window.addEventListener('scroll',active,{passive:true});active();
 const dialog=one('dialog');
 if(dialog.showModal){
 all('.thumb').forEach(t=>t.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();const pic=dialog.querySelector('img');pic.alt=t.querySelector('img').alt;pic.src=t.href;dialog.querySelector('p').textContent=pic.alt;dialog.showModal();
 });
 dialog.querySelector('button').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 }
 const eggs=one('#huevos'),sauce=one('#salsa'),extra=all('.custom input');
 function mix(){
  const pick=extra.filter(x=>x.checked),cost=380+pick.reduce((v,x)=>v+Number(x.value),0)+(sauce.value?50:0);
  const added=pick.map(x=>x.dataset.name.toLowerCase());
  if(sauce.value)added.push(sauce.value.split(' (')[0].toLowerCase());
  one('#total').textContent=(cost/100).toLocaleString('es-ES',{style:'currency',currency:'EUR'});
  one('#ask').href=wa('Hola, ¿puedo pedir un Huebowl con huevos '+eggs.value.toLowerCase()+(added.length?' y estos extras: '+added.join(', '):' sin extras')+' para desayunar en Terracotta?');
 }
 one('.custom').addEventListener('change',mix);one('#reset').onclick=()=>{eggs.selectedIndex=0;sauce.selectedIndex=0;extra.forEach(x=>x.checked=false);mix()};mix();
}
if(one('#evento')){
 const d=one('#fecha'),n=one('#grupo'),t=one('#tipo'),a=one('#evento');
 d.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date());n.required=true;
 function draft(){a.href=wa('Hola, ¿tenéis la sala disponible para '+t.value.toLowerCase()+(d.value?' el '+d.value.split('-').reverse().join('/'):'')+' para '+n.value+' personas? Gracias.')}
 one('.query').addEventListener('input',draft);draft();
 a.onclick=e=>{if(!d.reportValidity()||!n.reportValidity())e.preventDefault();else draft()};
}
