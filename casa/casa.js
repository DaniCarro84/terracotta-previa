const platos=[{"id": 0, "name": "Pincho de tortilla Terracotta", "group": "desayunos", "pic": "plato-57eaecf1.webp", "price": "2,80 € / 4,30 €", "desc": "Jugoso pincho de tortilla de patata con cebolla caramelizada. Pan incluido."}, {"id": 1, "name": "Croissant dulce", "group": "desayunos", "pic": "plato-5350f7ec.webp", "price": "3,00 € / 4,50 €", "desc": "Croissant de masa madre y mantequilla. + Mermelada casera de fruta de temporada +1,00€ + Crema de cacao casera +1,50€"}, {"id": 2, "name": "Croissant atún", "group": "desayunos", "pic": "plato-86806c53.webp", "price": "5,00 € / 6,50 €", "desc": "Croissant de masa madre y mantequilla, relleno de atún, huevo cocido y salsa tártara."}, {"id": 3, "name": "Croissant salmón", "group": "desayunos", "pic": "plato-892c1d2e.webp", "price": "6,00 € / 7,50 €", "desc": "Croissant de masa madre y mantequilla, relleno de salmón marinado, espinacas y salsa tártara."}, {"id": 4, "name": "Tosta de pan de semillas", "group": "desayunos", "pic": "plato-f5844cca.webp", "price": "3,00 €", "desc": "+ Mantequilla +0,50€ + Mermelada casera de fruta de temporada +1,00€ + Aceite de oliva virgen extra +0,50€"}, {"id": 5, "name": "Tosta de aguacate y huevo", "group": "desayunos", "pic": "plato-ec646363.webp", "price": "4,50 € / 6,00 €", "desc": "Pan de semillas con aguacate y huevo a baja temperatura."}, {"id": 6, "name": "Pan de aceituna", "group": "desayunos", "pic": "plato-45af55b6.webp", "price": "4,00 € / 5,50 €", "desc": "Pan de aceitunas con paleta ibérica, lomo ibérico o cecina y tomate emulsionado. *Opción de Desayuno con media ración 4,50€  ·  Pan de aceitunas con tomate emulsionado 3,50€ *Opción de Desayuno con media ración 3,00€"}, {"id": 7, "name": "Huebowl", "group": "desayunos", "pic": "plato-c7dfcad9.webp", "price": "3,80 €", "desc": "Huevos revueltos, cocidos, a la plancha o a baja temperatura. Elige los acompañamientos."}, {"id": 8, "name": "Tosta de cerdo", "group": "para-picar", "pic": "plato-37d623b4.webp", "price": "4,00 € / 6,50 €", "desc": "Tosta de pan de semillas con cerdo y salsa mediterránea."}, {"id": 9, "name": "Tosta de aguacate, huevo y fiambre de pavo", "group": "para-picar", "pic": "plato-96a5533e.webp", "price": "5,50 € / 7,90 €", "desc": "Tosta de pan de semillas con huevo y fiambre de pavo casero sobre base de aguacate."}, {"id": 10, "name": "Tosta de aguacate y huevo", "group": "para-picar", "pic": "plato-755451df.webp", "price": "4,00 € / 6,50 €", "desc": "Pan de semillas con aguacate y huevo a baja temperatura."}, {"id": 11, "name": "Tosta de salmón y rúcula", "group": "para-picar", "pic": "plato-a5df55b2.webp", "price": "7,00 € / 9,50 €", "desc": "Tosta de pan de semillas con salmón, manzana, rúcula y salsa tártara."}, {"id": 12, "name": "Tosta de escalivada y ventresca", "group": "para-picar", "pic": "plato-efd8ce25.webp", "price": "5,00 € / 7,50 €", "desc": "Tosta de pan de semillas con escalivada y ventresca."}, {"id": 13, "name": "Tosta grande de ibéricos", "group": "para-picar", "pic": "plato-303b820f.webp", "price": "5,50 € / 7,90 €", "desc": "Tosta de pan de semillas con ibéricos: lomo, jamón o cecina."}, {"id": 14, "name": "Croissant atún", "group": "para-picar", "pic": "plato-86806c53.webp", "price": "5,00 € / 7,00 €", "desc": "Croissant de masa madre y mantequilla, relleno de atún, huevo cocido y salsa tártara."}, {"id": 15, "name": "Croissant salmón", "group": "para-picar", "pic": "plato-892c1d2e.webp", "price": "6,00 € / 8,00 €", "desc": "Croissant de masa madre y mantequilla, relleno de salmón marinado, espinacas y salsa tártara."}, {"id": 16, "name": "Pincho de tortilla Terracotta", "group": "para-picar", "pic": "plato-57eaecf1.webp", "price": "2,80 € / 4,30 €", "desc": "Jugoso pincho de tortilla de patata con cebolla caramelizada. Pan incluido."}, {"id": 17, "name": "Tortilla entera", "group": "para-picar", "pic": "plato-3b0e9119.webp", "price": "19,00 €", "desc": "Tortilla de patata con cebolla caramelizada. Por encargo."}, {"id": 18, "name": "Pulguita de ibéricos", "group": "para-picar", "pic": "plato-d95f9c37.webp", "price": "2,80 €", "desc": "Pulguita de jamón ibérico, lomo ibérico o cecina."}, {"id": 19, "name": "Pulguita de tortilla", "group": "para-picar", "pic": "plato-a5eb287b.webp", "price": "2,50 €", "desc": "Pulguita de tortilla Terracotta."}, {"id": 20, "name": "Pan de aceituna", "group": "para-picar", "pic": "plato-45af55b6.webp", "price": "4,00 € / 6,50 €", "desc": "Pan de aceitunas con jamón ibérico, lomo ibérico o cecina y tomate emulsionado."}, {"id": 21, "name": "Bowl base arroz sushi", "group": "comidas", "pic": "plato-2ed2d36a.webp", "price": "11,90 € / 13,90 €", "desc": "Con edamame, ensalada wakame, pak choi y alga nori, aliñado con salsa de soja y aceite de sésamo. Elige salmón fresco marinado, pollo o aguacate."}, {"id": 22, "name": "Bowl base huevos", "group": "comidas", "pic": "plato-c7dfcad9.webp", "price": "2,30 € / 4,30 €", "desc": "Huevos revueltos, cocidos, a la plancha o a baja temperatura. Elige los acompañamientos. Consulta el precio de la patata hervida."}, {"id": 23, "name": "Tataki de atún y tomate", "group": "comidas", "pic": "plato-caf1ae09.webp", "price": "13,90 € / 15,90 €", "desc": "Tataki de atún acompañado de tomate en texturas."}, {"id": 24, "name": "Ensalada de pastrami", "group": "comidas", "pic": "plato-935b34da.webp", "price": "10,90 € / 12,90 €", "desc": "Ensalada de pastrami con cogollos y picatostes, aliñada con miel y mostaza."}, {"id": 25, "name": "Tempura de verdura y langostinos", "group": "comidas", "pic": "plato-81a964ed.webp", "price": "10,90 € / 12,90 €", "desc": "Tempura de verdura y langostinos acompañada de salsa mayo."}, {"id": 26, "name": "Ensaladilla rusa de langostino", "group": "comidas", "pic": "plato-1851516e.webp", "price": "10,90 € / 12,90 €", "desc": "Ensaladilla rusa de langostino con tartar de atún. (En Temporada)."}, {"id": 27, "name": "Hamburguesa Guitarra", "group": "comidas", "pic": "plato-c604c577.webp", "price": "11,90 € / 13,90 €", "desc": "Carne de vacuno (200 g), queso ahumado, rúcula y tomates confitados en pan de cristal."}, {"id": 28, "name": "Costillas con salsa BBQ", "group": "comidas", "pic": "plato-76fe5f01.webp", "price": "18,90 € / 20,90 €", "desc": "Costillas a baja temperatura, con patatas gajo y salsa casera de barbacoa y miel."}, {"id": 29, "name": "Sándwich de pastrami", "group": "comidas", "pic": "plato-59225fc6.webp", "price": "8,90 € / 10,90 €", "desc": "Sándwich de pastrami y cogollo con salsa de miel y mostaza, en pan de semillas."}, {"id": 30, "name": "Tarta de queso", "group": "postres", "pic": "plato-37dc1e4e.webp", "price": "4,50 €", "desc": ""}, {"id": 31, "name": "Tarta de chocolate y naranja", "group": "postres", "pic": "plato-edbf522e.webp", "price": "4,50 €", "desc": ""}, {"id": 32, "name": "Batido Chips Ahoy", "group": "postres", "pic": "plato-91b9d083.webp", "price": "4,90 €", "desc": ""}, {"id": 33, "name": "Batido natural de fresa y plátano", "group": "postres", "pic": "plato-5abdaaf3.webp", "price": "4,90 €", "desc": ""}, {"id": 34, "name": "Café affogato", "group": "postres", "pic": "plato-8e52849c.webp", "price": "5,50 €", "desc": ""}];
(()=>{
'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],box=$('#box'),view=$('#view'),home=$('.brand').href;
const mark=(accion,zona)=>{(window.dataLayer??=[]).push({event:'terra_accion',accion,zona})};
const stateKey='tc-cesta-v6',now=()=>Object.fromEntries(new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const today=()=>{let {year,month,day}=now();return [year,month,day].join('-')};
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
let cart=[],stored=true;
try{let data=JSON.parse(sessionStorage.getItem(stateKey)||'[]');if(Array.isArray(data))cart=data.filter(x=>platos[x.i]&&Number.isInteger(x.n)&&x.n>0&&typeof x.opt==='string')}catch{stored=false}
function refresh(){
 try{sessionStorage.setItem(stateKey,JSON.stringify(cart))}catch{stored=false}
 let count=cart.reduce((n,x)=>n+x.n,0);
 all('.pedido').forEach(el=>{el.dataset.name??=el.textContent;el.textContent=count?'Pedido ('+count+')':el.dataset.name});
}
refresh();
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
 let i=clock<'08:00'||clock>'16:00'||clock<='12:00'?0:clock<='13:30'?1:clock<='15:30'?2:3;
 let hash=location.hash.slice(1).replace(/^category-(.*)-section$/,'$1');
 let chosen=document.getElementById(hash)?.closest('.menuSection')?.id||ids[i];
 all('.menuSection').forEach(section=>section.hidden=section.id!==chosen);
 all('.tabs a').forEach(a=>a.hash==='#'+chosen?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
 if(hash)requestAnimationFrame(()=>{(document.getElementById(hash)||document.getElementById(chosen)).scrollIntoView({block:'start'})});
}
tab();window.addEventListener('hashchange',tab);
const opt=(s,type='checkbox')=>'<label class="opt"><input type="'+type+'" name="op" value="'+esc(s)+'">'+esc(s)+'</label>';
function add(i){
 let x=platos[i],egg=i===7||i===22;
 let choice=egg?'<label>¿Cómo quieres los huevos?<select name="egg"><option>Revueltos</option><option>A baja temperatura</option><option>A la plancha</option><option>Cocidos</option></select></label><fieldset><legend>Añade lo que te apetezca</legend>'+['Salmón marinado +2,50 €','Pavo casero +2 €','Aguacate +2 €','Paleta ibérica +2,50 €','Pan de semillas +1 €','Mayo +0,50 €','Tártara +0,50 €','Tomate emulsionado +0,50 €'].map(s=>opt(s)).join('')+'</fieldset>':'';
 const prices=x.price.split('/').map(s=>s.trim());
 let combo=prices.length>1?'<fieldset><legend>Elige una opción</legend><label class="opt"><input type="radio" name="opPrecio" checked value="Solo">Solo · '+esc(prices[0])+'</label><label class="opt"><input type="radio" name="opPrecio" value="'+(i<8?'En desayuno':'Con bebida')+'">'+(i<8?'En desayuno (L–V hasta las 12)':'Con bebida')+' · '+esc(prices[1])+'</label></fieldset>':'';
 if(i===1)choice=opt('Mermelada casera +1 €')+opt('Crema de cacao +1,50 €');
 if(i===4)choice=opt('Mantequilla +0,50 €')+opt('Mermelada casera +1 €')+opt('Aceite de oliva virgen extra +0,50 €');
 if([6,13,18,20].includes(i))choice='<label>Elige tu acompañamiento<select name="egg"><option>'+(i===6?'Paleta ibérica':'Jamón ibérico')+'</option><option>Lomo ibérico</option><option>Cecina</option></select></label>';
 if(i===21)choice='<label>Elige tu bowl<select name="egg"><option>Salmón marinado</option><option>Pollo</option><option>Aguacate</option></select></label>';
 show(x.name,'<form id="add"><span class="price">'+esc(x.price)+'</span><p>'+esc(x.desc)+'</p>'+choice+combo+'<label>Cantidad<input type="number" min="1" max="99" name="qty" value="1" required></label><button class="cta">Añadir al pedido</button></form>');
 $('#add').onsubmit=e=>{
 e.preventDefault();let fd=new FormData(e.target);cart.push({i,n:+fd.get('qty'),opt:[fd.get('opPrecio'),fd.get('egg'),...fd.getAll('op')].filter(Boolean).join(', ')});refresh();mark('anadir',x.group);request('pedido')};
}
function request(kind){
 const order=kind==='pedido',group=kind==='grupo',seat=kind==='mesa'||group,whole=kind==='entera',pin=kind==='pincho';
 let name={pedido:'Para recoger',grupo:'Consultar la sala',mesa:'Reservar mesa',pincho:'Reservar pinchos',entera:'Encargar tortilla'}[kind];
 const entries=cart.map(x=>x.n+' × '+platos[x.i].name+(x.opt?' · '+x.opt:''));
 let html=order?entries.map((x,i)=>'<div class="entry">'+esc(x)+'<button data-remove="'+i+'" aria-label="Quitar '+esc(platos[cart[i].i].name)+'">Quitar</button></div>').join(''):'';
 if(order)html+=(stored?'':'<p>Tu navegador limita el guardado. Termina el pedido sin cambiar de página.</p>')+'<p><a class="line" href="'+home+'carta/" id="again">'+(cart.length?'Añadir más platos':'Elegir platos en la carta')+' →</a></p>';
 if(order&&!cart.length)html+='<p>También puedes encargar tu tortilla directamente.</p><button class="cta" data-action="entera">Encargar una entera</button>';
 else html+='<form id="req">'+(!order?'<label>'+(seat?'Personas':pin?'Pinchos':'Tortillas enteras')+'<input type="number" required name="count" min="'+(group?15:1)+'" value="'+(group?15:seat?2:1)+'"></label>':'')+'<div class="pair"><label>Día<input type="date" name="date" min="'+today()+'" required></label><label>Hora<input type="time" required name="hour"></label></div><small>L–V de 8:45 a 16:00 · Sábados de 10 a 16 h. Consulta los festivos.</small><label>'+(group?'¿Qué quieres organizar?':'¿Algo más? (opcional)')+'<textarea name="note" rows="2" maxlength="350" '+(group?'required':'')+'></textarea></label><p class="warn" role="alert"></p><button class="cta">Continuar en WhatsApp ↗</button><p>Envía el mensaje y espera nuestra confirmación de '+(seat||pin?'disponibilidad':'disponibilidad, precio y recogida')+'. También puedes llamar al <a href="tel:+34649894751">649 894 751</a>.</p></form>';
 show(name,html);mark('abrir',kind);
 if(order&&$('.tabs'))$('#again').onclick=e=>{e.preventDefault();box.close()};
 if(!$('#req'))return;
 const dayField=$('#req input[type=date]');
 dayField.oninput=()=>{$('.warn').textContent=['12-24','12-25','12-31','01-01','01-05','01-06'].includes(dayField.value.slice(5))?'Fecha con posible horario especial. Consulta por WhatsApp antes de desplazarte.':''};
 $('#req').onsubmit=e=>{
 e.preventDefault();let {count,date,hour,note}=Object.fromEntries(new FormData(e.target)),dow=new Date(date+'T12:00:00Z').getUTCDay(),t=now(),msg='';
 if(!dow)msg='Los domingos cerramos. Elige otro día.';
 else if(hour<(dow===6?'10:00':'08:45')||hour>='16:00')msg='Elige una hora dentro del horario de apertura y antes de las 16:00.';
 else if(date<today()||date===today()&&hour<=t.hour+':'+t.minute)msg='Elige una fecha y hora futuras en Valladolid.';
 else if(order&&cart.some(x=>x.opt.includes('En desayuno'))&&(dow===6||hour>'12:00'))msg='La opción de desayuno es de lunes a viernes hasta las doce.';
 $('.warn').textContent=msg;if(msg)return;
 let when='el '+date.split('-').reverse().join('/')+' a las '+hour+' h';
 let body=order?'¿Podéis prepararme para recoger '+when+'?\n'+entries.join('\n'):seat?'¿Tenéis '+(group?'la sala disponible':'mesa')+' para '+count+' personas '+when+'?':'¿Me podéis guardar '+count+' '+(whole?(count==='1'?'tortilla entera':'tortillas enteras')+' para recoger':(count==='1'?'pincho':'pinchos')+' de tortilla para tomar allí')+' '+when+'?';
 if(['12-24','12-25','12-31','01-01','01-05','01-06'].includes(date.slice(5)))body='¿Abrís en esa fecha? '+body;
 let text='Hola, Terracotta. '+body+(note.trim()?'\n'+note.trim():'')+'\n¿Me confirmáis'+(seat?' disponibilidad':' precio y disponibilidad')+'? Gracias.';
 mark('paso_whatsapp',kind);location.assign('https://wa.me/34649894751?text='+encodeURIComponent(text));
 };
}
document.addEventListener('click',e=>{
 const el=e.target.closest('a,button');if(!el)return;
 const d=el.dataset;
 if(d.action){e.preventDefault();request(d.action)}
 else if(d.add)add(+d.add);
 else if(d.remove){cart.splice(+d.remove,1);refresh();request('pedido')}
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
