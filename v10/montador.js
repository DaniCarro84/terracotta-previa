const bowl=document.querySelector('#huebowl');
const picks=[...bowl.querySelectorAll('[data-food]')];
const layers=new Map([...bowl.querySelectorAll('[data-layer]')].map(layer=>[layer.dataset.layer,layer]));
const extras=new Set();
const total=document.querySelector('#total');
const combo=document.querySelector('#combo-desayuno');
const reducedBowl=matchMedia('(prefers-reduced-motion: reduce)');
let egg='rev', amount=380;
const euro=cents=>new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(cents/100);
function update() {
  const available=Terracotta.estado(new Date(),null).desayuno;
  combo.parentElement.hidden=!available;
  if(!available) combo.checked=false;
  amount=380+(combo.checked?Franjas.suplementoDesayuno:0);
  for(const button of picks) {
    const active=button.dataset.food===egg || extras.has(button.dataset.food);
    button.setAttribute('aria-pressed',active);
    if(active) amount+=Number(button.dataset.cents);
  }
  total.textContent=euro(amount);
}
function piece(key, show, animate=true) {
  const layer=layers.get(key);
  layer.getAnimations().forEach(animation=>animation.cancel());
  const position=getComputedStyle(layer).getPropertyValue('--pose').trim();
  if(show) {
    layer.hidden=false;

    const sauce=layer.matches('.mayo,.tartara,.tomate');
    if(animate && !reducedBowl.matches) layer.animate([
      {transform:'translateY(-100px) '+position+' '+(sauce?'scale(.32,1.14)':'scale(1.12)'),opacity:.75,offset:0,easing:'cubic-bezier(.45,.02,.85,.67)'},
      {transform:'translateY(3px) '+position+' '+(sauce?'scale(1.12,.8)':'scale(.97)'),opacity:1,offset:.69},
      {transform:'translateY(-5px) '+position,offset:.82},
      {transform:position}
    ],{duration:sauce?560:490,easing:'linear'});
  } else if(!reducedBowl.matches && animate) {
    const out=layer.animate([{transform:position},{transform:'translateY(-68px) scale(.85) '+position,opacity:0}],{duration:180,fill:'forwards'});
    out.onfinish=()=>{layer.hidden=true;out.cancel();};
  } else layer.hidden=true;
}
for(const button of picks) button.onclick=()=>{
  const key=button.dataset.food;
  if(Number(button.dataset.cents)===0) {
    if(key===egg) return;
    piece(egg,false);
    egg=key;
    piece(key,true);
  } else if(extras.delete(key)) piece(key,false);
  else {extras.add(key);piece(key,true);}
  update();
};
combo.onchange=update;
const ticket=document.querySelector('#ticket');
document.querySelector('#mostrar').onclick=()=>{
  update();
  const names=[...extras].map(key=>picks.find(x=>x.dataset.food===key).dataset.label);
  const title='Huevos '+picks.find(x=>x.dataset.food===egg).dataset.label;
  document.querySelector('#pedido').textContent=title+(names.length ? ' con '+new Intl.ListFormat('es').format(names) : '')+(combo.checked?' · Con café y zumo pequeño o fruta':'');
  document.querySelector('#importe').textContent=euro(amount);
  ticket.showModal();
};
piece(egg,true,false);
update();
setInterval(update,30000);


