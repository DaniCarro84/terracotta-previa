(()=>{
'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],box=$('#box'),view=$('#view'),home=$('.brand').href;
const mark=(accion,zona)=>{(window.dataLayer??=[]).push({event:'terra_accion',accion,zona})};
const now=()=>Object.fromEntries(new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const today=()=>{let {year,month,day}=now();return [year,month,day].join('-')};
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const toggle=on=>{$('#nav').classList.toggle('open',on);$('#burger').setAttribute('aria-expanded',on)};
$('#burger').onclick=()=>toggle(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){toggle(false);$('#burger').focus()}});
$('.close').onclick=()=>box.close();
function show(title,html){
 toggle(false);view.innerHTML='<h2 id="boxHead" tabindex="-1">'+esc(title)+'</h2>'+html;
 if(!box.open)box.showModal();
 box.scrollTop=0;$('#boxHead').focus({preventScroll:true});
}
let ids=['desayunos','para-picar','comidas','postres'];
function tab(){
 if(!$('.tabs'))return;
 const t=now(),clock=new URLSearchParams(location.search).get('hora')||t.hour+':'+t.minute;
 let i=clock>'16:00'&&[5,6].includes(new Date().getUTCDay())&&clock>='18:00'&&clock<'22:00'?1:clock<'08:00'||clock>'16:00'||clock<='12:00'?0:clock<='13:30'?1:clock<='15:30'?2:3;
 let hash=location.hash.slice(1).replace(/^category-(.*)-section$/,'$1');
 let chosen=document.getElementById(hash)?.closest('.menuSection')?.id||ids[i];
 all('.menuSection').forEach(section=>section.hidden=section.id!==chosen);
 all('.tabs a').forEach(a=>a.hash==='#'+chosen?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
 if(hash)requestAnimationFrame(()=>{(document.getElementById(hash)||document.getElementById(chosen)).scrollIntoView({block:'start'})});
}
tab();window.addEventListener('hashchange',tab);
function request(kind){
 const group=kind==='grupo';
 show(group?'Sala Terracotta':'Reservar mesa','<form id="req"><label>Personas<input type="number" required name="count" min="'+(group?15:1)+'" value="'+(group?15:2)+'"></label><div class="pair"><label>Día<input type="date" name="date" min="'+today()+'" required></label><label>Hora<input type="time" required name="hour"></label></div><small>L–V de 8:45 a 16 h. Sábados de 10 a 16 h. Viernes y sábados también de 18 a 22 h.</small><label>'+(group?'¿Qué quieres organizar?':'¿Algo más? (opcional)')+'<textarea name="note" rows="2" maxlength="350" '+(group?'required':'')+'></textarea></label><p class="warn" role="alert"></p><button class="cta">Consultar por WhatsApp</button><p>La reserva queda pendiente hasta que el equipo te la confirme. También puedes llamar al <a href="tel:+34649894751">649 894 751</a>.</p></form>');
 mark('abrir',kind);
 const special=d=>['12-24','12-25','12-31','01-01','01-05','01-06'].includes(d.slice(5));
 const dateField=$('[name=date]');
 dateField.oninput=()=>$('.warn').textContent=special(dateField.value)?'La fecha puede tener un horario especial. Te lo confirmamos por WhatsApp.':'';
 $('#req').onsubmit=e=>{
  e.preventDefault();const {count,date,hour,note}=Object.fromEntries(new FormData(e.target)),dow=new Date(date+'T12:00Z').getUTCDay(),t=now();
  const day=hour>=(dow===6?'10:00':'08:45')&&hour<'16:00',late=dow>=5&&hour>='18:00'&&hour<'22:00';
  let msg='';
  if(!dow)msg='Los domingos cerramos. Elige otro día.';
  else if(!day&&!late)msg=dow>=5?'Ese día abrimos por la mañana y de 18 a 22 h. Elige una hora dentro del horario.':'Elige una hora de 8:45 a antes de las 16:00.';
  else if(date<today()||date===today()&&hour<=t.hour+':'+t.minute)msg='Elige una fecha y hora futuras en Valladolid.';
  $('.warn').textContent=msg;if(msg)return;
  const text='Hola, Terracotta. '+(special(date)?'¿Abrís en esa fecha? ':'')+'¿Tenéis '+(group?'la Sala Terracotta disponible':'mesa')+' para '+count+' personas el '+date.split('-').reverse().join('/')+' a las '+hour+' h?'+(note.trim()?'\n'+note.trim():'')+'\n¿Me confirmáis disponibilidad'+(group?' y presupuesto':'')+'? Gracias.';
  mark('paso_whatsapp',kind);location.assign('https://wa.me/34649894751?text='+encodeURIComponent(text));
 };
}
const motion=matchMedia('(prefers-reduced-motion: reduce)');
all('[data-turn]').forEach(section=>{
 const frames=[...section.querySelectorAll('.frame')],dots=[...section.querySelectorAll('.dot')],pause=section.querySelector('.hold');
 let index=0,stopped=motion.matches,hover=false,inView=!('IntersectionObserver' in window),id,origin;
 function display(i){
  index=(i+frames.length)%frames.length;
  frames.forEach((f,j)=>{f.classList.toggle('on',j===index);f.inert=j!==index;dots[j].setAttribute('aria-pressed',j===index)});
 }
 function schedule(){
  clearInterval(id);pause.setAttribute('aria-label',stopped?'Reanudar rotación':'Pausar rotación');pause.classList.toggle('stopped',stopped);
  if(!stopped&&!hover&&inView&&!document.hidden)id=setInterval(()=>display(index+1),Number(section.dataset.turn));
 }
 function select(i){stopped=true;display(i);schedule()}
 display(0);schedule();
 dots.forEach((el,i)=>el.onclick=()=>select(i));pause.onclick=()=>{stopped=!stopped;schedule()};
 section.addEventListener('keydown',e=>{if(e.key==='Tab'){stopped=true;schedule()}});
 section.addEventListener('focusin',e=>{if(e.target.matches('a')){stopped=true;schedule()}});
 section.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&section.matches('.opiniones')){hover=true;schedule()}});
 section.addEventListener('pointerleave',()=>{hover=false;schedule()});
 section.addEventListener('touchstart',e=>{origin=e.touches[0]},{passive:true});
 section.addEventListener('touchend',e=>{if(!origin)return;const d=e.changedTouches[0].clientX-origin.clientX;
 if(Math.abs(d)>65&&Math.abs(d)>Math.abs(e.changedTouches[0].clientY-origin.clientY)*1.6)select(index+(d<0?1:-1));origin=null},{passive:true});
 if('IntersectionObserver' in window)new IntersectionObserver(items=>{inView=items[0].isIntersecting;schedule()}).observe(section);
 document.addEventListener('visibilitychange',schedule);motion.addEventListener('change',()=>{stopped=motion.matches;schedule()});
});
if($('#huebowl')){
 const picks=all('[data-food]'),extras=picks.slice(2).map(b=>b.dataset.food);
 let selected=new Set(['rev']);
 function draw(){
  picks.forEach(b=>b.setAttribute('aria-pressed',selected.has(b.dataset.food)));
  all('[data-layer]').forEach(f=>f.hidden=!selected.has(f.dataset.layer));
  const names=picks.filter(b=>selected.has(b.dataset.food)).map(b=>b.textContent.toLowerCase());
  $('#combo').textContent='Huevos '+names.shift()+(names.length?' con '+new Intl.ListFormat('es').format(names):'');
 }
 picks.forEach(b=>b.onclick=()=>{
  const k=b.dataset.food;
  if(['rev','coc'].includes(k)){selected.delete('rev');selected.delete('coc');selected.add(k)}
  else if(selected.has(k))selected.delete(k);else selected.add(k);
  draw();mark('ingrediente',k)
 });
 $('#reset').onclick=()=>{selected=new Set(['rev']);draw()};
 let turn=-1;
 $('#sorpresa').onclick=()=>{const ideas=[['rev','aguacate','salmon','pan'],['coc','salmon','tartara'],['rev','aguacate','pan','tomate'],['coc','aguacate','salmon','mayo','pan']];turn=(turn+1)%ideas.length;selected=new Set(ideas[turn]);draw();mark('combinacion','huebowl')};
 draw();
}

