/* =====================================================================
   Herramienta · la mesa de reacciones
   ---------------------------------------------------------------------
   Tres escenas:
   - recipiente: moléculas en una caja, para pasar del dibujo a la
     fórmula y contar átomos (o tapado, para contar con la fórmula);
   - ecuacion: la ecuación dibujada, con una columna de moléculas por
     sustancia, y al lado el conteo de átomos de cada lado. Al
     balancear, los números de adelante se cambian con − y +, el dibujo
     cambia enseguida y el conteo se ve solo al pulsar «Contar»: así se
     cuenta a propósito, no se prueba a ciegas;
   - reaccion: las recetas armadas, antes y después de reaccionar, con
     moléculas o con paquetes de un mol, y al lado una tabla con una
     columna por sustancia.
   Antes de cada acción se predice o se calcula: la mesa no cambia hasta
   que se responde, y lo que diría una respuesta se tapa con «?».
   Sin calculadora: los números son redondos.
   ===================================================================== */
(function () {
  'use strict';
  const MA = window.MA;
  const { $, $$, icono } = MA;
  const MAX_COEF = 6, DURACION = 600;
  const copia = o => JSON.parse(JSON.stringify(o));
  const redondo = x => Math.round(x * 1000) / 1000;

  function crearMesa(raiz, opciones = {}) {
    const C = MA.M8, RT = C.RETOS_REACCIONES;
    const reducido = MA.movimientoReducido();
    const st = { reto: null, origen: null, iPaso: 0, fase: 'paso', est: null, ocultos: new Set(), contado: false, intentos: 0, corriendo: false, entra: false, timer: null };

    raiz.classList.add('banco', 'mesa-rx');
    raiz.innerHTML = `
      <div class="banco-cabeza">
        <div><span class="etiqueta">Herramienta</span><h3>La mesa de reacciones</h3></div>
        <div class="segmentado m4-grupo rx-retos" role="group" aria-label="Retos de la mesa de reacciones"></div>
      </div>
      <div class="bz-origen rx-origen" hidden></div>
      <div class="cv-reto rx-reto"></div>
      <div class="rx-mesa">
        <div class="rx-escena"></div>
        <div class="rx-lado">
          <div class="rx-ecuacion"></div>
          <div class="rx-tablero" aria-live="polite"></div>
          <p class="texto-3 rx-leyenda"></p>
        </div>
      </div>
      <div class="rx-panel"></div>
      <div class="banco-pie">
        <div class="mensaje rx-mensaje" role="status" aria-live="polite"></div>
        <div class="fila-botones rx-botones"></div>
      </div>
      <section class="cv-bitacora" aria-label="Pasos">
        <h4>Pasos</h4>
        <p class="texto-3">Lo mismo que se escribe en el papel, renglón por renglón.</p>
        <ol class="bz-pasos rx-pasos"></ol>
      </section>`;

    /* ---------- Mensajes y bitácora ---------- */
    const msg = $('.rx-mensaje', raiz);
    function ponerMensaje(tipo, titulo, texto) {
      if (!tipo) { msg.className = 'mensaje rx-mensaje'; msg.innerHTML = ''; return; }
      const ico = { ok: 'checkCirculo', aviso: 'alerta', info: 'info', error: 'errorCirculo' }[tipo];
      msg.className = 'mensaje rx-mensaje ' + tipo;
      msg.innerHTML = `${icono(ico)}<div><span class="m-titulo">${titulo}</span>${texto || ''}</div>`;
    }
    const pasos = [];
    function agregarPaso(etiqueta, html, nota) {
      pasos.push({ etiqueta, html, nota });
      $('.rx-pasos', raiz).innerHTML = pasos.map(p => `<li><span class="bz-paso-etq">${p.etiqueta}</span><span class="mt">${p.html || ''}</span>${p.nota ? `<span class="bz-paso-nota">${p.nota}</span>` : ''}</li>`).join('');
    }
    function borrarPasos() { pasos.length = 0; $('.rx-pasos', raiz).innerHTML = ''; }

    /* ---------- Lo que se ve ---------- */
    const tapado = k => st.ocultos.has(k);
    const pasoActual = () => st.reto.pasos[st.iPaso];
    const balanceando = () => st.fase === 'paso' && pasoActual().tipo === 'balancea';
    const conteoVisible = k => (balanceando() ? st.contado : !tapado(k));
    const recetasHechas = est => (est.n != null ? est.n : C.cuentaRecetas(est));
    const tapa = '<span class="rx-tapada">?</span>';

    function descripcionReaccion(est, N) {
      const u = est.unidad === 'moles' ? 'mol' : 'moléculas';
      const hay = est.ec.izq.map(([f]) => (est.hay[f] == null ? `${C.fPlano(f)} todavía en gramos` : `${est.hay[f]} ${u} de ${C.fPlano(f)}`)).join(' y ');
      if (est.fase === 'monton') return `Sin reaccionar: ${hay}.`;
      if (est.fase === 'recetas') return `${N} recetas armadas con ${hay}; lo que no alcanza para otra queda aparte.`;
      return `Después de reaccionar: ${N} recetas convertidas en ${est.ec.der.map(([f]) => C.fPlano(f)).join(' y ')}, y aparte lo que sobra.`;
    }

    function dibujar() {
      const est = st.est, cont = $('.rx-escena', raiz);
      let d, etiqueta;
      if (est.escena === 'recipiente') {
        const r = est.recipiente;
        d = C.recipienteDibujo(r.f, r.n, { tapada: r.tapada });
        etiqueta = r.tapada ? 'Un recipiente tapado: no se ven las moléculas.' : `Un recipiente con ${r.n} moléculas iguales de ${C.ESP[r.f].length} átomos cada una.`;
      } else if (est.escena === 'ecuacion') {
        d = C.ecuacionDibujo(est.ec, { max: est.max, rotulos: tapado('rotulos') ? 'tapados' : true });
        etiqueta = `La ecuación ${C.ecPlano(est.ec)}, dibujada átomo por átomo.`;
      } else {
        d = C.recetasDibujo(est);
        etiqueta = descripcionReaccion(est, d.N);
      }
      cont.innerHTML = `<svg class="m5-fig m8-fig rx-svg${st.entra ? ' rx-entra' : ''}" viewBox="0 0 ${Math.ceil(d.w)} ${Math.ceil(d.h)}" role="img" aria-label="${MA.esc(etiqueta)}">${d.svg}</svg>`;
      st.entra = false;
    }

    function pintarEcuacion() {
      const est = st.est, cont = $('.rx-ecuacion', raiz);
      if (est.escena === 'recipiente') {
        const r = est.recipiente;
        cont.innerHTML = `<p class="rx-formula"><span class="texto-2">En el recipiente:</span> ${tapado('formula') ? tapa : C.term(r.f, r.n)}</p>`;
      } else cont.innerHTML = `<p class="rx-formula">${C.ecHtml(est.ec)}</p>`;
    }

    const celda = (vis, valor, clase = '') => `<td class="${vis ? clase : 'rx-tapada'}">${vis ? valor : '?'}</td>`;

    function tablaAtomos(filas, cab) {
      return `
        <div class="tabla-envoltura"><table class="tabla rx-tabla">
          <thead><tr>${cab.map((c, i) => `<th scope="col">${i ? c : `<span class="sr-solo">${c}</span>`}</th>`).join('')}</tr></thead>
          <tbody>${filas.join('')}</tbody>
        </table></div>`;
    }

    function pintarTablero() {
      const est = st.est, tab = $('.rx-tablero', raiz), ley = $('.rx-leyenda', raiz);
      const nombre = el => `${C.ELEMENTOS[el] || el} <span class="rx-sim">${el}</span>`;
      if (est.escena === 'recipiente') {
        const r = est.recipiente, k = C.contar({ izq: [[r.f, r.n]], der: [] });
        tab.innerHTML = tablaAtomos(k.orden.map(el => `<tr><th scope="row">${nombre(el)}</th>${celda(!tapado('atomos.' + el), MA.fmt(k.izq[el]))}</tr>`), ['Átomo', 'Átomos en total']);
        ley.innerHTML = leyendaAtomos(k.orden);
        return;
      }
      if (est.escena === 'ecuacion') {
        const k = C.contar(est.ec);
        const filas = k.orden.map(el => {
          const vi = conteoVisible('izq.' + el), vd = conteoVisible('der.' + el), ok = k.izq[el] === k.der[el];
          const estado = vi && vd ? (ok ? `<span class="rx-cuadra">${icono('check')}Cuadra</span>` : '<span class="rx-nocuadra">No cuadra</span>') : '';
          return `<tr><th scope="row">${nombre(el)}</th>${celda(vi, MA.fmt(k.izq[el]))}${celda(vd, MA.fmt(k.der[el]))}<td class="rx-estado">${estado}</td></tr>`;
        });
        tab.innerHTML = tablaAtomos(filas, ['Átomo', 'Izquierda', 'Derecha', 'Estado']) +
          (balanceando() && !st.contado ? '<p class="texto-3 rx-nota">El conteo aparece al pulsar «Contar».</p>' : '');
        ley.innerHTML = leyendaAtomos(k.orden);
        return;
      }
      // Reacción: una columna por sustancia y una fila por dato
      const N = recetasHechas(est);
      const conProductos = est.datos.includes('reacciona');
      const reac = est.ec.izq.map(([f]) => f), prod = conProductos ? est.ec.der.map(([f]) => f) : [];
      const u = est.unidad === 'moles' ? 'mol' : '';
      const coef = f => C.coefDe(est.ec, f);
      const DATOS = {
        gramos: { nombre: 'Gramos', val: f => est.gramos && est.gramos[f], u: 'g', reac: true },
        mm: { nombre: 'Masa molar', val: f => est.mm && est.mm[f], u: 'g/mol', reac: true },
        hay: { nombre: est.unidad === 'moles' ? 'Moles' : 'Moléculas', val: f => est.hay[f], u, reac: true },
        receta: { nombre: 'Receta', val: coef, u: '' },
        recetas: { nombre: 'Alcanza para', val: f => (est.hay[f] == null ? null : est.hay[f] / coef(f)), u: x => (x === 1 ? 'receta' : 'recetas'), reac: true },
        reacciona: { nombre: 'En la reacción', val: f => N * coef(f), u },
        sobra: { nombre: 'Sobra', val: f => (est.hay[f] == null ? null : est.hay[f] - N * coef(f)), u, reac: true }
      };
      const valor = (d, f) => {
        const x = d.val(f);
        if (x == null || Number.isNaN(x)) return '—';
        const un = typeof d.u === 'function' ? d.u(redondo(x)) : d.u;
        return `${MA.fmt(redondo(x))}${un ? ' ' + un : ''}`;
      };
      const filas = est.datos.map(k => {
        const d = DATOS[k];
        return `<tr><th scope="row">${d.nombre}</th>${[...reac, ...prod].map(f => {
          if (d.reac && prod.includes(f)) return '<td class="rx-vacia">—</td>';
          return celda(!tapado(`${f}.${k}`), valor(d, f), prod.includes(f) ? 'rx-prod' : '');
        }).join('')}</tr>`;
      });
      tab.innerHTML = `
        <div class="tabla-envoltura"><table class="tabla rx-tabla rx-tabla-reaccion">
          <thead>
            ${prod.length ? `<tr><th scope="col"><span class="sr-solo">Dato</span></th><th scope="colgroup" colspan="${reac.length}" class="rx-grupo">Reactivos</th><th scope="colgroup" colspan="${prod.length}" class="rx-grupo rx-prod">Productos</th></tr>` : ''}
            <tr><th scope="col"><span class="sr-solo">Dato</span></th>${[...reac, ...prod].map(f => `<th scope="col" class="${prod.includes(f) ? 'rx-prod' : ''}">${C.fx(f)}</th>`).join('')}</tr>
          </thead>
          <tbody>${filas.join('')}</tbody>
        </table></div>`;
      ley.innerHTML = est.unidad === 'moles'
        ? '<span class="rx-ley-mol">Violeta: un paquete de un mol.</span> Cada marco es una receta; lo que no alcanza para otra queda en «Sobra».'
        : 'Cada marco es una vuelta de la receta. Lo que no alcanza para otra queda en «Sobra».';
    }

    // Con un metal (Mg, Fe) no hay moléculas: el de adelante cuenta átomos o unidades
    function leyendaAtomos(orden) {
      const adelante = orden.some(el => C.METALES.includes(el)) ? 'cuántas veces va cada fórmula' : 'cuántas moléculas';
      return `Cada bolita es un átomo, con su letra: ${orden.map(el => `${el}, ${(C.ELEMENTOS[el] || el).toLowerCase()}`).join('; ')}. <span class="rx-ley-coef">Azul, el número de adelante: ${adelante}.</span> <span class="rx-ley-sub">Ámbar, el de abajo: cuántos átomos en cada una.</span>`;
    }

    function pintar() { dibujar(); pintarEcuacion(); pintarTablero(); }

    /* ---------- Cambios en la mesa, con una transición corta ---------- */
    function aplicar(cambia, luego) {
      if (!cambia) { luego(); return; }
      const e = st.est;
      if (cambia.coefs) e.ec = C.conCoefs(e.ec, cambia.coefs);
      ['recipiente', 'hay', 'fase'].forEach(k => { if (k in cambia) e[k] = copia(cambia[k]); });
      (cambia.ocultar || []).forEach(c => st.ocultos.add(c));
      st.entra = !reducido;
      st.corriendo = true;
      $$('.rx-panel button, .rx-panel input', raiz).forEach(b => { b.disabled = true; });
      pintar();
      const fin = () => { st.timer = null; st.corriendo = false; luego(); };
      if (reducido) fin(); else st.timer = setTimeout(fin, DURACION);
    }

    function revelar(r) { [].concat(r || []).forEach(c => st.ocultos.delete(c)); }

    /* ---------- Los retos ---------- */
    function pintarRetos() {
      $('.rx-retos', raiz).innerHTML = RT.map((r, i) => {
        const hecho = MA.progreso.hecho('m8.reacciones.' + r.id);
        return `<button type="button" class="segmento" data-reto="${r.id}" aria-pressed="${!st.origen && st.reto === r}" aria-label="Reto ${i + 1}: ${MA.esc(r.titulo)}${hecho ? ', hecho' : ''}" title="${MA.esc(r.titulo)}">${i + 1}${hecho ? `<span class="ok">${icono('check')}</span>` : ''}</button>`;
      }).join('');
    }

    function cargar(reto, origen) {
      if (st.timer) { clearTimeout(st.timer); st.timer = null; }
      Object.assign(st, { reto, origen: origen || null, iPaso: 0, fase: 'paso', corriendo: false, entra: false, contado: false, intentos: 0, est: copia(reto.estado), ocultos: new Set(reto.ocultos || []) });
      if (!origen) MA.almacen.guardar('m8.reacciones.reto', reto.id);
      const i = RT.indexOf(reto);
      $('.rx-reto', raiz).innerHTML = `
        <div class="m4-pildoras"><span class="pildora">Reto ${i + 1} de ${RT.length}</span></div>
        <h4>${reto.titulo}</h4>
        <p>${reto.contexto}</p>`;
      const ori = $('.rx-origen', raiz);
      ori.hidden = !origen;
      ori.innerHTML = origen ? `<span>${icono('hoja')}${origen.etiqueta}</span><button type="button" class="btn btn-secundario btn-chico" data-accion="volver">${icono('flechaI')}${origen.textoVolver}</button>` : '';
      borrarPasos();
      if (reto.inicio) agregarPaso(reto.inicio.etq, reto.inicio.html, reto.inicio.nota);
      ponerMensaje(null);
      pintarRetos();
      prepararPaso();
    }

    function prepararPaso() {
      if (balanceando()) { st.contado = false; st.intentos = 0; }
      pintar();
      pintarPanel();
      pintarBotones();
    }

    function coefsHtml() {
      const e = st.est.ec, lados = [e.izq, e.der];
      let i = 0;
      return lados.map(l => l.map(([f, c]) => {
        const k = i++, nom = C.fPlano(f);
        return `<span class="rx-coef">
            <button type="button" class="btn btn-secundario btn-chico rx-menos" data-coef="${k}" data-d="-1" aria-label="Uno menos delante del ${nom}" ${c <= 1 ? 'disabled' : ''}>−</button>
            <b class="m8-coef" aria-live="polite" aria-label="Delante del ${nom}: ${c}">${c}</b>
            <button type="button" class="btn btn-secundario btn-chico rx-mas" data-coef="${k}" data-d="1" aria-label="Uno más delante del ${nom}" ${c >= MAX_COEF ? 'disabled' : ''}>+</button>
            <span class="m8-f">${C.fHtml(f)}</span>
          </span>`;
      }).join('<span class="m8-mas">+</span>')).join('<span class="m8-flecha">→</span>');
    }

    function pintarPanel() {
      const panel = $('.rx-panel', raiz);
      if (st.fase !== 'paso') { panel.innerHTML = ''; return; }
      const p = pasoActual();
      if (p.tipo === 'predice') {
        panel.innerHTML = `
          <div class="mf-pregunta rx-pregunta">
            <p class="cv-preg-titulo">${icono('pista')}<span>${p.pregunta}</span></p>
            <div class="fila-botones">${p.opciones.map((o, k) => `<button type="button" class="btn btn-secundario btn-chico" data-predice="${k}">${o.txt}</button>`).join('')}</div>
            <p class="texto-3">Primero la predicción; después se ve.</p>
          </div>`;
      } else if (p.tipo === 'numero') {
        panel.innerHTML = `
          <div class="mo-calculo rx-calculo">
            <label for="rx-campo">${p.pregunta}</label>
            <span class="campo-grupo"><input id="rx-campo" class="campo" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="Número">${p.unidad ? `<span class="campo-unidad">${p.unidad}</span>` : ''}</span>
            <button type="button" class="btn btn-chico" data-accion="numero">Comprobar</button>
          </div>`;
      } else if (p.tipo === 'accion') {
        panel.innerHTML = `
          <div class="mf-pregunta rx-pregunta">
            <p class="cv-preg-titulo">${icono('mano')}<span>${p.pide}</span></p>
            <div class="fila-botones"><button type="button" class="btn" data-accion="hacer">${icono('flechaD')}${p.boton}</button></div>
          </div>`;
      } else if (p.tipo === 'balancea') {
        panel.innerHTML = `
          <div class="mf-pregunta rx-pregunta rx-balancea">
            <p class="cv-preg-titulo">${icono('balanza')}<span>${p.pide}</span></p>
            <div class="rx-coefs m8-ec" role="group" aria-label="Números de adelante">${coefsHtml()}</div>
            <div class="fila-botones">
              <button type="button" class="btn" data-accion="contar">${icono('check')}Contar</button>
              ${p.pista ? `<button type="button" class="btn btn-fantasma btn-chico" data-accion="pista" ${st.intentos >= 2 ? '' : 'hidden'}>${icono('pista')}Ver una pista</button>` : ''}
            </div>
            <p class="texto-3">Un elemento a la vez. El de abajo no se toca: cambiaría la sustancia.</p>
          </div>`;
      }
    }

    function pintarBotones() {
      const cont = $('.rx-botones', raiz);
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
      if (MA.progreso.marcar('m8.reacciones.' + st.reto.id)) MA.aviso('Reto completado.');
      pintarRetos();
    }

    function predecir(k) {
      const p = pasoActual(), o = p.opciones[k];
      $$('.rx-panel [data-predice]', raiz).forEach(b => { b.disabled = true; b.classList.toggle('rx-elegida', b.dataset.predice === String(k)); });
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
      const p = pasoActual(), campo = $('#rx-campo', raiz);
      const cands = MA.leerNumeros(campo.value);
      if (!cands.length) { ponerMensaje('aviso', 'Solo el número.', 'Sin la unidad. Ejemplos válidos: 6 · 2,5 · 1/2'); campo.focus(); return; }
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

    /* ---------- Balancear: − y +, y contar ---------- */
    function cambiarCoef(k, d) {
      const cs = C.coefs(st.est.ec);
      cs[k] = Math.max(1, Math.min(MAX_COEF, cs[k] + d));
      st.est.ec = C.conCoefs(st.est.ec, cs);
      st.contado = false;
      ponerMensaje(null);
      pintar();
      $('.rx-coefs', raiz).innerHTML = coefsHtml();
      const boton = $(`.rx-coefs [data-coef="${k}"][data-d="${d}"]`, raiz);
      if (boton && !boton.disabled) boton.focus();
      else { const otro = $(`.rx-coefs [data-coef="${k}"]:not([disabled])`, raiz); if (otro) otro.focus(); }
    }

    function contarAtomos() {
      const p = pasoActual(), e = st.est.ec;
      const k = C.contar(e), mal = k.orden.filter(el => k.izq[el] !== k.der[el]), cs = C.coefs(e);
      st.contado = true;
      pintar();
      const resumen = k.orden.map(el => `${el} ${k.izq[el]} y ${k.der[el]}`).join(' · ');
      if (!mal.length && C.simplificada(cs)) {
        ponerMensaje('ok', '¡Correcto!', `De cada elemento hay lo mismo a los dos lados: ${resumen}.`);
        agregarPaso(p.etq, p.renglon, resumen);
        avanzar();
        return;
      }
      st.intentos++;
      if (!mal.length) {
        const m = cs.reduce((a, b) => { let x = a, y = b; while (y) [x, y] = [y, x % y]; return x; });
        ponerMensaje('aviso', 'Cuadra, pero se puede simplificar.', `Todos los números de adelante se pueden dividir entre ${m}. Se usan los más pequeños posibles.`);
      } else {
        const el = mal[0], nom = (C.ELEMENTOS[el] || el).toLowerCase();
        ponerMensaje('error', 'Todavía no cuadra.', `El ${nom} tiene ${k.izq[el]} a la izquierda y ${k.der[el]} a la derecha.${mal.length > 1 ? ' Y hay otro elemento que tampoco cuadra.' : ''}`);
      }
      agregarPaso(`Prueba ${st.intentos}`, C.ecHtml(e), resumen);
      const pista = $('[data-accion="pista"]', raiz);
      if (pista && st.intentos >= 2) pista.hidden = false;
    }

    /* ---------- Eventos ---------- */
    raiz.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b || !raiz.contains(b) || b.disabled) return;
      if (b.dataset.reto) { cargar(RT.find(r => r.id === b.dataset.reto)); return; }
      if (b.dataset.sig) { cargar(RT.find(r => r.id === b.dataset.sig)); raiz.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'start' }); return; }
      if (st.corriendo) return;
      if (b.dataset.predice != null) { predecir(Number(b.dataset.predice)); return; }
      if (b.dataset.coef != null) { cambiarCoef(Number(b.dataset.coef), Number(b.dataset.d)); return; }
      const a = b.dataset.accion;
      if (a === 'hacer') hacer();
      else if (a === 'numero') revisarNumero();
      else if (a === 'contar') contarAtomos();
      else if (a === 'pista') ponerMensaje('info', 'Pista.', pasoActual().pista);
      else if (a === 'reiniciar') cargar(st.reto, st.origen);
      else if (a === 'volver' && st.origen) st.origen.volver();
      else if (a === 'final' && opciones.final) opciones.final.ir();
      else if (a === 'luego' && st.reto.luego) location.hash = st.reto.luego.ir;
    });
    raiz.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.id === 'rx-campo' && !st.corriendo) { e.preventDefault(); revisarNumero(); }
    });
    MA.bus.on('progreso', () => pintarRetos());

    const guardado = MA.almacen.leer('m8.reacciones.reto', null);
    cargar(RT.find(r => r.id === guardado) || RT.find(r => !MA.progreso.hecho('m8.reacciones.' + r.id)) || RT[0]);

    return {
      cargarReto(id) { const r = RT.find(x => x.id === id); if (r) cargar(r); },
      cargarProblema(id, origen) { const r = RT.find(x => x.id === id); if (r) cargar(r, origen); }
    };
  }

  MA.Reacciones = { crear: crearMesa };
})();
