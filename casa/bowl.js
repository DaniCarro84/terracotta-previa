(()=>{
 const root=document.querySelector('#huebowl');if(!root)return;
 const picks=[...root.querySelectorAll('[data-food]')],layers=[...root.querySelectorAll('[data-layer]')],get=id=>root.querySelector(id);
 const eggs=picks.slice(0,4).map(b=>b.dataset.food),fmt=n=>(n/100).toLocaleString('es-ES',{minimumFractionDigits:2})+' €';
 const ideas=[['coc','salmon','tartara','aguacate'],['baja','paleta','pan','tomate'],['plancha','pavo','aguacate','mayo'],['rev','aguacate','salmon','pan']];
 let step=0,selected=new Set(ideas[3]);
 function draw(action,key){
  const names=[];let total=0;
  picks.forEach(b=>{let k=b.dataset.food,on=selected.has(k);b.setAttribute('aria-pressed',String(on));if(on){names.push(b.dataset.label);total+=Number(b.dataset.cents)}});
  layers.forEach(el=>el.hidden=!selected.has(el.dataset.layer));
  get('#combo').textContent='Huevos '+names.shift()+(names.length?' con '+new Intl.ListFormat('es').format(names):'');
  get('#solo').textContent=fmt(total+380);get('#des').textContent=fmt(total+530);
  const baseCount=['salmon','pavo','aguacate','paleta'].filter(k=>selected.has(k)).length;
  root.dataset.base=baseCount;
  root.toggleAttribute('data-duo',selected.has('salmon')&&selected.has('pavo'));
  root.toggleAttribute('data-denso',selected.has('aguacate')&&selected.has('paleta'));
  root.dataset.montaje=String(names.length);if(action)(window.dataLayer??=[]).push({event:'terra_accion',accion:action,zona:key});
 }
 for(const b of picks)b.onclick=()=>{let k=b.dataset.food;if(eggs.includes(k)){eggs.forEach(x=>selected.delete(x));selected.add(k)}else if(selected.has(k))selected.delete(k);else selected.add(k);draw('ingrediente',k)};
 get('#reset').onclick=()=>{selected=new Set(['rev']);draw('reiniciar','huebowl')};
 get('#sorpresa').onclick=()=>{selected=new Set(ideas[step++%ideas.length]);draw('combinacion','huebowl')};
 draw();
})();
