(() => {
 'use strict';
 const small = matchMedia('(prefers-reduced-motion: reduce)');
 const clips = [...document.querySelectorAll('.tc-peli video')];
 const visible = new Set(), seen = new WeakSet();
 let playing;
 function start(v) {
   if (playing && playing !== v) playing.pause();
   playing = v;
   if (!v.hasAttribute('src')) v.src = v.dataset.clip;
   seen.add(v);
   v.muted = true;
   v.play().catch(() => { if (playing === v) playing = null; });
 }
 function choose() {
   if (document.hidden || small.matches || navigator.connection?.saveData || playing) return;
   const next = clips.find(v => visible.has(v) && !seen.has(v));
   if (next) start(next);
 }
 const watcher = 'IntersectionObserver' in window && new IntersectionObserver(items => {
   for (const {target:v,intersectionRatio:ratio} of items) {
     if (ratio >= .43) visible.add(v); else visible.delete(v);
     if (ratio < .12 && playing === v) { v.pause(); playing = null; }
   }
   choose();
 }, {threshold:[0,.12,.43]});
 for (const v of clips) {
   const b = v.nextElementSibling;
   function update() {
     const active = !v.paused && !v.ended;
     b.classList.toggle('sonando',active);
     b.setAttribute('aria-label',(active ? 'Pausar' : 'Reproducir') + ' vídeo de ' + v.dataset.nombre);
   }
   v.addEventListener('play',update);
   v.addEventListener('pause',update);
   v.addEventListener('ended',() => {update(); if (playing === v) playing = null;choose();});
   v.addEventListener('error',() => {b.hidden=true;b.style.display='none';if (playing === v) playing=null;choose();});
   b.onclick=()=> {if (v.paused) start(v);else {v.pause();playing=null;}};
   watcher && watcher.observe(v);
 }
 function stop() { if (playing) playing.pause(); playing=null; }
 document.addEventListener('visibilitychange',()=>document.hidden ? stop() : choose());
 small.addEventListener?.('change',()=>small.matches ? stop() : choose());
 const dialog=document.querySelector('.tc-cine');
 if (!dialog) return;
 const requested = new URLSearchParams(location.search).get('plato');
 if (['tosta','huebowl','costillas'].includes(requested)) {
   window.addEventListener('load',async () => {
     await document.fonts.ready;
     const item = document.querySelector('.menu-category-section:not(.hidden-category) [data-cine="../'+requested+'.mp4"]');
     if (item) item.closest('.menu-item').scrollIntoView({block:'start',behavior:'instant'});
   },{once:true});
 }
 const film = dialog.querySelector('video');
 for (const button of document.querySelectorAll('[data-cine]')) {
   button.addEventListener('click',() => {
     if (!dialog.showModal) {location.href=button.dataset.cine;return;}
     dialog.setAttribute('aria-label', button.getAttribute('aria-label'));
     film.src=button.dataset.cine;
     film.poster=film.src.replace('.mp4','.webp');
     dialog.showModal();
     film.play().catch(()=>{});
   });
 }
 dialog.querySelector('button').onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 dialog.addEventListener('close',()=>{film.pause();film.removeAttribute('src');film.load();});
})();