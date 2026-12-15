(() => {
 const header = document.querySelector('.barra');
 const toggle = document.getElementById('abrir');
 const menu = document.getElementById('menu');
 function open(on) {
   menu.classList.toggle('abierto',on);
   toggle.setAttribute('aria-expanded',String(on));
   toggle.setAttribute('aria-label',on?'Cerrar menú':'Abrir menú');
 }
 toggle.onclick=()=>open(!menu.classList.contains('abierto'));
 document.addEventListener('click',e=>{if(!header.contains(e.target)||e.target.closest('a'))open(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('abierto')){open(false);toggle.focus()}});
 const keys=[...document.querySelectorAll('.selector button')];
 const slides=[...document.querySelectorAll('.escena')];
 function show(n){
   keys.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===n));slides[i].hidden=i!==n});
 }
 keys.forEach((b,i)=>{
   b.onclick=()=>show(i);
   b.onkeydown=e=>{
     if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
       const n=(i+(e.key==='ArrowRight'?1:-1)+keys.length)%keys.length;
       keys[n].focus();show(n);
     }
   };
 });
 let start;
 const stage=document.querySelector('.portada');
 stage.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 stage.addEventListener('touchend',e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))show((slides.findIndex(s=>!s.hidden)+(dx>0?-1:1)+slides.length)%slides.length);
    start=null;
 },{passive:true});
})();