const $ = selector => document.querySelector(selector);
const img = (file, alt='') => {
  const element = new Image();
  element.src = 'media/'+file;
  element.alt = alt;
  element.loading = 'lazy';
  return element;
};
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let current = vista;
let playTimer;

const reviewStops = new Map();
const whatsapp = Terracotta.whatsapp;
$('#consulta').href = whatsapp('Hola, Terracotta. ¿Podemos consultar disponibilidad para la sala? La fecha sería ___ y seríamos ___ personas. Gracias.');
$('#reservar-mesa').href = whatsapp('Hola, Terracotta. ¿Podría consultar disponibilidad para reservar una mesa?');

function reseñas(host, key) {
  reviewStops.get(host)?.();
  const data = [...(ResenasTerracotta[key] ?? [])];
  const lead = ((key === 'huebowl' && data[0]?.autor === 'Ester') || (key === 'desayuno' && data[0]?.autor === 'Adrián')) ? 1 : 0;
  for (let n = data.length - 1; n > lead; n--) {
    const j = lead + Math.floor(Math.random() * (n - lead + 1));
    [data[n], data[j]] = [data[j], data[n]];
  }
  if (!data?.length) return;
  host.innerHTML = '<div class="quotes" role="region" aria-label="Reseñas de Google"><figure><blockquote></blockquote><figcaption><a href="https://www.google.com/maps/place/Terracotta/data=!4m2!3m1!1s0xd4713591bef69fb:0xc815b11d4d546589" aria-label="Ver reseñas en Google"></a></figcaption></figure><div class="quote-controls"><button type="button" aria-label="Reseña anterior">‹</button><button type="button" aria-label="Pausar reseñas">Ⅱ</button><button type="button" aria-label="Siguiente reseña">›</button></div></div>';
  const track = host.firstElementChild;
  const [prev,pause,next] = track.querySelectorAll('button');
  let i=0, start=0, stopped=reduced.matches;
  const draw = () => {
    track.querySelector('blockquote').textContent = '«'+data[i].texto+'»';
    const credit = track.querySelector('a');
    credit.textContent = data[i].autor+' dixit';
    credit.setAttribute('aria-label', data[i].autor+' dixit. Ver reseñas en Google');
    track.querySelector('figure').setAttribute('aria-live', stopped ? 'polite' : 'off');
    pause.textContent = stopped ? '▶' : 'Ⅱ';
    pause.setAttribute('aria-label',stopped ? 'Reanudar reseñas' : 'Pausar reseñas');
  };
  const shift = delta => { i = (i+delta+data.length)%data.length; draw(); };
  draw();
  if (data.length===1) { track.querySelector('.quote-controls').remove(); return; }
  const manual = delta => { stopped=true; shift(delta); };
  prev.onclick = () => manual(-1);
  next.onclick = () => manual(1);
  pause.onclick = () => { stopped=!stopped; draw(); };
  track.addEventListener('touchstart', event => {start=event.touches[0].clientX; stopped=true; draw();}, {passive:true});
  track.addEventListener('touchend', event => {
    const delta=event.changedTouches[0].clientX-start;
    if(Math.abs(delta)>35) manual(delta<0?1:-1);
  }, {passive:true});
  const timer=setInterval(() => {
    if(!stopped && !reduced.matches && !document.hidden && !track.matches(':focus-within')) shift(1);
  },9000);
  reviewStops.set(host,()=>clearInterval(timer));
}