document.addEventListener('click',e=>{
 const el=e.target.closest('a,button');if(!el)return;
 const d=el.dataset;
 if(d.action){e.preventDefault();request(d.action)}
 else if(d.img)show(el.querySelector('img').alt,'<img class="big" alt="" src="'+home+'media/'+d.img+'">');
 else if(el.href){let url=new URL(el.href);mark(el.classList.contains('fuente')?'resena':url.hostname==='wa.me'?'whatsapp':url.protocol==='tel:'?'llamada':url.pathname.includes('/maps/')?'indicaciones':url.hostname==='glovoapp.com'?'reparto':url.pathname.includes('/carta/')?'carta':'navegacion',document.body.className)}
});
const quiet=matchMedia('(prefers-reduced-motion: reduce)'),observer='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{
 let v=e.target;if(e.intersectionRatio<.52){v.pause();return}
 if(!quiet.matches&&!navigator.connection?.saveData&&!v.dataset.seen){v.dataset.seen='1';start(v)}
}),{threshold:[0,.52]}):null;
function start(v){if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{})}
all('video').forEach(v=>{let b=v.nextElementSibling;
 b.onclick=()=>{v.dataset.seen='1';v.paused?start(v):v.pause();mark('video',v.getAttribute('aria-label'))};
 ['play','pause','ended'].forEach(evt=>v.addEventListener(evt,()=>{b.firstChild.textContent=v.paused?'▶':'Ⅱ';b.setAttribute('aria-label',(v.paused?'Reproducir ':'Pausar ')+v.getAttribute('aria-label'))}));
 observer?.observe(v)
});
})();
