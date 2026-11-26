/* =====================================================================
   Herramienta · la mesa de mezclas
   ---------------------------------------------------------------------
   Un vaso (o dos) con su solución: el nivel sube con lo que hay
   disuelto, el ámbar se intensifica con la concentración y lo que no se
   disuelve queda en el fondo. Abajo, una tabla con lo que hay en cada
   recipiente; en los retos de solubilidad, el termómetro y la tabla de
   cuánto azúcar cabe. Los retos del mol cambian el vaso por una
   balanza, que muestra los paquetes de un mol cuando se responde.
   Antes de cada acción se predice o se calcula: la mesa no cambia hasta
   que se responde, y lo que diría una respuesta se tapa con «?».
   Sin calculadora: los números son redondos.
   ===================================================================== */
(function () {
  'use strict';
  const MA = window.MA;
  const { $, $$, icono } = MA;
  const W = 420, H = 280, BASE = 222, ALTO = 168;
  const DURACION = 700;

  const copia = o => JSON.parse(JSON.stringify(o));
  const lerp = (a, b, k) => a + (b - a) * k;

  function crearMesa(raiz, opciones = {}) {
    const C = MA.M7, RT = C.RETOS_MEZCLAS;
    const reducido = MA.movimientoReducido();
    const st = { reto: null, origen: null, iPaso: 0, fase: 'paso', est: null, ocultos: new Set(), token: 0, raf: null, corriendo: false };

    raiz.classList.add('banco', 'mesa-mz');
    raiz.innerHTML = `
      <div class="banco-cabeza">
        <div><span class="etiqueta">Herramienta</span><h3>La mesa de mezclas</h3></div>
        <div class="segmentado m4-grupo mz-retos" role="group" aria-label="Retos de la mesa de mezclas"></div>
      </div>
      <div class="bz-origen mz-origen" hidden></div>
      <div class="cv-reto mz-reto"></div>
      <div class="mz-mesa">
        <div class="mz-escena"></div>
        <div class="mz-lado">
          <div class="mz-tablero"></div>
          <div class="mz-solubilidad"></div>
          <p class="texto-3 mz-leyenda"></p>
        </div>
      </div>
      <div class="mz-panel"></div>
      <div class="banco-pie">
        <div class="mensaje mz-mensaje" role="status" aria-live="polite"></div>
        <div class="fila-botones mz-botones"></div>
      </div>
      <section class="cv-bitacora" aria-label="Pasos">
        <h4>Pasos</h4>
        <p class="texto-3">Lo mismo que se escribe en el papel, renglón por renglón.</p>
        <ol class="bz-pasos mz-pasos"></ol>
      </section>`;

    /* ---------- Mensajes y bitácora ---------- */
    const msg = $('.mz-mensaje', raiz);
    function ponerMensaje(tipo, titulo, texto) {
      if (!tipo) { msg.className = 'mensaje mz-mensaje'; msg.innerHTML = ''; return; }
      const ico = { ok: 'checkCirculo', aviso: 'alerta', info: 'info', error: 'errorCirculo' }[tipo];
      msg.className = 'mensaje mz-mensaje ' + tipo;
      msg.innerHTML = `${icono(ico)}<div><span class="m-titulo">${titulo}</span>${texto || ''}</div>`;
    }
    const pasos = [];
    function agregarPaso(etiqueta, html, nota) {
      pasos.push({ etiqueta, html, nota });
      $('.mz-pasos', raiz).innerHTML = pasos.map(p => `<li><span class="bz-paso-etq">${p.etiqueta}</span><span class="mt">${p.html || ''}</span>${p.nota ? `<span class="bz-paso-nota">${p.nota}</span>` : ''}</li>`).join('');
    }
    function borrarPasos() { pasos.length = 0; $('.mz-pasos', raiz).innerHTML = ''; }

    /* ---------- El dibujo ---------- */
    const tapado = clave => st.ocultos.has(clave);
    const redondo = x => Math.round(x * 10) / 10;

    // Dónde va cada vaso: uno solo se corre a la izquierda si al lado hay azúcar o termómetro
    function lugares(est) {
      const vs = est.vasos;
      if (vs.length > 1) return [{ x: 46, ancho: 132 }, { x: 236, ancho: vs[1].cap <= 100 ? 92 : 132 }];
      const extra = est.aparte || est.temp != null;
      return [{ x: extra ? 70 : 148, ancho: 132 }];
    }

    function termometro(t) {
      const x = 384, arriba = 66, abajo = 204, tMax = 100;
      const yNivel = abajo - Math.max(0, Math.min(1, t / tMax)) * (abajo - arriba);
      let rayas = '';
      for (let k = 0; k <= tMax; k += 20) { const y = abajo - k / tMax * (abajo - arriba); rayas += `M${x + 9} ${y.toFixed(1)}h6`; }
      return `
        <g class="mz-termo">
          <rect class="m7-termo" x="${x - 7}" y="${arriba - 8}" width="14" height="${abajo - arriba + 12}" rx="7"/>
          <circle class="m7-termo" cx="${x}" cy="${abajo + 12}" r="12"/>
          <path class="m7-termo-nivel" d="M${x - 3} ${yNivel.toFixed(1)}h6V${abajo + 6}h-6z"/>
          <circle class="m7-termo-nivel" cx="${x}" cy="${abajo + 12}" r="8"/>
          <path class="m7-marca" d="${rayas}"/>
          <text class="m7-rotulo" x="${x}" y="${abajo + 46}" text-anchor="middle">${MA.fmt(Math.round(t))} °C</text>
        </g>`;
    }

    function aparte(a) {
      if (!a || a.gramos < 0.5) return '';
      const cx = 292, plato = BASE - 2, hm = Math.max(4, Math.min(34, 8 + a.gramos / 9));
      return `
        <g class="mz-aparte">
          ${C.monton(cx - 44, cx + 44, plato - 4, hm)}
          <path class="m7-plato" d="M${cx - 56} ${plato - 4}h112l-10 8h-92z"/>
          ${a.nombre ? `<text class="m7-rotulo" x="${cx}" y="${BASE + 22}" text-anchor="middle">${a.nombre}</text>` : ''}
        </g>`;
    }

    function balanzaSvg(b) {
      const cx = 210, plato = 168;
      const lectura = tapado('gramos') ? '?' : MA.fmt(redondo(b.gramos));
      let carga = '';
      if (b.paquetes > 0) {
        const w = 60, gap = 8, tot = b.paquetes * w + (b.paquetes - 1) * gap, x0 = cx - tot / 2;
        for (let i = 0; i < b.paquetes; i++) {
          const x = x0 + i * (w + gap);
          carga += `<g class="m7-paquete"><rect x="${x.toFixed(1)}" y="${plato - 48}" width="${w}" height="44" rx="6"/><text x="${(x + w / 2).toFixed(1)}" y="${plato - 21}" text-anchor="middle">${MA.fmt(b.masaMolar)} g</text><text class="m7-paquete-mol" x="${(x + w / 2).toFixed(1)}" y="${plato - 58}" text-anchor="middle">1 mol</text></g>`;
        }
      } else if (b.gramos > 0) {
        const hm = Math.min(46, 14 + b.gramos / 6);
        carga = `<path class="m7-monton" d="M${cx - 86} ${plato - 4}Q${cx} ${(plato - 4 - 2 * hm).toFixed(1)} ${cx + 86} ${plato - 4}z"/>`;
      }
      const etq = b.paquetes > 0 ? `${b.paquetes} paquetes de ${MA.fmt(b.masaMolar)} g` : b.gramos > 0 ? 'un montón sin contar' : 'vacía';
      return `
        <svg class="m5-fig m7-fig mz-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Una balanza: ${etq}. La pantalla marca ${lectura} g.">
          ${carga}
          <path class="m7-balanza" d="M${cx - 110} ${plato - 4}h220v8h-220z"/>
          <path class="m7-balanza" d="M${cx - 14} ${plato + 4}h28v20h-28z"/>
          <rect class="m7-balanza" x="${cx - 130}" y="${plato + 24}" width="260" height="70" rx="10"/>
          <rect class="m7-pantalla" x="${cx - 70}" y="${plato + 38}" width="140" height="42" rx="6"/>
          <text class="m7-lectura" x="${cx + 58}" y="${plato + 67}" text-anchor="end">${lectura} g</text>
        </svg>`;
    }

    function dibujar() {
      const est = st.est, cont = $('.mz-escena', raiz);
      if (est.escena === 'balanza') { cont.innerHTML = balanzaSvg(est.balanza); return; }
      const lug = lugares(est);
      const cuerpo = est.vasos.map((v, i) => C.vaso({ ...v, x: lug[i].x, ancho: lug[i].ancho, alto: lug[i].ancho < 120 ? 120 : ALTO, base: BASE })).join('');
      const desc = est.vasos.map(v => `${v.nombre}: ${MA.fmt(redondo(v.soluto))} de ${est.soluto.toLowerCase()} disuelto${v.fondo > 0.5 ? ` y ${MA.fmt(redondo(v.fondo))} en el fondo` : ''}`).join('. ');
      cont.innerHTML = `
        <svg class="m5-fig m7-fig mz-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${MA.esc(desc)}">
          ${cuerpo}${aparte(est.aparte)}${est.temp != null ? termometro(est.temp) : ''}
        </svg>`;
    }

    function pintarTablero() {
      const est = st.est, tab = $('.mz-tablero', raiz), sol = $('.mz-solubilidad', raiz), ley = $('.mz-leyenda', raiz);
      const dato = (nombre, valor, unidad) => `<div class="rp-instrumento"><small>${nombre}</small><div><b>${valor}</b><span>${unidad}</span></div></div>`;
      if (est.escena === 'balanza') {
        const b = est.balanza, v = (k, x) => (tapado(k) ? '?' : MA.fmt(redondo(x)));
        tab.innerHTML = `<div class="mz-instrumentos">${dato('Masa', v('gramos', b.gramos), 'g')}${dato('Masa molar', MA.fmt(b.masaMolar), 'g/mol')}${dato('Moles', v('moles', b.moles), 'mol')}</div>`;
        sol.innerHTML = '';
        ley.innerHTML = '<span class="mz-ley-mol">Violeta: un mol, un paquete de partículas.</span> La masa molar dice cuánto pesa cada paquete.';
        return;
      }
      // Una columna por recipiente y una fila por dato: así cabe al lado del dibujo
      const u = est.unidad || 'g';
      const conFondo = est.vasos.some(v => v.fondo != null);
      const celda = (i, k, x, uni) => (tapado(`${i}.${k}`) ? '<td class="mz-tapada">?</td>' : `<td>${MA.fmt(redondo(x))} ${uni}</td>`);
      const datos = [
        ['soluto', est.soluto + (conFondo ? ' disuelto' : ''), v => v.soluto, u],
        ['solvente', 'Agua', v => v.solvente, u],
        ['solucion', 'Solución', v => v.soluto + v.solvente, u],
        ['conc', 'Concentración', v => C.conc(v.soluto, v.soluto + v.solvente), '%']
      ];
      if (conFondo) datos.push(['fondo', 'En el fondo', v => v.fondo || 0, 'g']);
      tab.innerHTML = `
        ${est.temp != null ? `<div class="mz-instrumentos">${dato('Temperatura', MA.fmt(Math.round(est.temp)), '°C')}</div>` : ''}
        <div class="tabla-envoltura"><table class="tabla mz-tabla">
          <thead><tr><th scope="col"><span class="sr-solo">Dato</span></th>${est.vasos.map(v => `<th scope="col">${v.nombre}</th>`).join('')}</tr></thead>
          <tbody>${datos.map(([k, nombre, f, uni]) => `<tr><th scope="row">${nombre}</th>${est.vasos.map((v, i) => celda(i, k, f(v), uni)).join('')}</tr>`).join('')}</tbody>
        </table></div>`;
      const t = est.tabla;
      sol.innerHTML = t ? `
        <div class="mz-tabla-sol">
          <p class="texto-2">${t.titulo}</p>
          <div class="tabla-envoltura"><table class="tabla">
            <thead><tr><th scope="col">Temperatura</th><th scope="col">Cabe como máximo</th></tr></thead>
            <tbody>${t.filas.map(([temp, g]) => `<tr><td>${temp} °C</td><td>${g} g</td></tr>`).join('')}</tbody>
          </table></div>
        </div>` : '';
      ley.innerHTML = `<span class="mz-ley-soluto">Ámbar: ${est.soluto.toLowerCase()} disuelto.</span> Cuanto más intenso, más concentrada.${conFondo || est.aparte ? ' Los granos son lo que no está disuelto.' : ''}`;
    }

    function pintar() { dibujar(); pintarTablero(); }

    /* ---------- Cambios en la mesa, con una transición corta ---------- */
    function mezclarEstados(a, b, k) {
      const r = copia(b);
      if (b.vasos) {
        r.vasos = b.vasos.map((v, i) => {
          const o = (a.vasos && a.vasos[i]) || { soluto: 0, solvente: 0, fondo: 0 };
          return { ...v, soluto: lerp(o.soluto || 0, v.soluto || 0, k), solvente: lerp(o.solvente || 0, v.solvente || 0, k), fondo: lerp(o.fondo || 0, v.fondo || 0, k) };
        });
      }
      if (b.temp != null && a.temp != null) r.temp = lerp(a.temp, b.temp, k);
      if (a.aparte && !b.aparte) r.aparte = k < 1 ? { ...a.aparte, gramos: lerp(a.aparte.gramos, 0, k) } : null;
      if (b.balanza && a.balanza) r.balanza = { ...b.balanza, gramos: lerp(a.balanza.gramos, b.balanza.gramos, k), paquetes: k < 1 ? a.balanza.paquetes : b.balanza.paquetes };
      return r;
    }

    function aplicar(cambia, luego) {
      if (!cambia) { luego(); return; }
      const de = copia(st.est);
      const a = { ...de };
      ['vasos', 'aparte', 'temp', 'balanza'].forEach(k => { if (k in cambia) a[k] = cambia[k]; });
      (cambia.ocultar || []).forEach(c => st.ocultos.add(c));
      const token = ++st.token;
      st.corriendo = true;
      $$('.mz-panel button, .mz-panel input', raiz).forEach(b => { b.disabled = true; });
      const fin = () => { st.est = a; st.corriendo = false; pintar(); luego(); };
      if (reducido) { fin(); return; }
      const t0 = performance.now();
      const paso = ahora => {
        if (token !== st.token) return;
        const k = Math.min(1, (ahora - t0) / DURACION);
        st.est = mezclarEstados(de, a, k);
        pintar();
        if (k < 1) st.raf = requestAnimationFrame(paso); else fin();
      };
      st.raf = requestAnimationFrame(paso);
    }

    function revelar(r) { [].concat(r || []).forEach(c => st.ocultos.delete(c)); }

    /* ---------- Los retos ---------- */
    function pintarRetos() {
      $('.mz-retos', raiz).innerHTML = RT.map((r, i) => {
        const hecho = MA.progreso.hecho('m7.mezclas.' + r.id);
        return `<button type="button" class="segmento" data-reto="${r.id}" aria-pressed="${!st.origen && st.reto === r}" aria-label="Reto ${i + 1}: ${MA.esc(r.titulo)}${hecho ? ', hecho' : ''}" title="${MA.esc(r.titulo)}">${i + 1}${hecho ? `<span class="ok">${icono('check')}</span>` : ''}</button>`;
      }).join('');
    }

    function cargar(reto, origen) {
      if (st.raf) cancelAnimationFrame(st.raf);
      st.token++;
      Object.assign(st, { reto, origen: origen || null, iPaso: 0, fase: 'paso', corriendo: false, est: copia(reto.estado), ocultos: new Set(reto.ocultos || []) });
      if (!st.est.escena) st.est.escena = 'vasos';
      if (!origen) MA.almacen.guardar('m7.mezclas.reto', reto.id);
      const i = RT.indexOf(reto);
      $('.mz-reto', raiz).innerHTML = `
        <div class="m4-pildoras"><span class="pildora">Reto ${i + 1} de ${RT.length}</span></div>
        <h4>${reto.titulo}</h4>
        <p>${reto.contexto}</p>`;
      const ori = $('.mz-origen', raiz);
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
      const panel = $('.mz-panel', raiz);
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
            <label for="mz-campo">${p.pregunta}</label>
            <span class="campo-grupo"><input id="mz-campo" class="campo" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="Número">${p.unidad ? `<span class="campo-unidad">${p.unidad}</span>` : ''}</span>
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
      const cont = $('.mz-botones', raiz);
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
      if (MA.progreso.marcar('m7.mezclas.' + st.reto.id)) MA.aviso('Reto completado.');
      pintarRetos();
    }

    function predecir(k) {
      const p = pasoActual(), o = p.opciones[k];
      $$('.mz-panel [data-predice]', raiz).forEach(b => { b.disabled = true; b.classList.toggle('mz-elegida', b.dataset.predice === String(k)); });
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
      const p = pasoActual(), campo = $('#mz-campo', raiz);
      const cands = MA.leerNumeros(campo.value);
      if (!cands.length) { ponerMensaje('aviso', 'Solo el número.', 'Sin la unidad. Ejemplos válidos: 20 · 2,5 · 1/2'); campo.focus(); return; }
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
      if (e.key === 'Enter' && e.target.id === 'mz-campo' && !st.corriendo) { e.preventDefault(); revisarNumero(); }
    });
    MA.bus.on('progreso', () => pintarRetos());

    const guardado = MA.almacen.leer('m7.mezclas.reto', null);
    cargar(RT.find(r => r.id === guardado) || RT.find(r => !MA.progreso.hecho('m7.mezclas.' + r.id)) || RT[0]);

    return {
      cargarReto(id) { const r = RT.find(x => x.id === id); if (r) cargar(r); },
      cargarProblema(id, origen) { const r = RT.find(x => x.id === id); if (r) cargar(r, origen); }
    };
  }

  MA.Mezclas = { crear: crearMesa };
})();