function products(state, phase) {
  const host=$('#ahora');
  host.innerHTML='<div class="section-title"><p class="eyebrow"></p><h2></h2></div><div class="featured"></div><div class="now-quotes"></div>';
  host.querySelector('.eyebrow').textContent=state.abierto && (!state.vista || state.franja===Terracotta.estado(new Date(),null).franja) ? 'Lo de ahora' : state.vista ? 'Vista de '+state.franja : 'En la próxima apertura';
  host.querySelector('h2').textContent=phase.titulo;
  if(state.franja==='desayuno') {
    const cite=document.createElement('a');
    cite.className='headline-credit';
    cite.href='https://www.google.com/maps/place/Terracotta/data=!4m2!3m1!1s0xd4713591bef69fb:0xc815b11d4d546589';
    cite.textContent='Adrián dixit';
    host.querySelector('.section-title').append(cite);
  }
  if(state.franja==='tarde' && host.getBoundingClientRect().top>=innerHeight) host.classList.remove('lit');
  const featured=host.querySelector('.featured');
  if(!phase.destacados.length) {
    featured.classList.add('drink');
    const scene=img('tarde-barra.webp','La barra de Terracotta, con su frente terracota');
    scene.className='night-scene';
    host.prepend(scene);
    const copy=document.createElement('p');
    copy.textContent='Un café o algo de beber. La cocina ya ha cerrado.';
    const link=document.createElement('a');
    link.href='carta/';
    link.className='btn ghost';
    link.textContent='Ver la carta';
    featured.append(copy,link);
  }
  const entries = state.oferta?.producto ? [{...state.oferta.producto,precio:state.oferta.precio},...phase.destacados.filter(x=>x.id!==state.oferta.producto.id)].slice(0,3) : phase.destacados;
  for (const dish of entries) {
    const card=document.createElement('article');
    const copy=document.createElement('div');
    const title=document.createElement('h3');
    const cost=document.createElement('p');
    const link=document.createElement('a');
    title.textContent=dish.nombre;
    cost.textContent=dish.precio;
    link.href='carta/#plato-'+dish.id;
    link.className='dish-link';
    link.textContent='Ver en carta';
    if(state.desayuno && dish.id===5) {
      const base=Number.parseFloat(dish.precio.replace(',','.'));
      const combo=new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(base+Franjas.suplementoDesayuno/100);
      cost.textContent+=' · '+combo+' con café y zumo pequeño o fruta';
    }
    copy.append(title,cost,link);
    const visual=document.createElement('div');
    visual.className='dish-visual';
    visual.append(img(dish.foto,dish.nombre));
    if(dish.video) {
      const film=document.createElement('video');
      film.className='dish-film';
      film.muted=film.defaultMuted=film.loop=film.playsInline=true;
      film.dataset.source=dish.video;
      film.setAttribute('aria-hidden','true');
      visual.append(film);
    }
    if(dish.id===5) visual.classList.add('toast-visual');
    card.append(visual,copy);
    featured.append(card);
  }
  reseñas(host.querySelector('.now-quotes'),state.franja);
}
let filmObserver;
function film() {
  clearTimeout(playTimer);
  filmObserver?.disconnect();
  const video=$('.dish-film');
  if(!video) return;
  if(reduced.matches) {
    video.pause();
    video.classList.remove('playing');
    video.removeAttribute('src');
    video.load();
    return;
  }
  playTimer=setTimeout(()=>{
    filmObserver=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting) {video.pause();return;}
      if(!video.src) video.src=video.dataset.source;
      video.play().then(()=>video.classList.add('playing')).catch(()=>{});
    },{threshold:.18});
    filmObserver.observe(video);
  },2300);
}
function render(state) {
  const phase=Franjas.franjas[state.franja];
  const night=state.franja==='tarde';
  document.documentElement.dataset.franja=state.franja;
  $('.hero-photo').src=phase.fondo.replace('.webp',matchMedia('(max-width: 600px)').matches ? '-movil.webp' : '.webp');
  $('#entrada').textContent=phase.linea;
  $('#estado').textContent=state.texto;
  $('#hero-action').textContent=night ? 'Entrar en la barra' : 'Ver lo de ahora';
  $('#hero-action').href='#ahora';
  const previous=$('.now-quotes');
  if(previous) { reviewStops.get(previous)?.(); reviewStops.delete(previous); }
  products(state,phase);
  $('#bowl').hidden=night;
  $('#tortilla').hidden=night;
  $('#despues').hidden=!night;
  const booking=$('.booking');
  (night ? $('#reserva-noche') : $('.tortilla .confirmation').parentElement).prepend(booking);
  if(!night) $('.tortilla .confirmation').before(booking);
  $('.confirmation').hidden=night;
  booking.querySelector('summary').textContent=night ? 'Pinchos y tortilla entera' : 'Reservar tortilla';
  $('#proximo').textContent='Huebowl y tortilla desde el '+Terracotta.avanzar(state.dia,1).split('-').reverse().join('/')+'.';
  $('#navidad').hidden=!Object.hasOwn(Franjas.excepciones,state.dia);
  $('#navidad').textContent='Del 21 al 27 de diciembre: tardes de lunes a sábado, 18:00–22:00. El 24 hasta las 20:00; el 25 cerrado.';
  film();
}
const form=$('#reserva');
const dia=form.elements.dia, hora=form.elements.hora;
function listaHoras() {
  hora.replaceChildren();
  for(const time of Terracotta.horas(dia.value,dia.value===current.dia ? current.hora : null)) {
    hora.add(new Option(Terracotta.legible(time),time));
  }
}
function fechas() {
  const noche=current.franja==='tarde';
  dia.replaceChildren();
  let first;
  for(let i=noche?1:0;i<15;i++) {
    const date=Terracotta.avanzar(current.dia,i);
    const slots=Terracotta.horas(date,i===0 ? current.hora : null);
    if(!slots.length) continue;
    first ??= {date,time:slots[0]};
    dia.add(new Option(new Intl.DateTimeFormat('es-ES',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(date+'T12:00Z')),date));
  }
  if(noche && first) $('#proximo').textContent='Huebowl y tortilla. '+Terracotta.contexto(first.date,current.dia)+', desde las '+Terracotta.legible(first.time)+'.';
  listaHoras();
}
dia.onchange=listaHoras;
form.onsubmit=event=>{
  event.preventDefault();
  const nueva=Terracotta.estado();
  if(!Terracotta.horas(dia.value,dia.value===nueva.dia?nueva.hora:null).includes(hora.value) || dia.value<nueva.dia) {
    current=nueva;
    fechas();
    hora.focus();
    return;
  }
  const number=Number(form.elements.cantidad.value);
  const item=form.elements.tipo.value==='entera' ? (number===1?'tortilla entera':'tortillas enteras') : (number===1?'pincho de tortilla':'pinchos de tortilla');
  const fecha=dia.value.split('-').reverse().join('/');
  location.href=whatsapp('Hola, Terracotta. ¿Podéis guardarme '+number+' '+item+' para el '+fecha+' a las '+Terracotta.legible(hora.value)+'? ¿Me confirmáis si hay disponibilidad? ¡Gracias!');
};
$('#noche-tortilla').onclick=()=>{ $('.booking').open=true; form.elements.tipo.focus(); };
const selector=$('#selector');
selector.value=current.vista ?? '';
selector.onchange=()=>{
  const url = new URL(location.href);
  if(selector.value) url.searchParams.set('franja',selector.value);
  else url.searchParams.delete('franja');
  history.replaceState(null,'',url);
  current=Terracotta.estado();
  render(current);
  fechas();
  window.scrollTo(0,0);
};
render(current);
fechas();
for(const host of document.querySelectorAll('[data-resenas]')) reseñas(host,host.dataset.resenas);
reduced.addEventListener('change',film);
setInterval(()=>{
  const next=Terracotta.estado();
  const changed=next.franja!==current.franja || next.desayuno!==current.desayuno || next.oferta!==current.oferta || next.abierto!==current.abierto;
  const dayChanged=next.dia!==current.dia;
  current=next;
  if(changed) render(next);
  else $('#estado').textContent=next.texto;
  if(changed || dayChanged) fechas();
},30000);


