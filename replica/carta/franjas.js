// Selección de la carta que hace la plantilla de Terracotta en WordPress.
// Hora civil de Valladolid. Cada intervalo incluye el último minuto.
(() => {
  'use strict';
  const ranges = [
    ['desayunos', 480, 720],
    ['para-picar', 721, 810],
    ['comidas', 811, 930],
    ['postres', 931, 960]
  ];
  const clock = new Intl.DateTimeFormat('es-ES', {timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const simulation = new URLSearchParams(location.search).get('hora');
  const fixed = /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(simulation) ? simulation : null;
  const items = [...document.querySelectorAll('.hero-grid-item')];
  const cards = [...document.querySelectorAll('.menu-category-section')];
  const container = document.querySelector('.hero-grid');
  const narrow = matchMedia('(max-width:768px)');
  const notice = document.getElementById('previa-terracotta');
  if (fixed && notice) notice.textContent = 'Vista previa · '+fixed+' h en Valladolid';
  if (!container || !cards.length) return;
  const minutes = value => {const [h,m] = value.split(':').map(Number);return h*60+m};
  const key = slug => 'category-'+slug+'-section';
  function current(){
    const t = minutes(fixed || clock.format(new Date()));
    const found = ranges.find(([,start,end]) => t >= start && t <= end);
    return found ? key(found[0]) : '';
  }
  let showing;
  function show(scroll=false, resize=false){
    const fromLink = cards.find(c => '#'+c.id===location.hash);
    const id = fromLink ? fromLink.id : current();
    if (showing===id && !scroll && !resize) return;
    showing=id;
    for(const c of cards) c.classList.toggle('hidden-category', c.id!==id);
    for(const a of items){
      const on=a.hash==='#'+id;
      a.classList.toggle('active-category',on);
      if(on) a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
    }
    const selected=items.find(a=>a.hash==='#'+id);
    if(!fromLink || resize){
      for(const a of items) container.append(a);
      if(selected && narrow.matches) container.prepend(selected);
      if(narrow.matches) container.scrollLeft=0;
    }
    if (fromLink && selected && narrow.matches) {
      const item=selected.getBoundingClientRect(), rail=container.getBoundingClientRect();
      if(item.left<rail.left || item.right>rail.right) container.scrollLeft+=item.left-rail.left-(rail.width-item.width)/2;
    }
    const section=id ? document.getElementById(id) : null;
    if(section){
      section.querySelectorAll('.swiper-container').forEach(el=>el.swiper?.update());
      if(scroll && fromLink) section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
  }
  items.forEach(a=>a.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
    e.preventDefault();
    if(location.hash!==a.hash) history.pushState(null,'',a.hash);
    show(true);
  }));
  // Mantener el sitio de la barra y el título visible al entrar por un enlace.
  const box=container.closest('.hero-grid-section');
  const slot=document.createElement('div');
  box.before(slot);
  slot.append(box);
  const mobileBar=matchMedia('(max-width:767px)');
  function sticky(){
    box.classList.toggle('is-scrolled', mobileBar.matches && slot.getBoundingClientRect().top<=0);
  }
  function measure(){
    const height=mobileBar.matches ? Math.ceil(box.getBoundingClientRect().height) : 0;
    slot.style.height=height ? height+'px' : '';
    for (const card of cards) card.style.scrollMarginTop=height+'px';
    sticky();
  }
  measure();
  if(window.ResizeObserver) new ResizeObserver(measure).observe(box);
  addEventListener('scroll',sticky,{passive:true});
  addEventListener('resize',measure);
  narrow.addEventListener('change',()=>show(false,true));
  addEventListener('hashchange',()=>show(true));
  addEventListener('pageshow',()=>show());
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)show()});
  show(Boolean(location.hash));sticky();
  if(!fixed) setInterval(()=>show(),1000);
  document.querySelectorAll('.menu-item-gallery.swiper-container').forEach(el=>{
    if(el.swiper||!window.Swiper)return;
    const many=el.querySelectorAll('.swiper-slide').length>1;
    new Swiper(el,{loop:many,watchOverflow:true,observer:true,observeParents:true,
      navigation:{nextEl:el.querySelector('.swiper-button-next'),prevEl:el.querySelector('.swiper-button-prev')},
      pagination:{el:el.querySelector('.swiper-pagination'),clickable:true},slidesPerView:1,spaceBetween:10});
  });
})();