/* =====================================================================
   Herramienta · las mesas del módulo 9 (la mesa de pH y la curva de
   calentamiento)
   ---------------------------------------------------------------------
   Un solo motor, con dos escenas:
   - vaso: uno a tres vasos teñidos según el pH (ámbar ácido, azul
     básico), la escala de 0 a 14 con un cursor por vaso y una tabla con
     el pH, el H⁺, el OH⁻, el pOH, si es ácido o básico y el volumen.
     En el reto de los indicadores, también su tabla de colores.
   - curva: la curva de temperatura contra tiempo, que se dibuja a medida
     que se calienta o se enfría, y al lado una caja con las partículas
     del estado de ese momento y la tabla de sustancias.
   Antes de cada acción se predice o se calcula: la mesa no cambia hasta
   que se responde, y lo que diría una respuesta se tapa con «?» (y, si
   es el tipo, el vaso no se tiñe ni se marca en la escala). Sin
   calculadora: los números son redondos.
   ===================================================================== */
(function () {
  'use strict';
  const MA = window.MA;
  const { $, $$, icono } = MA;
  const DURACION = 700, POR_TRAMO = 650;

  const copia = o => JSON.parse(JSON.stringify(o));
  const lerp = (a, b, k) => a + (b - a) * k;

  function crearMesa(raiz, opciones) {
    const C = MA.M9, RT = opciones.retos, CLAVE = opciones.clave, ID = 'lb-campo-' + opciones.sufijo;
    const reducido = MA.movimientoReducido();
    const st = { reto: null, origen: null, iPaso: 0, fase: 'paso', est: null, ocultos: new Set(), token: 0, raf: null, corriendo: false };

    raiz.classList.add('banco', 'mesa-mz', 'mesa-lb');
    raiz.innerHTML = `
      <div class="banco-cabeza">
        <div><span class="etiqueta">Herramienta</span><h3>${opciones.titulo}</h3></div>
        <div class="segmentado m4-grupo mz-retos lb-retos" role="group" aria-label="Retos: ${MA.esc(opciones.titulo.toLowerCase())}"></div>
      </div>
      <div class="bz-origen lb-origen" hidden></div>
      <div class="cv-reto lb-reto"></div>
      <div class="mz-mesa lb-mesa">
        <div class="mz-escena lb-escena"></div>
        <div class="mz-lado lb-lado">
          <div class="lb-tablero"></div>
          <div class="lb-tabla"></div>
          <p class="texto-3 mz-leyenda lb-leyenda"></p>
        </div>
      </div>
      <div class="mz-panel lb-panel"></div>
      <div class="banco-pie">
        <div class="mensaje mz-mensaje lb-mensaje" role="status" aria-live="polite"></div>
        <div class="fila-botones mz-botones lb-botones"></div>
      </div>
      <section class="cv-bitacora" aria-label="Pasos">
        <h4>Pasos</h4>
        <p class="texto-3">Lo mismo que se escribe en el papel, renglón por renglón.</p>
        <ol class="bz-pasos lb-pasos"></ol>
      </section>`;

    /* ---------- Mensajes y bitácora ---------- */
    const msg = $('.lb-mensaje', raiz);
    function ponerMensaje(tipo, titulo, texto) {
      if (!tipo) { msg.className = 'mensaje mz-mensaje lb-mensaje'; msg.innerHTML = ''; return; }
      const ico = { ok: 'checkCirculo', aviso: 'alerta', info: 'info', error: 'errorCirculo' }[tipo];
      msg.className = 'mensaje mz-mensaje lb-mensaje ' + tipo;
      msg.innerHTML = `${icono(ico)}<div><span class="m-titulo">${titulo}</span>${texto || ''}</div>`;
    }
    const pasos = [];
    function agregarPaso(etiqueta, html, nota) {
      pasos.push({ etiqueta, html, nota });
      $('.lb-pasos', raiz).innerHTML = pasos.map(p => `<li><span class="bz-paso-etq">${p.etiqueta}</span><span class="mt">${p.html || ''}</span>${p.nota ? `<span class="bz-paso-nota">${p.nota}</span>` : ''}</li>`).join('');
    }
    function borrarPasos() { pasos.length = 0; $('.lb-pasos', raiz).innerHTML = ''; }

    const tapado = clave => st.ocultos.has(clave);
    const entero = x => Math.abs(x - Math.round(x)) < 0.01;

    /* ---------- Escena de los vasos ---------- */
    function lugares(nv) {
      if (nv === 1) return [{ x: 160, ancho: 120 }];
      if (nv === 2) return [{ x: 80, ancho: 110 }, { x: 250, ancho: 110 }];
      return [{ x: 28, ancho: 100 }, { x: 170, ancho: 100 }, { x: 312, ancho: 100 }];
    }
    function dibujarVasos() {
      const est = st.est, lug = lugares(est.vasos.length);
      const cuerpo = est.vasos.map((v, i) => C.vaso({ ...v, x: lug[i].x, ancho: lug[i].ancho, alto: 160, base: 196, sinTinte: tapado(i + '.tipo') })).join('');
      const desc = est.vasos.map((v, i) => `${v.nombre}: pH ${tapado(i + '.ph') ? 'por averiguar' : MA.fmt(Math.round(v.ph * 10) / 10)}`).join('. ');
      const cursores = est.vasos.map((v, i) => (tapado(i + '.ph') || tapado(i + '.tipo') ? null : { ph: v.ph, nombre: v.nombre })).filter(Boolean);
      $('.lb-escena', raiz).innerHTML = `
        <svg class="m5-fig m7-fig m9-fig lb-svg" viewBox="0 0 440 226" role="img" aria-label="${MA.esc(desc)}">${cuerpo}</svg>
        <div class="lb-escala">${C.escala({ cursores, filasArriba: Math.min(2, est.vasos.length), etiqueta: 'La escala del pH, con una marca por cada vaso que ya se midió.' })}</div>`;
    }
    function tableroVasos() {
      const est = st.est;
      const fila = {
        ph: ['pH', v => MA.fmt(Math.round(v.ph * 10) / 10)],
        h: [C.H, v => (entero(v.ph) ? `${MA.f.mt(C.p10(Math.round(v.ph)))} mol/L` : '—')],
        oh: [C.OH, v => (entero(v.ph) ? `${MA.f.mt(C.p10(14 - Math.round(v.ph)))} mol/L` : '—')],
        poh: ['pOH', v => MA.fmt(Math.round((14 - v.ph) * 10) / 10)],
        tipo: ['Es', v => C.tipo(v.ph)],
        vol: ['Volumen', v => `${MA.fmt(Math.round(v.vol))} mL`]
      };
      const celda = (i, k, v) => (tapado(`${i}.${k}`) ? '<td class="mz-tapada">?</td>' : `<td>${fila[k][1](v)}</td>`);
      $('.lb-tablero', raiz).innerHTML = `
        <div class="tabla-envoltura"><table class="tabla mz-tabla lb-datos">
          <thead><tr><th scope="col"><span class="sr-solo">Dato</span></th>${est.vasos.map(v => `<th scope="col">${v.nombre}</th>`).join('')}</tr></thead>
          <tbody>${(est.filas || ['ph', 'tipo']).map(k => `<tr><th scope="row">${fila[k][0]}</th>${est.vasos.map((v, i) => celda(i, k, v)).join('')}</tr>`).join('')}</tbody>
        </table></div>`;
      const t = est.indicadores ? C.INDICADORES : null;
      $('.lb-tabla', raiz).innerHTML = t ? tablaHtml(t) : '';
      $('.lb-leyenda', raiz).innerHTML = '<span class="lb-ley-a">Ámbar: ácido.</span> <span class="lb-ley-b">Azul: básico.</span> Cuanto más intenso, más lejos de 7.';
    }
    const tablaHtml = t => `
      <div class="mz-tabla-sol lb-tabla-info">
        <p class="texto-2">${t.titulo}</p>
        <div class="tabla-envoltura"><table class="tabla">
          <thead><tr>${t.columnas.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>
          <tbody>${t.filas.map(([a, ...r]) => `<tr><th scope="row">${a}</th>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>
        ${t.nota ? `<p class="texto-3">${t.nota}</p>` : ''}
      </div>`;

    /* ---------- Escena de la curva ---------- */
    function dibujarCurva() {
      const est = st.est;
      const marcas = { tf: tapado('tf') ? 'tapada' : true, te: tapado('te') ? 'tapada' : true };
      $('.lb-escena', raiz).innerHTML = C.curvaCalor({ curvas: est.curvas, y: est.y, marcas, punto: true, ancho: 440, alto: 310, etiqueta: 'La temperatura contra el tiempo, hasta donde va.' });
    }
    function tableroCurva() {
      const est = st.est, c0 = est.curvas[0];
      const r = C.recorrido(c0.c, c0.hasta == null ? 9 : c0.hasta);
      const dato = (nombre, valor, unidad) => `<div class="rp-instrumento"><small>${nombre}</small><div><b>${valor}</b><span>${unidad}</span></div></div>`;
      const temp = tapado('temp') ? '?' : MA.fmt(Math.round(r.ult[1]));
      $('.lb-tablero', raiz).innerHTML = est.sinCaja ? '' : `
        <div class="lb-caja">
          <svg class="m5-fig m9-fig" viewBox="0 0 170 150" role="img" aria-label="Las partículas: ${C.NOMBRE_ESTADO[r.estado].toLowerCase()}.">${C.caja(r.estado, 15, 6, 140, 120)}</svg>
          <div class="mz-instrumentos lb-instrumentos">${dato('Temperatura', temp, '°C')}${dato('Ahora', C.NOMBRE_ESTADO[r.estado], '')}</div>
        </div>`;
      $('.lb-tabla', raiz).innerHTML = est.tabla ? tablaHtml(est.tabla) : '';
      $('.lb-leyenda', raiz).innerHTML = est.sinCaja ? 'Cada línea es la misma agua, calentada con distinta presión encima.' : 'La caja muestra las partículas en el punto donde va la curva.';
    }

    function pintar() {
      if (st.est.escena === 'curva') { dibujarCurva(); tableroCurva(); }
      else { dibujarVasos(); tableroVasos(); }
    }

    /* ---------- Cambios en la mesa, con una transición corta ---------- */
    const largo = cv => C.tramos(cv.c).nombres.length;
    function mezclarEstados(a, b, k) {
      const r = copia(b);
      if (b.vasos) {
        r.vasos = b.vasos.map((v, i) => {
          const o = (a.vasos && a.vasos[i]) || v;
          const m = { ...v, ph: lerp(o.ph, v.ph, k) };
          if (v.nivel != null) m.nivel = lerp(o.nivel != null ? o.nivel : v.nivel, v.nivel, k);
          if (v.vol != null) m.vol = lerp(o.vol != null ? o.vol : v.vol, v.vol, k);
          return m;
        });
      }
      if (b.curvas) {
        r.curvas = b.curvas.map((cv, i) => {
          const o = a.curvas && a.curvas[i];
          const de = o ? (o.hasta == null ? largo(o) : o.hasta) : 0;
          const a2 = cv.hasta == null ? largo(cv) : cv.hasta;
          return { ...cv, hasta: lerp(de, a2, k) };
        });
      }
      return r;
    }

    function aplicar(cambia, luego) {
      if (!cambia) { luego(); return; }
      const de = copia(st.est);
      const a = copia(de);
      if (cambia.vasos) a.vasos = cambia.vasos;
      if (cambia.curvas) a.curvas = cambia.curvas;
      if (cambia.hasta != null) a.curvas[0].hasta = cambia.hasta;
      (cambia.ocultar || []).forEach(c => st.ocultos.add(c));
      const token = ++st.token;
      st.corriendo = true;
      $$('.lb-panel button, .lb-panel input', raiz).forEach(b => { b.disabled = true; });
      const fin = () => { st.est = a; st.corriendo = false; pintar(); luego(); };
      if (reducido) { fin(); return; }
      // La curva se dibuja tramo por tramo, con un ritmo fijo
      let dur = DURACION;
      if (a.curvas) {
        const tramosNuevos = Math.max(...a.curvas.map((cv, i) => {
          const o = de.curvas && de.curvas[i];
          return (cv.hasta == null ? largo(cv) : cv.hasta) - (o ? (o.hasta == null ? largo(o) : o.hasta) : 0);
        }));
        dur = Math.max(DURACION, tramosNuevos * POR_TRAMO);
      }
      const t0 = performance.now();
      const paso = ahora => {
        if (token !== st.token) return;
        const k = Math.min(1, (ahora - t0) / dur);
        st.est = mezclarEstados(de, a, k);
        pintar();
        if (k < 1) st.raf = requestAnimationFrame(paso); else fin();
      };
      st.raf = requestAnimationFrame(paso);
    }

    function revelar(r) { [].concat(r || []).forEach(c => st.ocultos.delete(c)); }

    /* ---------- Los retos ---------- */
    function pintarRetos() {
      $('.lb-retos', raiz).innerHTML = RT.map((r, i) => {
        const hecho = MA.progreso.hecho(CLAVE + '.' + r.id);
        return `<button type="button" class="segmento" data-reto="${r.id}" aria-pressed="${!st.origen && st.reto === r}" aria-label="Reto ${i + 1}: ${MA.esc(r.titulo)}${hecho ? ', hecho' : ''}" title="${MA.esc(r.titulo)}">${i + 1}${hecho ? `<span class="ok">${icono('check')}</span>` : ''}</button>`;
      }).join('');
    }

    function cargar(reto, origen) {
      if (st.raf) cancelAnimationFrame(st.raf);
      st.token++;
      Object.assign(st, { reto, origen: origen || null, iPaso: 0, fase: 'paso', corriendo: false, est: copia(reto.estado), ocultos: new Set(reto.ocultos || []) });
      if (!st.est.escena) st.est.escena = st.est.curvas ? 'curva' : 'vaso';
      if (!origen) MA.almacen.guardar(CLAVE + '.reto', reto.id);
      const i = RT.indexOf(reto);
      $('.lb-reto', raiz).innerHTML = `
        <div class="m4-pildoras"><span class="pildora">Reto ${i + 1} de ${RT.length}</span></div>
        <h4>${reto.titulo}</h4>
        <p>${reto.contexto}</p>`;
      const ori = $('.lb-origen', raiz);
      ori.hidden = !origen;
      ori.innerHTML = origen ? `<span>${icono('hoja')}${origen.etiqueta}</span><button type="button" class="btn btn-secundario btn-chico" data-accion="volver">${icono('flechaI')}${origen.textoVolver}</button>` : '';
      borrarPasos();
      if (reto.inicio) agregarPaso(reto.inicio.etq, reto.inicio.html, reto.inicio.nota);
      ponerMensaje(null);
      pintarRetos();
      prepararPaso();
    }

    const pasoActual = () => st.reto.pasos[st.iPaso];

    function prepararPaso() {
      pintar();
      pintarPanel();
      pintarBotones();
    }

    function pintarPanel() {
      const panel = $('.lb-panel', raiz);
      if (st.fase !== 'paso') { panel.innerHTML = ''; return; }
      const p = pasoActual();
      if (p.tipo === 'predice') {
        panel.innerHTML = `
          <div class="mf-pregunta mz-pregunta">
            <p class="cv-preg-titulo">${icono('pista')}<span>${p.pregunta}</span></p>
            <div class="fila-botones">${p.opciones.map((o, k) => `<button type="button" class="btn btn-secundario btn-chico" data-predice="${k}">${o.txt}</button>`).join('')}</div>
            <p class="texto-3">Primero la predicción; después se ve.</p>
          </div>`;
      } else if (p.tipo === 'numero') {
        panel.innerHTML = `
          <div class="mo-calculo mz-calculo">
            <label for="${ID}">${p.pregunta}</label>
            <span class="campo-grupo"><input id="${ID}" class="campo" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="Número">${p.unidad ? `<span class="campo-unidad">${p.unidad}</span>` : ''}</span>
            <button type="button" class="btn btn-chico" data-accion="numero">Comprobar</button>
          </div>`;
      } else if (p.tipo === 'accion') {
        panel.innerHTML = `
          <div class="mf-pregunta mz-pregunta">
            <p class="cv-preg-titulo">${icono('mano')}<span>${p.pide}</span></p>
            <div class="fila-botones"><button type="button" class="btn" data-accion="hacer">${icono('flechaD')}${p.boton}</button></div>
          </div>`;
      }
    }

    function pintarBotones() {
      const cont = $('.lb-botones', raiz);
      if (st.fase !== 'listo') {
        cont.innerHTML = `<button type="button" class="btn btn-fantasma btn-chico" data-accion="reiniciar">${icono('reiniciar')}Reiniciar</button>`;
        return;
      }
      const i = RT.indexOf(st.reto), sig = RT[i + 1], l = st.reto.luego;
      let seguir = '';
      if (st.origen) seguir = `<button type="button" class="btn" data-accion="volver">${icono('flechaI')}${st.origen.textoFinal || st.origen.textoVolver}</button>`;
      else {
        if (l) seguir += `<button type="button" class="btn" data-accion="luego">${l.texto}${icono('flechaD')}</button>`;
        if (sig) seguir += `<button type="button" class="${l ? 'btn btn-secundario' : 'btn'}" data-sig="${sig.id}">Siguiente reto${icono('flechaD')}</button>`;
        else if (opciones.final) seguir += `<button type="button" class="btn" data-accion="final">${opciones.final.texto}${icono('flechaD')}</button>`;
      }
      cont.innerHTML = `${seguir}<button type="button" class="btn btn-secundario" data-accion="reiniciar">${icono('reiniciar')}Repetir</button>`;
    }

    function avanzar() {
      if (st.iPaso < st.reto.pasos.length - 1) { st.iPaso++; prepararPaso(); return; }
      st.fase = 'listo';
      pintar();
      pintarPanel();
      pintarBotones();
      if (MA.progreso.marcar(CLAVE + '.' + st.reto.id)) MA.aviso('Reto completado.');
      pintarRetos();
    }

    function predecir(k) {
      const p = pasoActual(), o = p.opciones[k];
      $$('.lb-panel [data-predice]', raiz).forEach(b => { b.disabled = true; b.classList.toggle('mz-elegida', b.dataset.predice === String(k)); });
      const buena = p.opciones.find(x => x.ok);
      if (p.cambia) ponerMensaje('info', 'Anotado.', `«${o.txt}». Ahora se ve.`);
      aplicar(p.cambia, () => {
        ponerMensaje(o.ok ? 'ok' : 'aviso', o.ok ? '¡Correcto!' : `La respuesta es «${buena.txt}».`, p.explica);
        revelar(p.revela);
        pintar();
        if (p.renglon) agregarPaso(p.etq, p.renglon, p.nota);
        avanzar();
      });
    }

    function hacer() {
      const p = pasoActual();
      ponerMensaje(null);
      aplicar(p.cambia, () => {
        ponerMensaje('ok', 'Listo.', p.final);
        revelar(p.revela);
        pintar();
        if (p.renglon) agregarPaso(p.etq, p.renglon, p.nota);
        avanzar();
      });
    }

    function revisarNumero() {
      const p = pasoActual(), campo = $('#' + ID, raiz);
      const cands = MA.leerNumeros(campo.value);
      if (!cands.length) { ponerMensaje('aviso', 'Solo el número.', 'Sin la unidad. Ejemplos válidos: 20 · 2,5 · 0,001'); campo.focus(); return; }
      if (cands.some(x => MA.casiIgual(x, p.respuesta, 0.01))) {
        revelar(p.revela);
        ponerMensaje('ok', '¡Correcto!', p.nota || '');
        agregarPaso(p.etq, p.renglon, p.nota);
        aplicar(p.cambia, () => { pintar(); avanzar(); });
        return;
      }
      const err = (p.errores || []).find(e => cands.some(x => MA.casiIgual(x, e.valor, 0.01)));
      ponerMensaje('error', 'Todavía no.', err ? err.msg : 'Hay que revisar el renglón otra vez, con lo que dice el enunciado.');
      campo.select();
    }

    /* ---------- Eventos ---------- */
    raiz.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b || !raiz.contains(b) || b.disabled) return;
      if (b.dataset.reto) { cargar(RT.find(r => r.id === b.dataset.reto)); return; }
      if (b.dataset.sig) { cargar(RT.find(r => r.id === b.dataset.sig)); raiz.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'start' }); return; }
      if (st.corriendo) return;
      if (b.dataset.predice != null) { predecir(Number(b.dataset.predice)); return; }
      const a = b.dataset.accion;
      if (a === 'hacer') hacer();
      else if (a === 'numero') revisarNumero();
      else if (a === 'reiniciar') cargar(st.reto, st.origen);
      else if (a === 'volver' && st.origen) st.origen.volver();
      else if (a === 'final' && opciones.final) opciones.final.ir();
      else if (a === 'luego' && st.reto.luego) location.hash = st.reto.luego.ir;
    });
    raiz.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.id === ID && !st.corriendo) { e.preventDefault(); revisarNumero(); }
    });
    MA.bus.on('progreso', () => pintarRetos());

    const guardado = MA.almacen.leer(CLAVE + '.reto', null);
    cargar(RT.find(r => r.id === guardado) || RT.find(r => !MA.progreso.hecho(CLAVE + '.' + r.id)) || RT[0]);

    return {
      cargarReto(id) { const r = RT.find(x => x.id === id); if (r) cargar(r); },
      cargarProblema(id, origen) { const r = RT.find(x => x.id === id); if (r) cargar(r, origen); }
    };
  }

  MA.Laboratorio = { crear: crearMesa };
})();
