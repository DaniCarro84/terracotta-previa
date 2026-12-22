(() => {
  const root = document.querySelector('#huebowl');
  if (!root) return;
  const url = new URL('media/', document.currentScript.src);
  const buttons = [...root.querySelectorAll('[data-food]')];
  const plate = root.querySelector('.plate');
  const total = root.querySelector('#total');
  const combo = root.querySelector('#combo-desayuno');
  const ticket = document.querySelector('#ticket');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const euros = new Intl.NumberFormat('es-ES', {style:'currency',currency:'EUR'});
  // Fixed poses on the 1080 x 900 photo. Rows run from back to front within each portion.
  const data = {
    "mayo": [
      ["huebowl-mayo-1.webp", 917, 275, 133, 132]
    ],
    "tartara": [
      ["huebowl-tartara-1.webp", 936, 466, 135, 138]
    ],
    "tomate": [
      ["huebowl-tomate-1.webp", 910, 652, 135, 135]
    ],
    "pan": [
      ["huebowl-pan-1.webp", 145, 474, 263, 306]
    ],
    "desayuno": [
      ["huebowl-desayuno-1.webp", 433, 105, 104, 135],
      ["huebowl-desayuno-2.webp", 735, 158, 230, 283]
    ],
    aguacate: [["huebowl-monton-aguacate.webp", 448, 423, 170, 219]],
    salmon: [["huebowl-monton-salmon.webp", 571, 359, 222, 199]],
    pavo: [["huebowl-monton-pavo.webp", 636, 483, 205, 180]],
    paleta: [["huebowl-monton-paleta.webp", 507, 535, 190, 204]],
    rev: [["huebowl-base-rev.webp", 535, 438, 504, 504]],
    coc: [["huebowl-base-coc.webp", 535, 438, 504, 504]],
    plancha: [["huebowl-base-plancha.webp", 535, 438, 504, 504]],
    baja: [["huebowl-base-baja.webp", 535, 438, 504, 504]],
  };
  const indoor = ['aguacate','salmon','pavo','paleta'];
  const centers = Object.fromEntries(indoor.map(group => {
    const rows = data[group];
    return [group,[
      rows.reduce((sum,row) => sum+row[1],0)/rows.length,
      rows.reduce((sum,row) => sum+row[2],0)/rows.length
    ]];
  }));
  const outdoor = ['pan','mayo','tartara','tomate'];
  const options = new Set();
  const assets = new Map();
  const pieces = new Map();
  const contactShadows = new Map();
  const surface = 'huebowl-escena.webp';
  let egg = 'rev', cost = 380, frame = 0, signature = '', ready = false;
  let previousEgg;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d',{alpha:false});
  plate.replaceChildren(canvas);
  const backdrop = document.createElement('canvas');
  const backdropCtx = backdrop.getContext('2d',{alpha:false});
  const shadow = document.createElement('canvas');
  shadow.width = shadow.height = 96;
  const brush = shadow.getContext('2d');
  const gradient = brush.createRadialGradient(48,48,3,48,48,48);
  gradient.addColorStop(0,'rgba(24,18,14,.68)');
  gradient.addColorStop(1,'rgba(24,18,14,0)');
  brush.fillStyle = gradient;
  brush.fillRect(0,0,96,96);

  function contactShadow(image) {
    const silhouette = document.createElement('canvas');
    const {width, height} = image;
    silhouette.width = width;
    silhouette.height = height;
    const mask = silhouette.getContext('2d');
    mask.drawImage(image, 0, 0);
    mask.globalCompositeOperation = 'source-in';
    mask.fillStyle = '#21160f';
    mask.fillRect(0, 0, width, height);

    const shadow = document.createElement('canvas');
    shadow.width = width + 40;
    shadow.height = height + 40;
    const brush = shadow.getContext('2d');
    brush.filter = 'blur(8px)';
    brush.globalAlpha = .32;
    brush.drawImage(silhouette, 24, 27);
    brush.filter = 'blur(1.6px)';
    brush.globalAlpha = .68;
    brush.drawImage(silhouette, 21, 22);
    return shadow;
  }

  function pose(piece, now) {
    const {to, from, remove, start, animate, group, index} = piece;
    if (!animate || reduced.matches) return {...to,z:0,a:remove?0:1,turn:0};
    const age = Math.max(0,now-start);
    if (remove) {
      const t = Math.min(1,age/220);
      return {...from,z:from.z+290*t*t,a:from.a*(1-t),turn:from.turn+(to.layer===1?0:.21*t)};
    }
    if (to.layer === 1) {
      const t = Math.min(1,age/(215+(index%3)*16));
      return {...to,z:to.drop*(1-t*t),a:from ? 1 : Math.min(1,age/75),turn:0};
    }
    const jar = outdoor.includes(group) && group !== 'pan';
    const duration = jar ? 285 : group === 'pan' ? 350 : 262+(index%3)*16;
    const t = Math.min(1,age/duration);
    const rebound = Math.max(0,Math.min(1,(age-duration)/160));
    const z = (jar?200:group==='pan'?245:330)*(1-t*t)+Math.sin(Math.PI*rebound)*(1-rebound)*(jar?5:group==='pan'?11:21);
    const drift = index%2 ? 1 : -1;
    return {...to,x:to.x+drift*(group==='pan'?0:28)*(1-t),z,a:Math.min(1,age/65),turn:drift*(jar?.09:group==='pan'?.06:.52)*(1-t)};
  }

  function draw(now) {
    frame = 0;
    ctx.setTransform(canvas.width/1080,0,0,canvas.height/900,0,0);
    ctx.drawImage(backdrop,0,0,1080,900);
    let more = false;
    const layers = [[],[],[]];
    for (const [file,piece] of pieces) {
      const o = pose(piece,now);
      if (piece.remove && !o.a) { pieces.delete(file); continue; }
      if (!reduced.matches && piece.animate && now-piece.start<540) more = true;
      if (o.a) layers[o.layer].push([file,o,piece.group]);
    }
    function paint([file,o]) {
      if (o.layer === 1 && o.depth === 0) {
        ctx.drawImage(assets.get(file), o.x-o.w/2, o.y-o.h/2, o.w, o.h);
        return;
      }
      const elevation = Math.min(1,o.z/330);
      const sw=o.w*(.95+.5*elevation), sh=o.h*(.77+.5*elevation);
      const contact = o.layer===1 && contactShadows.get(file);
      if (contact) {
        ctx.globalAlpha=o.a*(1-.65*elevation);
        ctx.drawImage(contact,o.x-o.w/2-20,o.y-o.h/2-20);
      } else {
        ctx.globalAlpha=o.a*(.78-.44*elevation);
        ctx.drawImage(shadow,o.x-sw/2+5,o.y-sh/2+8,sw,sh);
      }
      ctx.globalAlpha=o.a;
      if (o.turn || o.z) {
        ctx.save();
        ctx.translate(o.x,o.y-o.z*(o.layer===0?.34:.69));
        ctx.rotate(o.turn);
        const zoom=1+(o.layer===1?0:o.layer===2?.07:.2)*elevation;
        ctx.drawImage(assets.get(file),-o.w*zoom/2,-o.h*zoom/2,o.w*zoom,o.h*zoom);
        ctx.restore();
      } else {
        ctx.drawImage(assets.get(file),o.x-o.w/2,o.y-o.h/2,o.w,o.h);
      }
      ctx.globalAlpha=1;
    }
    if (layers[0].length) {
      layers[0].forEach(paint);
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(535,438,272,271,0,0,Math.PI*2);
      ctx.clip();
      ctx.drawImage(backdrop,0,0,1080,900);
      ctx.restore();
    }
    if (layers[1].length) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(535,438,257,256,0,0,Math.PI*2);
      ctx.clip();
      layers[1].sort((a,b) => a[1].depth-b[1].depth);
      layers[1].forEach(paint);
      ctx.restore();
    }
    layers[2].forEach(paint);
    if (more) requestDraw();
  }

  function requestDraw() { if (!frame) frame=requestAnimationFrame(draw); }

  function arrange(animate=true) {
    if (!ready) return;
    const active = [...options].filter(key => indoor.includes(key));
    const groups = [...(combo.checked?['desayuno']:[]),egg,...active,
      ...outdoor.filter(key => options.has(key))];
    const next = groups.join(',');
    if (next === signature) return;
    signature = next;
    const now = performance.now();
    const changedEgg = previousEgg !== undefined && previousEgg !== egg;
    previousEgg = egg;
    const living = new Set();

    for (const group of groups) {
      const layer = group==='desayuno' ? 0 : outdoor.includes(group) ? 2 : 1;
      const topping = layer===1 && group!==egg;
      const depth = topping ? active.indexOf(group)+1 : 0;
      // Each newly added portion leans toward the previous one. Its pose is
      // stored on arrival, so later additions or removals cannot drag it.
      let shiftX = 0, shiftY = 0;
      if (topping && depth>1) {
        const [cx,cy] = centers[group];
        const [px,py] = centers[active[depth-2]];
        const distance = Math.hypot(px-cx,py-cy);
        shiftX = Math.round(10*(px-cx)/distance);
        shiftY = Math.round(10*(py-cy)/distance);
      }
      data[group].forEach(([file,x,y,w,h],index) => {
        living.add(file);
        const old = pieces.get(file);
        const drop = changedEgg ? 34 : 220;
        if (old && !old.remove && !(changedEgg && topping)) {
          // Keep the whole motion timeline, even when another tap arrives mid-fall.
          old.to.depth = depth;
          return;
        }
        const held = old && !old.remove;
        const to = {x:held ? old.to.x : x+shiftX,y:held ? old.to.y : y+shiftY,w,h,layer,depth,drop};
        pieces.set(file,{group,index,to,from:held ? pose(old,now) : null,
          start:now+index*24+(changedEgg && topping?103:0),animate:animate && (layer!==1 || topping)});
      });
    }
    for (const [file,piece] of pieces) {
      if (!living.has(file) && !piece.remove) {
        if (changedEgg && !indoor.includes(piece.group) && piece.to.layer===1) pieces.delete(file);
        else pieces.set(file,{...piece,from:pose(piece,now),start:now,remove:true,animate});
      }
    }
    plate.dataset.selection = next;
    requestDraw();
  }

  function update() {
    const available=typeof Terracotta==='undefined' || Terracotta.estado(new Date(),null).desayuno;
    combo.parentElement.hidden=!available;
    if (!available) combo.checked=false;
    const supplement=typeof Franjas==='undefined'?150:Franjas.suplementoDesayuno;
    cost=380+(combo.checked?supplement:0);
    for (const button of buttons) {
      const active=button.dataset.food===egg || options.has(button.dataset.food);
      button.setAttribute('aria-pressed',String(active));
      if (active) cost+=Number(button.dataset.cents);
    }
    total.textContent=euros.format(cost/100);
    arrange();
  }

  for (const button of buttons) button.onclick=()=>{
    const key=button.dataset.food;
    if (!Number(button.dataset.cents)) egg=key;
    else if (!options.delete(key)) options.add(key);
    update();
  };
  combo.onchange=update;
  root.querySelector('#mostrar').onclick=()=>{
    update();
    const names=[...options].map(k=>buttons.find(b=>b.dataset.food===k).dataset.label);
    const title='Huevos '+buttons.find(b=>b.dataset.food===egg).dataset.label;
    ticket.querySelector('#pedido').textContent=title+
      (names.length?' con '+new Intl.ListFormat('es').format(names):'')+
      (combo.checked?' · Con café y zumo pequeño o fruta':'');
    ticket.querySelector('#importe').textContent=euros.format(cost/100);
    ticket.showModal();
  };
  reduced.addEventListener('change',()=>{if(ready) requestDraw();});
  update();
  if (typeof Terracotta!=='undefined') setInterval(update,30000);

  function resize() {
    const w=Math.min(1080,Math.round(plate.clientWidth*Math.min(devicePixelRatio,plate.clientWidth<480?1.14:2)));
    if (!w || !ready || (backdrop.width===w && backdrop.height===Math.round(w*900/1080))) return;
    canvas.width=backdrop.width=w;
    canvas.height=backdrop.height=Math.round(w*900/1080);
    backdropCtx.drawImage(assets.get(surface),0,0,backdrop.width,backdrop.height);
    requestDraw();
  }
  new ResizeObserver(resize).observe(plate);
  const observer=new IntersectionObserver(async ([entry])=>{
    if(!entry.isIntersecting) return;
    observer.disconnect();
    try {
      const names=[surface,...Object.values(data).flat().map(x=>x[0])];
      await Promise.all(names.map(async name=>{
        const image=new Image();
        image.src=new URL(name,url).href;
        await image.decode();
        assets.set(name,image);
        if (indoor.some(group => data[group][0][0] === name)) {
          contactShadows.set(name,contactShadow(image));
        }
      }));
      ready=true;
      resize();
      arrange(false);
      plate.dataset.ready='true';
    } catch (error) {
      plate.textContent='La imagen del Huebowl no se ha podido cargar.';
      console.error(error);
    }
  },{rootMargin:'220px'});
  observer.observe(plate);
})();
