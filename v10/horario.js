const Terracotta = (() => {
  const format = new Intl.DateTimeFormat('sv-SE', {timeZone: Franjas.zona, year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', hourCycle:'h23'});
  const minutos = hh => { const [h,m] = hh.split(':').map(Number); return h*60+m; };
  const reloj = n => String(Math.floor(n/60)).padStart(2,'0') + ':' + String(n%60).padStart(2,'0');
  const avanzar = (dia, cantidad) => new Date(Date.parse(dia+'T12:00Z')+cantidad*86400000).toISOString().slice(0,10);
  const semana = dia => new Date(dia+'T12:00Z').getUTCDay();
  const turnos = dia => Franjas.excepciones[dia] ?? Franjas.semana[semana(dia)];
  const legible = hora => hora.replace(/^0/,'');
  const semanaTexto = dia => new Intl.DateTimeFormat('es-ES',{weekday:'long',timeZone:'UTC'}).format(new Date(dia+'T12:00Z'));
  const contexto = (dia, actual) => dia===actual ? 'Hoy' : dia===avanzar(actual,1) ? 'Mañana' : 'El '+semanaTexto(dia);
  function franja(hora) {
    return Object.keys(Franjas.franjas).find(k => minutos(hora)<minutos(Franjas.franjas[k].hasta)) ?? 'tarde';
  }
  function estado(fecha = new Date(), forzada = new URLSearchParams(location.search).get('franja')) {
    const [dia,hora] = format.format(fecha).split(' ');
    const abierto = turnos(dia).find(([a,b]) => a<=hora && hora<b);
    let proximo;
    for(let i=0;i<8 && !proximo;i++) {
      const fecha = avanzar(dia,i);
      const turno = turnos(fecha).find(([inicio]) => i || inicio>hora);
      if(turno) proximo={dia:fecha,hora:turno[0]};
    }
    const vista = Object.hasOwn(Franjas.franjas,forzada) ? forzada : null;
    const fase = vista ?? franja(abierto ? hora : proximo.hora);
    const descuento = Franjas.franjas[fase].rebaja;
    const oferta = abierto && fase===franja(hora) && descuento?.activa && descuento.inicio<=hora && hora<descuento.fin ? descuento : null;
    return {dia,hora,abierto:!!abierto,franja:fase,vista,proximo,oferta,
      desayuno: !!abierto && semana(dia)>=1 && semana(dia)<=5 && fase==='desayuno' && hora<Franjas.franjas.desayuno.hasta,
      texto: abierto ? 'Abierto hoy hasta las '+legible(abierto[1]) : 'Cerrado ahora. '+contexto(proximo.dia,dia)+', desde las '+legible(proximo.hora)};
  }
  function horas(dia, corte) {
    return turnos(dia).flatMap(([a,b]) => {
      const horas=[];
      for(let n=minutos(a);n<minutos(b);n+=15) if(!corte || reloj(n)>corte) horas.push(reloj(n));
      return horas;
    });
  }
  return {estado,avanzar,horas,contexto,legible, whatsapp: texto=>'https://wa.me/34649894751?text='+encodeURIComponent(texto)};
})();