if(location.hash.startsWith('#reserva-tortilla')) {
  const panel=$('.booking');
  panel.open=true;
  if(location.hash.endsWith('-entera')) form.elements.tipo.value='entera';
  requestAnimationFrame(()=>panel.scrollIntoView({block:'center'}));
}

const room = $('#sala');
const roomSlides = [
  ['equipo', 'Desayuno de equipo'],
  ['reunion', 'Presentación o reunión'],
  ['cumple', 'Cumpleaños'],
  ['taller', 'Taller o clase'],
  ['tarde', 'Picoteo de tarde'],
];
const roomPicture = $('#foto-sala');
const roomType = $('#sala-tipo');
const roomControls = $('.sala-controls');
const [roomPrev, roomPause, roomNext] = roomControls.querySelectorAll('button');
let roomIndex = 0;
let roomVisible = false;
let roomPaused = reduced.matches;

function roomPlayback(paused) {
  roomPaused = paused;
  roomPause.textContent = paused ? '▶' : 'Ⅱ';
  roomPause.setAttribute('aria-label', paused ? 'Reanudar eventos' : 'Pausar eventos');
  roomType.setAttribute('aria-live', paused ? 'polite' : 'off');
}
function roomStep(delta) {
  roomIndex = (roomIndex + delta + roomSlides.length) % roomSlides.length;
  const [file, name] = roomSlides[roomIndex];
  const prefix = 'media/sala-' + file;
  const photo = roomPicture.querySelector('img');
  roomPicture.querySelector('source').srcset = prefix + '-movil.webp';
  photo.src = prefix + '.webp';
  photo.alt = 'Escena ilustrativa en la sala: ' + name.toLowerCase() + '.';
  roomType.textContent = name;
}
roomPrev.onclick = () => { roomPlayback(true); roomStep(-1); };
roomNext.onclick = () => { roomPlayback(true); roomStep(1); };
roomPause.onclick = () => roomPlayback(!roomPaused);
roomPicture.addEventListener('touchstart', () => roomPlayback(true), {passive: true});
roomControls.hidden = false;
roomPlayback(roomPaused);
new IntersectionObserver(([entry]) => {
  roomVisible = entry.isIntersecting;
}, {threshold: .2}).observe(roomPicture);
const roomImageObserver = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return;
  if (!roomPicture.querySelector('img').hasAttribute('src')) roomStep(0);
  roomImageObserver.disconnect();
}, {rootMargin: '320px 0px'});
roomImageObserver.observe(roomPicture);
setInterval(() => {
  if (roomVisible && !roomPaused && !reduced.matches && !document.hidden &&
      !room.matches(':focus-within, :hover')) roomStep(1);
}, 7000);
