/* Registro local de interacciones. No carga etiquetas ni envía datos. */
(() => {
 const marks = window.dataLayer = window.dataLayer || [];
 function register(action,place) {
   marks.push({event:'terra_accion',accion:action,zona:place});
 }
 document.addEventListener('click',ev=>{
   const el=ev.target.closest('a,button');
   if (!el) return;
   const area=el.closest('section[id],.menu-category-section,.escena,header,footer,.selector') || {};
   const zone=el.matches('.tc-wa')?'flotante':area.id||area.tagName?.toLowerCase()||'pagina';
   if(el.matches('.selector button')) {register('portada',el.getAttribute('aria-controls'));return;}
   if(el.matches('.tc-ver[data-cine]')) {register('video_carta',zone);return;}
   if (!el.href) return;
   const dest=new URL(el.href,document.baseURI);
   if(dest.hostname==='wa.me')register('whatsapp',zone);
   else if(dest.protocol==='tel:')register('llamada',zone);
   else if(el.matches('.fuente'))register('resena',zone);
   else if(dest.pathname.includes('/maps/'))register('indicaciones',zone);
   else if(dest.hostname==='glovoapp.com')register('reparto',zone);
   else if(dest.pathname.includes('/eventos/'))register('sala',zone);
   else if(dest.pathname.includes('/carta/')&&el.getAttribute('href')!=='#')register('carta',zone);
 },true);
})();