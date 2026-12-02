/* =====================================================================
   Módulo 9 · contenido (química III: el pH y los estados de la materia)
   ---------------------------------------------------------------------
   - Notación: [H⁺] y [OH⁻] (cuánto hay, en mol por litro), p10(3) da
     10⁻³ y dec(3) da 0,001.
   - Dibujos: la lámpara colgada (el diagrama de cabeza, con las flechas
     del módulo 5), la escala del pH de 0 a 14 con sus marcas, el vaso
     teñido según el pH, las partículas de cada estado, los cambios de
     estado con sus nombres y la curva de calentamiento (o de
     enfriamiento), que usan también las mesas.
   - Código de color: ámbar = ácido y azul = básico, más intensos cuanto
     más lejos de 7; el gris del medio es el neutro. En la curva, la
     línea es de la sustancia y las guías punteadas marcan los tramos
     planos.
   - RETOS_PH: la mesa de pH (ids: m9.ph.*). RETOS_CALOR: la curva de
     calentamiento (ids: m9.calor.*).
   - EJERCICIOS: práctica (ids: m9.prac.*). Todo es de autoría propia, y
     ninguno repite una situación ni unos números de las diapositivas o
     de las mesas: si ya los vio en clase, respondería de memoria. Las
     preguntas del ICFES se muestran en clase desde los cuadernillos.
   Los ids de retos y ejercicios no se cambian: el avance se guarda con
   ellos en el navegador.
   ===================================================================== */
(function () {
  'use strict';
  const MA = window.MA;
  const { n, op, fr, mt, q } = MA.f;
  const M5 = MA.M5, M8 = MA.M8;
  const por = op('·'), igual = op('='), mas = op('+'), menos = op('−'), entre = op('÷');

  /* ---------- Notación ---------- */
  const pal = t => `<span class="m9-pal">${t}</span>`;
  const H = '<span class="m9-ion">[H<sup>+</sup>]</span>';
  const OH = '<span class="m9-ion">[OH<sup>−</sup>]</span>';
  const P = { pH: pal('pH'), pOH: pal('pOH'), H, OH, veces: pal('veces') };
  // 10 a la menos e: 10⁻³
  const p10 = e => `<span class="pot"><span class="num">10</span><sup class="exp">−${MA.fmt(e)}</sup></span>`;
  const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const p10Plano = e => '10⁻' + String(e).replace(/\d/g, d => SUPS[d]);
  // 0,001 para e = 3 (sin pasar por la notación de JavaScript, que daría 1e-7)
  const dec = e => (e <= 0 ? '1' : '0,' + '0'.repeat(e - 1) + '1');
  const tipo = ph => (ph < 6.95 ? 'Ácido' : ph > 7.05 ? 'Básico' : 'Neutro');

  /* ---------- El diagrama de cabeza: una lámpara colgada del techo ----------
     Quieta: el peso y la tensión del cable empatan. Las flechas aparecen
     al revelar el paso. */
  function lampara(paso) {
    const cx = 200, techo = 26, cy = 150;
    let ray = '';
    for (let x = 120; x < 290; x += 14) ray += `M${x} ${techo}l8 -9`;
    return `
      <svg class="m5-fig m9-fig" viewBox="96 8 232 254" role="img" aria-label="Una lámpara cuelga quieta de un cable sujeto al techo: el peso hacia abajo y la tensión del cable hacia arriba, del mismo largo.">
        <line class="m5-piso" x1="112" y1="${techo}" x2="292" y2="${techo}"/><path class="m5-rayado" d="${ray}"/>
        <line class="m9-cable" x1="${cx}" y1="${techo}" x2="${cx}" y2="${cy - 24}"/>
        <g class="m5-cuerpo">
          <path d="M${cx - 36} ${cy + 12}Q${cx - 30} ${cy - 26} ${cx} ${cy - 26}Q${cx + 30} ${cy - 26} ${cx + 36} ${cy + 12}z"/>
          <circle cx="${cx}" cy="${cy + 18}" r="8"/>
        </g>
        ${M5.flechaSvg(cx, cy, { dir: 'arr', px: 80, clase: 'contacto', texto: 'Tensión', paso, ox: 18, et: { x: cx + 26, y: cy - 66, ancla: 'start' } }, 0)}
        ${M5.flechaSvg(cx, cy, { dir: 'aba', px: 80, clase: 'peso', texto: 'Peso', paso, et: { x: cx + 12, y: cy + 98, ancla: 'start' } }, 0)}
      </svg>`;
  }

  /* ---------- La escala del pH ----------
     o: { zonas (true o el paso que las destapa), marcas: [{ ph, nombre,
     lado: 'arriba'|'abajo', fila: 0|1, paso? }], cursores: [{ ph,
     nombre }] (los vasos de la mesa) }. La barra va de ámbar (ácido) a
     azul (básico), con el gris del neutro en el medio. */
  let gid = 0;
  function escala(o = {}) {
    const X0 = 28, X1 = 612, HB = 22, FILA = 18;
    const x = ph => X0 + ph / 14 * (X1 - X0);
    const id = 'm9-grad-' + (++gid);
    const marcas = o.marcas || [], cursores = o.cursores || [];
    // Cuántas filas de rótulos hacen falta arriba y abajo de la barra: así no queda espacio vacío
    const filasDe = lado => Math.max(0, ...marcas.filter(m => (m.lado === 'abajo') === (lado === 'abajo')).map(m => (m.fila || 0) + 1));
    const nArriba = Math.max(filasDe('arriba'), cursores.length ? Math.min(2, cursores.length) : 0, o.filasArriba || 0), nAbajo = filasDe('abajo');
    const yZona = 18, arriba0 = o.zonas ? 30 : 6;
    const YB = arriba0 + nArriba * FILA + (nArriba ? 14 : 4);
    const filas = { arriba: [YB - 16, YB - 16 - FILA], abajo: [YB + HB + 44, YB + HB + 44 + FILA] };
    const alto = nAbajo ? filas.abajo[nAbajo - 1] + 8 : YB + HB + 26;
    const anclaDe = xm => (xm < 70 ? 'start' : xm > 570 ? 'end' : 'middle');
    let s = `
      <defs><linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" class="m9-st-a"/><stop offset="0.5" class="m9-st-n"/><stop offset="1" class="m9-st-b"/>
      </linearGradient></defs>
      <rect class="m9-barra" x="${X0}" y="${YB}" width="${X1 - X0}" height="${HB}" rx="4" fill="url(#${id})"/>`;
    let rayas = '', nums = '';
    for (let k = 0; k <= 14; k++) {
      rayas += `M${x(k).toFixed(1)} ${YB + HB}v5`;
      nums += `<text class="m9-e-num${k === 7 ? ' m9-e-siete' : ''}" x="${x(k).toFixed(1)}" y="${YB + HB + 18}" text-anchor="middle">${k}</text>`;
    }
    s += `<path class="m9-e-raya" d="${rayas}"/><path class="m9-e-siete-raya" d="M${x(7)} ${YB - 4}v${HB + 8}"/>${nums}`;
    if (o.zonas) {
      const z = [['Ácido', 3.2], ['Neutro', 7], ['Básico', 10.8]].map(([t, ph]) => `<text class="m9-e-zona" x="${x(ph).toFixed(1)}" y="${yZona}" text-anchor="middle">${t}</text>`).join('');
      s += typeof o.zonas === 'number' ? `<g class="d-oculta-svg" data-paso="${o.zonas}">${z}</g>` : z;
    }
    marcas.forEach(m => {
      const xm = x(m.ph), abajo = m.lado === 'abajo', yl = filas[abajo ? 'abajo' : 'arriba'][m.fila || 0];
      const linea = abajo ? `M${xm.toFixed(1)} ${YB + HB + 24}V${yl - 12}` : `M${xm.toFixed(1)} ${YB}V${yl + 5}`;
      const g = `
        <g class="m9-e-marca">
          <path class="m9-e-guia" d="${linea}"/><circle cx="${xm.toFixed(1)}" cy="${YB + HB / 2}" r="4.5"/>
          <text x="${xm.toFixed(1)}" y="${yl}" text-anchor="${anclaDe(xm)}">${m.nombre} · ${MA.fmt(m.ph)}</text>
        </g>`;
      s += m.paso ? `<g class="d-oculta-svg" data-paso="${m.paso}">${g}</g>` : g;
    });
    cursores.forEach((c, i) => {
      const xc = x(c.ph);
      s += `
        <g class="m9-e-cursor">
          <path d="M${xc.toFixed(1)} ${YB - 2}l-7 -11h14z"/>
          <text x="${xc.toFixed(1)}" y="${filas.arriba[i % 2]}" text-anchor="${anclaDe(xc)}">${c.nombre}</text>
        </g>`;
    });
    const desc = o.etiqueta || 'La escala del pH, de 0 a 14: ácido por debajo de 7, neutro en 7 y básico por encima.';
    return `<svg class="m5-fig m9-fig m9-escala" viewBox="0 0 640 ${alto}" role="img" aria-label="${MA.esc(desc)}">${s}</svg>`;
  }

  /* ---------- El vaso ----------
     e: { x, base, ancho, alto, nivel (de 0 a 1), ph, nombre, sinTinte }.
     El líquido se tiñe de ámbar si es ácido y de azul si es básico, más
     intenso cuanto más lejos de 7. Usa el vidrio del módulo 7. */
  function vaso(e) {
    const w = e.ancho || 110, h = e.alto || 150, x = e.x, base = e.base;
    const util = h - 18, nivel = e.nivel == null ? 0.6 : e.nivel;
    const hl = Math.max(10, Math.min(1, nivel) * util), yl = (base - hl).toFixed(1);
    const liquido = `M${x + 2} ${yl}H${x + w - 2}V${base - 8}q0 6 -6 6H${x + 8}q-6 0 -6 -6z`;
    let tinte = '';
    if (e.ph != null && !e.sinTinte && Math.abs(e.ph - 7) > 0.05) {
      const d = e.ph - 7, opac = Math.min(0.85, 0.12 + Math.abs(d) / 7 * 0.75);
      tinte = `<path class="m9-tinte-${d < 0 ? 'a' : 'b'}" fill-opacity="${opac.toFixed(2)}" d="${liquido}"/>`;
    }
    let marcas = '';
    for (let k = 1; k <= 4; k++) marcas += `M${x + w - 18} ${(base - k * util / 4).toFixed(1)}h14`;
    return `
      <g class="m7-vaso">
        <path class="m7-agua" d="${liquido}"/>${tinte}
        <path class="m7-marca" d="${marcas}"/>
        <path class="m7-vidrio" d="M${x - 8} ${base - h}h8V${base - 8}q0 8 8 8H${x + w - 8}q8 0 8 -8V${base - h}h8"/>
        ${e.nombre ? `<text class="m7-rotulo" x="${x + w / 2}" y="${base + 22}" text-anchor="middle">${e.nombre}</text>` : ''}
      </g>`;
  }
  function figVasos(lista, etiqueta) {
    const ancho = Math.max(...lista.map(v => v.x + (v.ancho || 110))) + 20;
    const cuerpo = lista.map(v => (v.paso ? `<g class="d-oculta-svg" data-paso="${v.paso}">${vaso(v)}</g>` : vaso(v))).join('');
    return `<svg class="m5-fig m7-fig m9-fig" viewBox="0 0 ${ancho} 214" role="img" aria-label="${MA.esc(etiqueta)}">${cuerpo}</svg>`;
  }

  /* ---------- Las partículas de cada estado ----------
     Las mismas 12 partículas en una caja: en el sólido, pegadas y en
     orden; en el líquido, juntas pero desordenadas, abajo; en el gas,
     lejos unas de otras y por toda la caja. Mientras se funde o hierve
     hay de los dos. Las posiciones son fijas, para que el dibujo no
     cambie de una vez a otra. */
  const GAS = [[0.12, 0.18], [0.5, 0.1], [0.86, 0.22], [0.3, 0.4], [0.7, 0.46], [0.1, 0.7], [0.48, 0.74], [0.88, 0.7], [0.32, 0.12], [0.66, 0.24], [0.24, 0.9], [0.76, 0.9]];
  // Mientras hierve, el gas va arriba, por encima del líquido
  const GAS_ARRIBA = [[0.14, 0.16], [0.5, 0.08], [0.84, 0.2], [0.34, 0.36]];
  const SACUDE = [[-2, 1], [3, -2], [-1, 3], [2, 0], [-3, -1], [1, 2], [3, 1], [-2, -2], [0, 3], [2, -3], [-3, 2], [1, -1]];
  function particulas(estado, x0, y0, w, h, r = 7) {
    const pts = [];
    const d = 2 * r + 1;
    // Pegadas y en orden: filas de tres, desde el fondo
    const solido = (cnt, cx) => {
      for (let j = 0; j < cnt; j++) pts.push([cx - d + (j % 3) * d, y0 + h - r - 2 - Math.floor(j / 3) * d]);
    };
    // Juntas pero corridas, abajo, entre xa y xb
    const liquido = (cnt, k0, xa = x0, xb = x0 + w) => {
      const porFila = Math.max(2, Math.floor((xb - xa - 6) / (d + 3)));
      for (let j = 0; j < cnt; j++) {
        const fila = Math.floor(j / porFila), c = j % porFila, enFila = Math.min(porFila, cnt - fila * porFila);
        const [sx, sy] = SACUDE[(k0 + j) % SACUDE.length];
        pts.push([(xa + xb) / 2 - enFila * (d + 3) / 2 + (c + 0.5) * (d + 3) + sx, y0 + h - r - 2 - fila * (d - 1) + sy * 0.6]);
      }
    };
    const gas = lista => lista.forEach(([u, v]) => pts.push([x0 + r + 3 + u * (w - 2 * r - 6), y0 + r + 3 + v * (h - 2 * r - 6)]));
    if (estado === 'solido') solido(12, x0 + w / 2);
    else if (estado === 'liquido') liquido(12, 0);
    else if (estado === 'gas') gas(GAS);
    else if (estado === 'funde' || estado === 'solidifica') { solido(6, x0 + w * 0.27); liquido(6, 6, x0 + w * 0.5, x0 + w); }
    else if (estado === 'hierve' || estado === 'condensa') { liquido(8, 0); gas(GAS_ARRIBA); }
    return pts.map(([px, py]) => `<circle class="m9-part" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r}"/>`).join('');
  }
  const NOMBRE_ESTADO = { solido: 'Sólido', liquido: 'Líquido', gas: 'Gas', funde: 'Se funde', solidifica: 'Se solidifica', hierve: 'Hierve', condensa: 'Se condensa' };
  function caja(estado, x0, y0, w, h, rotulo) {
    return `
      <rect class="m7-caja" x="${x0}" y="${y0}" width="${w}" height="${h}" rx="8"/>
      ${particulas(estado, x0, y0, w, h)}
      ${rotulo ? `<text class="m7-rotulo m7-rotulo-letra" x="${x0 + w / 2}" y="${y0 + h + 22}" text-anchor="middle">${rotulo}</text>` : ''}`;
  }
  const figEstados = () => `
    <svg class="m5-fig m9-fig" viewBox="0 0 480 172" role="img" aria-label="Tres cajas con las mismas doce partículas. Sólido: pegadas y en orden. Líquido: juntas pero desordenadas, abajo. Gas: separadas, por toda la caja.">
      ${caja('solido', 6, 4, 140, 132, 'Sólido')}${caja('liquido', 170, 4, 140, 132, 'Líquido')}${caja('gas', 334, 4, 140, 132, 'Gas')}
    </svg>`;

  /* ---------- Los cambios de estado ----------
     Tres cajas: arriba, calentando (hacia la derecha); abajo, enfriando.
     Cada nombre puede ir tapado con su paso. */
  function cambiosEstado(pasos = {}) {
    const caj = [[20, 'Sólido'], [245, 'Líquido'], [470, 'Gas']];
    const Y = 92, AL = 46, AN = 150;
    const punta = (x2, y2, cx, cy) => {
      const dx = x2 - cx, dy = y2 - cy, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, bx = x2 - ux * 10, by = y2 - uy * 10;
      return `<polygon class="m9-c-punta" points="${x2},${y2} ${(bx - uy * 5).toFixed(1)},${(by + ux * 5).toFixed(1)} ${(bx + uy * 5).toFixed(1)},${(by - ux * 5).toFixed(1)}"/>`;
    };
    const arco = (x1, y1, cx, cy, x2, y2, texto, tx, ty, paso) => {
      const t = `<text class="m9-c-nombre" x="${tx}" y="${ty}" text-anchor="middle">${texto}</text>`;
      return `<path class="m9-c-arco" d="M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}"/>${punta(x2, y2, cx, cy)}${paso ? `<g class="d-oculta-svg" data-paso="${paso}">${t}</g>` : t}`;
    };
    const cajas = caj.map(([x, t]) => `<rect class="m9-c-caja" x="${x}" y="${Y}" width="${AN}" height="${AL}" rx="8"/><text class="m9-c-estado" x="${x + AN / 2}" y="${Y + 29}" text-anchor="middle">${t}</text>`).join('');
    return `
      <svg class="m5-fig m9-fig m9-cambios" viewBox="0 0 640 236" role="img" aria-label="Sólido, líquido y gas. Calentando: fusión, de sólido a líquido; evaporación, de líquido a gas; sublimación, de sólido a gas. Enfriando: condensación, de gas a líquido; solidificación, de líquido a sólido.">
        ${cajas}
        ${arco(150, Y - 4, 197, Y - 44, 245, Y - 4, 'Fusión', 197, Y - 30, pasos.fusion)}
        ${arco(375, Y - 4, 422, Y - 44, 470, Y - 4, 'Evaporación', 422, Y - 30, pasos.evaporacion)}
        ${arco(95, Y - 4, 320, Y - 110, 545, Y - 4, 'Sublimación', 320, Y - 60, pasos.sublimacion)}
        ${arco(245, Y + AL + 4, 197, Y + AL + 44, 150, Y + AL + 4, 'Solidificación', 197, Y + AL + 42, pasos.solidificacion)}
        ${arco(470, Y + AL + 4, 422, Y + AL + 44, 375, Y + AL + 4, 'Condensación', 422, Y + AL + 42, pasos.condensacion)}
        <text class="m9-c-lado" x="636" y="16" text-anchor="end">Calentando →</text>
        <text class="m9-c-lado" x="4" y="230">← Enfriando</text>
      </svg>`;
  }

  /* ---------- La curva de calentamiento ----------
     c: { t0, tf, te, t1 } (de dónde arranca, dónde se funde, dónde hierve
     y hasta dónde llega), con enfria: true para recorrerla al revés, o
     soloLiquido: true para empezar en el líquido (para comparar dónde
     hierve). Cinco tramos: sube, plano, sube, plano, sube.
     o: { curvas: [{ c, hasta, nombre }], y: [min, max, cada], marcas:
     { tf, te } con true (se ve), un número (el paso que la destapa) o
     'tapada' (se ve «?»), rotulos (los nombres de los tramos; true o un
     paso), punto (el punto donde va), etiqueta }. */
  function tramos(c) {
    if (c.soloLiquido) {
      const ts = (c.te - c.t0) / 20;
      return { pts: [[0, c.t0], [ts, c.te], [ts + 6, c.te], [ts + 8, c.t1]], nombres: ['liquido', 'hierve', 'gas'] };
    }
    if (c.enfria) return { pts: [[0, c.t1], [2, c.te], [8, c.te], [12, c.tf], [15, c.tf], [17, c.t0]], nombres: ['gas', 'condensa', 'liquido', 'solidifica', 'solido'] };
    return { pts: [[0, c.t0], [2, c.tf], [5, c.tf], [9, c.te], [15, c.te], [17, c.t1]], nombres: ['solido', 'funde', 'liquido', 'hierve', 'gas'] };
  }
  // Hasta dónde va la curva: los puntos dibujados, el último punto y en qué tramo está
  function recorrido(c, hasta) {
    const { pts, nombres } = tramos(c);
    const h = Math.max(0, Math.min(nombres.length, hasta));
    const k = Math.floor(h), f = h - k;
    const dib = pts.slice(0, k + 1);
    if (f > 0 && k < nombres.length) {
      const [a, b] = [pts[k], pts[k + 1]];
      dib.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]);
    }
    const ult = dib[dib.length - 1];
    const estado = h <= 0 ? nombres[0] : nombres[Math.min(nombres.length - 1, Math.ceil(h) - 1)];
    // En el borde de un tramo plano ya terminado, el estado es el del tramo que sigue
    const est = Number.isInteger(h) && h > 0 && h < nombres.length && /funde|hierve|condensa|solidifica/.test(estado) ? nombres[h] : estado;
    return { dib, ult, estado: est, pts, nombres };
  }
  function curvaCalor(o) {
    const W = o.ancho || 440, Hh = o.alto || 300;
    const X0 = 58, X1 = W - 18, Y0 = 26, Y1 = Hh - 40;
    const [yMin, yMax, cada] = o.y;
    const tMax = Math.max(...o.curvas.map(cv => tramos(cv.c).pts.slice(-1)[0][0]));
    const x = t => X0 + t / tMax * (X1 - X0 - 12);
    const y = T => Y1 - (T - yMin) / (yMax - yMin) * (Y1 - Y0);
    let s = '', guias = '', nums = '';
    for (let T = yMin; T <= yMax + 1e-9; T += cada) {
      guias += `M${X0} ${y(T).toFixed(1)}H${X1}`;
      nums += `<text class="m5-g-num" x="${X0 - 8}" y="${(y(T) + 4).toFixed(1)}" text-anchor="end">${MA.fmt(T).replace('-', '−')}</text>`;
    }
    s += `<path class="m7-g-guia" d="${guias}"/>${nums}`;
    if (yMin < 0 && yMax > 0) s += `<path class="m9-g-cero" d="M${X0} ${y(0).toFixed(1)}H${X1}"/>`;
    s += `<path class="m5-g-eje" d="M${X0} ${Y0 - 10}V${Y1}H${X1 + 8}"/>`;
    // Las guías de los tramos planos de la primera curva, cuando ya se dibujó ese tramo
    const c0 = o.curvas[0];
    const marcas = o.marcas || {};
    const tramoPlano = { tf: c0.c.enfria ? 3 : 1, te: c0.c.enfria ? 1 : 3 };
    ['tf', 'te'].forEach(k => {
      const m = marcas[k];
      if (m == null || m === false || c0.c[k] == null) return;
      if (c0.hasta != null && c0.hasta < tramoPlano[k] + 1) return;
      const T = c0.c[k], yy = y(T).toFixed(1);
      const tapada = m === 'tapada';
      const g = `<path class="m9-g-plano" d="M${X0} ${yy}H${X1}"/><rect class="m9-g-etq-fondo" x="${X0 + 4}" y="${(y(T) - 17).toFixed(1)}" width="${tapada ? 22 : 54}" height="15" rx="3"/><text class="m9-g-etq" x="${X0 + 8}" y="${(y(T) - 6).toFixed(1)}">${tapada ? '?' : MA.fmt(T).replace('-', '−') + ' °C'}</text>`;
      s += typeof m === 'number' ? `<g class="d-oculta-svg" data-paso="${m}">${g}</g>` : g;
    });
    o.curvas.forEach((cv, i) => {
      const r = recorrido(cv.c, cv.hasta == null ? 9 : cv.hasta);
      const linea = r.dib.map(([t, T]) => `${x(t).toFixed(1)},${y(T).toFixed(1)}`).join(' ');
      if (r.dib.length > 1) s += `<polyline class="m9-curva${i ? ' m9-curva-' + (i + 1) : ''}" points="${linea}"/>`;
      if (cv.nombre && (cv.hasta == null || cv.hasta >= 2)) {
        // El nombre va sobre el final del tramo plano (donde hierve), donde no lo cruza ninguna otra línea
        const pl = r.pts[cv.c.soloLiquido ? 2 : 4];
        s += `<text class="m9-g-nombre${i ? ' m9-g-nombre-' + (i + 1) : ''}" x="${(x(pl[0]) - 4).toFixed(1)}" y="${(y(pl[1]) - 8).toFixed(1)}" text-anchor="end">${cv.nombre}</text>`;
      }
      if (o.punto && i === 0 && r.dib.length) s += `<circle class="m9-g-punto" cx="${x(r.ult[0]).toFixed(1)}" cy="${y(r.ult[1]).toFixed(1)}" r="5"/>`;
    });
    if (o.rotulos) {
      const { pts, nombres } = tramos(c0.c);
      let t = '';
      nombres.forEach((nm, k) => {
        const [a, b] = [pts[k], pts[k + 1]], plano = a[1] === b[1];
        const mx = x((a[0] + b[0]) / 2), my = y((a[1] + b[1]) / 2);
        t += `<text class="m9-g-tramo" x="${(plano ? mx : mx + 10).toFixed(1)}" y="${(plano ? my - 8 : my + 4).toFixed(1)}" text-anchor="${plano ? 'middle' : 'start'}">${NOMBRE_ESTADO[nm]}</text>`;
      });
      s += typeof o.rotulos === 'number' ? `<g class="d-oculta-svg" data-paso="${o.rotulos}">${t}</g>` : t;
    }
    s += `<text class="m5-g-rot" x="${X0 - 4}" y="${Y0 - 14}">Temperatura (°C)</text><text class="m5-g-rot" x="${X1}" y="${Y1 + 26}" text-anchor="end">Tiempo</text>`;
    return `<svg class="m5-graf m9-graf" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${MA.esc(o.etiqueta || 'Curva de temperatura contra tiempo.')}">${s}</svg>`;
  }

  /* ---------- Las tablas de la mesa ---------- */
  const INDICADORES = {
    titulo: 'El color de dos indicadores según el pH',
    columnas: ['Indicador', 'Menor que', 'Color', 'Mayor que', 'Color'],
    filas: [
      ['Rojo de metilo', '4,4', 'rojo', '6,2', 'amarillo'],
      ['Fenolftaleína', '8,2', 'incolora', '10', 'fucsia']
    ],
    nota: 'Entre los dos valores, un color intermedio: naranja el rojo de metilo y rosada la fenolftaleína.'
  };
  const SUSTANCIAS = {
    titulo: 'Temperaturas de fusión y de ebullición',
    columnas: ['Sustancia', 'Se funde a', 'Hierve a'],
    filas: [['Etanol', '−114 °C', '78 °C'], ['Agua', '0 °C', '100 °C'], ['Ácido acético', '17 °C', '118 °C'], ['Fenol', '41 °C', '182 °C']]
  };

  /* ---------- Retos de la mesa de pH ----------
     Un reto trae su estado inicial y una lista de pasos:
       predice: se elige y después se ve (cambia: cómo queda la mesa).
       numero: se escribe un resultado (revela destapa una casilla).
       accion: un botón hace algo en la mesa.
     estado: { vasos: [{ nombre, ph, nivel?, vol? }], filas: datos de la
     tabla ('ph', 'h', 'oh', 'poh', 'tipo', 'vol'), indicadores? }. Las
     casillas tapadas se nombran «vaso.dato» (0.ph, 1.tipo). Mientras el
     tipo está tapado, el vaso no se tiñe y la escala no lo marca, porque
     dirían la respuesta. luego: a dónde sigue la clase al terminar. */
  const RETOS_PH = [
    {
      id: 'r1', titulo: '¿Ácido, neutro o básico?',
      contexto: 'Tres cosas de la casa, con su pH medido: jugo de tomate, pH 4; agua de mar, pH 8; leche de magnesia (un antiácido), pH 10,5.',
      estado: { vasos: [{ nombre: 'Tomate', ph: 4 }, { nombre: 'Agua de mar', ph: 8 }, { nombre: 'Magnesia', ph: 10.5 }], filas: ['ph', 'tipo'] },
      ocultos: ['0.tipo', '1.tipo', '2.tipo'],
      pasos: [
        { tipo: 'predice', pregunta: 'El jugo de tomate, de pH 4, ¿es ácido, neutro o básico?', opciones: [
          { txt: 'Ácido', ok: true }, { txt: 'Neutro' }, { txt: 'Básico' }
        ], explica: 'Por debajo de 7 es ácido. Por eso el tomate es un poco agrio.', revela: '0.tipo', renglon: 'Tomate: pH 4, menor que 7 → ácido', etq: 'Tomate' },
        { tipo: 'predice', pregunta: 'El agua de mar, de pH 8, ¿es ácida, neutra o básica?', opciones: [
          { txt: 'Básica, aunque poco', ok: true }, { txt: 'Neutra: está cerca de 7' }, { txt: 'Ácida: es salada' }
        ], explica: 'Por encima de 7 es básica; como está cerca de 7, es una base suave. Que sea salada no la vuelve ácida.', revela: '1.tipo', renglon: 'Agua de mar: pH 8, mayor que 7 → básica', etq: 'Agua de mar' },
        { tipo: 'predice', pregunta: 'La leche de magnesia, de pH 10,5, ¿es ácida, neutra o básica?', opciones: [
          { txt: 'Básica', ok: true }, { txt: 'Ácida: se toma para la acidez' }, { txt: 'Neutra' }
        ], explica: 'Básica. Justamente por ser una base se toma contra la acidez del estómago: la base y el ácido se neutralizan.', revela: '2.tipo', renglon: 'Leche de magnesia: pH 10,5 → básica', etq: 'Magnesia' },
        { tipo: 'predice', pregunta: '¿Cuál de las dos básicas es la base más fuerte?', opciones: [
          { txt: 'La leche de magnesia: está más lejos de 7', ok: true }, { txt: 'El agua de mar' }, { txt: 'Son igual de básicas: las dos pasan de 7' }
        ], explica: 'Cuanto más lejos de 7, más fuerte. 10,5 está a 3,5 puntos de 7, y el agua de mar, a solo 1.', renglon: 'Más lejos de 7, más fuerte', etq: 'Comparar' }
      ]
    },
    {
      id: 'r2', titulo: 'Leer dos indicadores',
      contexto: 'Un indicador es una sustancia que cambia de color según el pH. A una muestra del agua de un acuario se le echan unas gotas de cada indicador de la tabla: el rojo de metilo se pone amarillo y la fenolftaleína queda incolora.',
      estado: { vasos: [{ nombre: 'Acuario', ph: 7.4 }], filas: ['ph', 'tipo'], indicadores: true },
      ocultos: ['0.ph', '0.tipo'],
      luego: { texto: 'Seguir con las ideas clave, parte 2', ir: '#m9-ideas-p2' },
      pasos: [
        { tipo: 'predice', pregunta: 'El rojo de metilo se puso amarillo. ¿Qué dice eso del pH?', opciones: [
          { txt: 'Que es mayor que 6,2', ok: true }, { txt: 'Que es menor que 4,4' }, { txt: 'Que está entre 4,4 y 6,2' }
        ], explica: 'Amarillo es el color de «pH mayor que 6,2». Pero no dice cuánto más: podría ser 7 o 12.', renglon: 'Rojo de metilo amarillo → pH mayor que 6,2', etq: 'Indicador 1' },
        { tipo: 'predice', pregunta: 'La fenolftaleína quedó incolora. Con los dos datos juntos, ¿dónde está el pH?', opciones: [
          { txt: 'Entre 6,2 y 8,2', ok: true }, { txt: 'Por debajo de 8,2, sin saber más' }, { txt: 'Por encima de 10' }
        ], explica: 'Cada indicador recorta una parte: el primero dice «más de 6,2» y el segundo, «menos de 8,2». Juntos: entre 6,2 y 8,2.', renglon: 'Fenolftaleína incolora → pH menor que 8,2 · juntos: entre 6,2 y 8,2', etq: 'Indicador 2' },
        { tipo: 'accion', pide: 'Para el número exacto se usa un pHmetro. Medir.', boton: 'Medir con el pHmetro', revela: ['0.ph', '0.tipo'],
          final: 'Marca 7,4: dentro del rango. Los indicadores dan un rango; el pHmetro, el número.', renglon: 'pHmetro: 7,4 → básica, apenas', etq: 'Medida' },
        { tipo: 'predice', pregunta: 'Otra muestra pone fucsia la fenolftaleína. ¿Cómo es?', opciones: [
          { txt: 'Básica, con pH mayor que 10', ok: true }, { txt: 'Ácida, con pH menor que 8,2' }, { txt: 'Neutra' }
        ], explica: 'Fucsia es el color de «pH mayor que 10»: es básica.', renglon: 'Fenolftaleína fucsia → pH mayor que 10', etq: 'Otra muestra' }
      ]
    },
    {
      id: 'r3', titulo: 'El pH es el exponente',
      contexto: `Una muestra de lluvia ácida tiene ${H} = 0,0001 mol/L: un diezmilésimo de mol de H<sup>+</sup> en cada litro.`,
      estado: { vasos: [{ nombre: 'Lluvia', ph: 4 }], filas: ['ph', 'h', 'tipo'] },
      ocultos: ['0.ph', '0.h'],
      pasos: [
        { tipo: 'numero', pregunta: '0,0001 escrito como potencia de 10 es 10 a la menos… ¿cuánto? (solo el número)', respuesta: 4,
          errores: [
            { valor: 3, msg: 'Ese resultado cuenta los ceros. Lo que se cuenta son los lugares después de la coma: 0,0001 tiene cuatro.' },
            { valor: -4, msg: 'Va bien: es 10⁻⁴. Aquí basta escribir el 4, sin el menos.' },
            { valor: 1000, msg: 'Al revés: 0,0001 es un número pequeño, menor que 1.' }
          ],
          renglon: mt(n('0,0001'), igual, p10(4)), etq: 'Potencia', revela: '0.h' },
        { tipo: 'numero', pregunta: '¿Qué pH tiene la lluvia?', respuesta: 4,
          errores: [
            { valor: -4, msg: 'El pH es el exponente, pero sin el menos: queda positivo.' },
            { valor: 0.0001, msg: 'Eso es cuánto H⁺ hay. El pH es el exponente.' },
            { valor: 3, msg: 'Cuatro lugares después de la coma: 10⁻⁴, pH 4.' }
          ],
          renglon: mt(H, igual, p10(4), op('→'), P.pH, igual, n(4)), etq: 'pH', revela: ['0.ph'], nota: 'pH 4: ácida, como dice su nombre.' },
        { tipo: 'numero', pregunta: 'Un jugo de maracuyá tiene pH 3. ¿Cuántos mol/L de H⁺ tiene? Con decimales.', unidad: 'mol/L', respuesta: 0.001,
          errores: [
            { valor: 0.0001, msg: 'Eso es pH 4. Para pH 3 son tres lugares después de la coma: 0,001.' },
            { valor: 3, msg: 'Ese es el pH. Se pregunta cuánto H⁺ hay: 10⁻³.' },
            { valor: 1000, msg: 'Al revés: 10⁻³ es 1 ÷ 1000, un número pequeño.' },
            { valor: 0.003, msg: 'Es un 1 en el tercer lugar después de la coma: 0,001.' }
          ],
          renglon: mt(P.pH, igual, n(3), op('→'), H, igual, p10(3), igual, n('0,001')), etq: 'Maracuyá', nota: 'De pH a H⁺: el pH dice cuántos lugares después de la coma va el 1.' }
      ]
    },
    {
      id: 'r4', titulo: '¿Cuántas veces más?',
      contexto: 'Dos muestras: la lluvia ácida del reto 3, de pH 4, y el agua de un lago, de pH 6.',
      estado: { vasos: [{ nombre: 'Lluvia', ph: 4 }, { nombre: 'Lago', ph: 6 }], filas: ['ph', 'h', 'tipo'] },
      ocultos: ['0.h', '1.h'],
      luego: { texto: 'Seguir con las ideas clave, parte 3', ir: '#m9-ideas-p3' },
      pasos: [
        { tipo: 'predice', pregunta: '¿Cuál tiene más H⁺?', opciones: [
          { txt: 'La lluvia, de pH 4', ok: true }, { txt: 'El lago: 6 es más que 4' }, { txt: 'Igual: las dos son ácidas' }
        ], explica: 'Menos pH, más H⁺: 10⁻⁴ = 0,0001 es más que 10⁻⁶ = 0,000001. El pH más pequeño es el más ácido.', revela: ['0.h', '1.h'], renglon: mt(p10(4), op('&gt;'), p10(6)), etq: 'Más H⁺' },
        { tipo: 'numero', pregunta: '¿Cuántas veces más H⁺ tiene la lluvia que el lago?', unidad: 'veces', respuesta: 100,
          errores: [
            { valor: 2, msg: 'Esa es la diferencia de pH: 2 puntos. Pero cada punto es 10 veces: dos puntos son 10 · 10.' },
            { valor: 20, msg: 'Cada punto multiplica por 10: 10 · 10, no 10 + 10 ni 2 · 10.' },
            { valor: 1.5, msg: 'Ese resultado divide 6 ÷ 4. La escala no va de uno en uno: va de 10 en 10.' }
          ],
          renglon: mt(n(6), menos, n(4), igual, n(2), pal('puntos'), op('→'), n(10), por, n(10), igual, n(100), P.veces), etq: 'Veces' },
        { tipo: 'numero', pregunta: 'Una sustancia de pH 1, ¿cuántas veces más H⁺ tiene que la lluvia, de pH 4?', unidad: 'veces', respuesta: 1000,
          errores: [
            { valor: 3, msg: 'Esa es la diferencia de pH. Tres puntos: 10 · 10 · 10.' },
            { valor: 30, msg: 'Cada punto multiplica por 10: 10 · 10 · 10.' },
            { valor: 4, msg: 'Ese resultado divide 4 ÷ 1. La escala va de 10 en 10.' }
          ],
          renglon: mt(n(4), menos, n(1), igual, n(3), pal('puntos'), op('→'), n(10), por, n(10), por, n(10), igual, n(1000), P.veces), etq: 'Veces', nota: 'Un punto de pH es 10 veces; dos, 100; tres, 1000.' }
      ]
    },
    {
      id: 'r5', titulo: 'Diluir un ácido',
      contexto: 'El ácido muriático (ácido clorhídrico, HCl) se usa para limpiar baldosas. Una muestra tiene pH 1. Se toman 10 mL y se completan con agua hasta 100 mL: el volumen crece 10 veces.',
      estado: { vasos: [{ nombre: 'Ácido muriático', ph: 1, vol: 10, nivel: 0.1 }], filas: ['ph', 'h', 'vol'] },
      ocultos: [],
      pasos: [
        { tipo: 'predice', pregunta: 'Al completarlo con agua, ¿qué pasa con el pH?', opciones: [
          { txt: 'Sube: se acerca a 7', ok: true }, { txt: 'Baja: hay más líquido' }, { txt: 'Queda igual: el ácido es el mismo' }
        ], cambia: { vasos: [{ nombre: 'Ácido muriático', ph: 2, vol: 100, nivel: 0.4 }], ocultar: ['0.ph', '0.h'] },
          explica: 'El H⁺ es el mismo, repartido en 10 veces más agua: cada litro tiene 10 veces menos H⁺. Menos H⁺, menos ácido: el pH sube.', renglon: 'Volumen: 10 → 100 mL (10 veces)', etq: 'Diluir' },
        { tipo: 'numero', pregunta: '¿Qué pH tiene ahora?', respuesta: 2,
          errores: [
            { valor: 10, msg: 'Ese resultado multiplica el pH por 10. Lo que cambia 10 veces es el H⁺: de 10⁻¹ a 10⁻², y el pH sube 1.' },
            { valor: 0.1, msg: 'Ese resultado divide el pH entre 10. Lo que se divide es el H⁺, y el pH sube 1.' },
            { valor: 1, msg: 'Ese era antes de diluir. Ahora cada litro tiene 10 veces menos H⁺.' },
            { valor: 0, msg: 'Al diluir, un ácido se vuelve menos ácido: el pH sube, no baja.' }
          ],
          renglon: mt(H, op(':'), p10(1), op('→'), p10(2), op('·'), P.pH, op(':'), n(1), op('→'), n(2)), etq: 'pH', revela: ['0.ph', '0.h'] },
        { tipo: 'accion', pide: 'Diluir otra vez 10 veces: de 100 mL a 1000 mL.', boton: 'Diluir 10 veces', cambia: { vasos: [{ nombre: 'Ácido muriático', ph: 3, vol: 1000, nivel: 0.95 }] },
          final: 'pH 3. Cada vez que se diluye 10 veces, el pH sube 1: se va acercando a 7.', renglon: mt(P.pH, op(':'), n(2), op('→'), n(3)), etq: 'Otra vez' }
      ]
    },
    {
      id: 'r6', titulo: 'Diluir una base',
      contexto: 'Un limpiador con amoníaco tiene pH 11. Se diluye 10 veces con agua.',
      estado: { vasos: [{ nombre: 'Limpiador', ph: 11, vol: 50, nivel: 0.1 }], filas: ['ph', 'tipo', 'vol'] },
      ocultos: [],
      pasos: [
        { tipo: 'predice', pregunta: 'Al diluirlo 10 veces, ¿qué pasa con el pH?', opciones: [
          { txt: 'Baja a 10: se acerca a 7', ok: true }, { txt: 'Sube a 12: diluir sube el pH' }, { txt: 'Queda en 11' }
        ], cambia: { vasos: [{ nombre: 'Limpiador', ph: 10, vol: 500, nivel: 0.55 }] },
          explica: 'Diluir acerca el pH a 7 por los dos lados: un ácido sube hacia 7 y una base baja hacia 7. Subir solo pasa con los ácidos.', renglon: mt(P.pH, op(':'), n(11), op('→'), n(10)), etq: 'Diluir' },
        { tipo: 'predice', pregunta: 'Si se sigue diluyendo, con litros y litros de agua, ¿puede llegar a pH 5?', opciones: [
          { txt: 'No: se acerca a 7 sin pasarlo', ok: true }, { txt: 'Sí, si se diluye bastante' }, { txt: 'Sí, pero solo si se calienta' }
        ], cambia: { vasos: [{ nombre: 'Limpiador', ph: 7.2, vol: 50000, nivel: 0.98 }] },
          explica: 'El agua pura tiene pH 7. Mezclar una base con agua nunca la vuelve ácida: lo más que llega es a casi 7.', renglon: 'Con mucha agua: casi 7, nunca menos', etq: 'Mucha agua' }
      ]
    },
    {
      id: 'r7', titulo: 'Las bases y la regla del 14',
      contexto: `Un destapacañerías diluido tiene ${OH} = 0,01 mol/L. Una base suelta OH<sup>−</sup>, y el pOH es el exponente del OH<sup>−</sup>, como el pH lo es del H<sup>+</sup>.`,
      estado: { vasos: [{ nombre: 'Destapacañerías', ph: 12 }], filas: ['oh', 'poh', 'ph', 'tipo'] },
      ocultos: ['0.poh', '0.ph', '0.tipo'],
      pasos: [
        { tipo: 'numero', pregunta: '¿Qué pOH tiene?', respuesta: 2,
          errores: [
            { valor: 12, msg: 'Ese es el pH. Primero el pOH: el exponente del OH⁻.' },
            { valor: 0.01, msg: 'Eso es cuánto OH⁻ hay. El pOH es el exponente: 0,01 = 10⁻².' },
            { valor: -2, msg: 'Como el pH: el exponente, sin el menos.' },
            { valor: 1, msg: 'Se cuentan los lugares después de la coma: 0,01 tiene dos.' }
          ],
          renglon: mt(OH, igual, n('0,01'), igual, p10(2), op('→'), P.pOH, igual, n(2)), etq: 'pOH', revela: '0.poh' },
        { tipo: 'numero', pregunta: '¿Y qué pH tiene? El pH y el pOH siempre suman 14.', respuesta: 12,
          errores: [
            { valor: 2, msg: 'Ese es el pOH. El pH es lo que le falta para llegar a 14.' },
            { valor: 16, msg: 'Ese resultado suma 14 + 2. El pH es 14 − pOH.' },
            { valor: 7, msg: 'Neutro sería con pOH 7. Aquí el pOH es 2.' }
          ],
          renglon: mt(P.pH, igual, n(14), menos, n(2), igual, n(12)), etq: 'pH', revela: ['0.ph', '0.tipo'], nota: 'pH 12: una base fuerte. Con OH⁻ se saca el pOH, y el pH es lo que falta para 14.' }
      ]
    },
    {
      id: 'r8', titulo: 'Neutralizar',
      contexto: `La acidez del estómago es ácido clorhídrico. La leche de magnesia es una base que lo neutraliza: ${M8.ecHtml('2HCl + Mg(OH)2 -> MgCl2 + 2H2O')}`,
      estado: { vasos: [{ nombre: 'Jugo del estómago', ph: 2, nivel: 0.4 }], filas: ['ph', 'tipo'] },
      ocultos: [],
      pasos: [
        { tipo: 'predice', pregunta: '¿Cuáles son los reactivos?', opciones: [
          { txt: 'HCl y Mg(OH)₂', ok: true }, { txt: 'MgCl₂ y H₂O' }, { txt: 'HCl y H₂O' }
        ], explica: 'Los reactivos van a la izquierda de la flecha: lo que reacciona. Aquí, un ácido (HCl) y una base (Mg(OH)₂).', renglon: 'Reactivos: HCl y Mg(OH)₂ (ácido y base)', etq: 'Reactivos' },
        { tipo: 'predice', pregunta: '¿Y los productos?', opciones: [
          { txt: 'MgCl₂ y H₂O: una sal y agua', ok: true }, { txt: 'HCl y Mg(OH)₂' }, { txt: 'Solo agua' }
        ], explica: 'Los productos van a la derecha: lo que se produce. Un ácido con una base dan una sal y agua.', renglon: 'Productos: MgCl₂ y H₂O (sal y agua)', etq: 'Productos' },
        { tipo: 'numero', pregunta: 'Para comprobar que está balanceada: ¿cuántos átomos de hidrógeno hay a la izquierda? En Mg(OH)₂, el 2 de abajo multiplica todo lo del paréntesis.', respuesta: 4,
          errores: [
            { valor: 2, msg: 'Faltan los del Mg(OH)₂: el paréntesis va dos veces, así que trae 2 hidrógenos.' },
            { valor: 3, msg: 'El 2HCl trae 2 hidrógenos, y el Mg(OH)₂ trae otros 2: el 2 de abajo multiplica el OH entero.' },
            { valor: 5, msg: 'En 2HCl hay 2 · 1 = 2 hidrógenos, no 3. Más los 2 del Mg(OH)₂.' }
          ],
          renglon: mt(n(2), por, n(1), mas, n(2), por, n(1), igual, n(4), pal('· a la derecha:'), n(2), por, n(2), igual, n(4)), etq: 'Hidrógenos', nota: 'A la derecha, 2H₂O: 2 · 2 = 4. Cuadra.' },
        { tipo: 'predice', pregunta: 'Se toma la leche de magnesia. ¿Qué pasa con el pH del estómago?', opciones: [
          { txt: 'Sube, hacia 7', ok: true }, { txt: 'Baja: se vuelve más ácido' }, { txt: 'Salta a 10,5, el de la leche de magnesia' }
        ], cambia: { vasos: [{ nombre: 'Jugo del estómago', ph: 5, nivel: 0.5 }] },
          explica: 'Sube, porque la base gasta el ácido: queda menos H⁺. Con la cantidad justa llegaría a 7; con base de más, pasaría de 7. Diluir con agua nunca pasa de 7; neutralizar con una base, sí puede.', renglon: 'Ácido + base → sal + agua · el pH va hacia 7', etq: 'Neutralizar' }
      ]
    }
  ];

  /* ---------- Retos de la curva de calentamiento ----------
     estado: { curvas: [{ c, hasta, nombre? }], y: [min, max, cada],
     tabla?, sinCaja? }. Los pasos son los mismos de la mesa de pH, y
     cambia puede traer hasta (cuánto se dibuja de la primera curva) o
     curvas. Casillas tapadas: tf y te (las guías de los tramos planos)
     y temp (el termómetro). */
  const ACETICO = { t0: -10, tf: 17, te: 118, t1: 140 };
  const SUST_Z = { t0: 10, tf: 30, te: 90, t1: 120, enfria: true };
  const RETOS_CALOR = [
    {
      id: 'c1', titulo: '¿Qué sustancia es?',
      contexto: 'Un sólido desconocido, a −10 °C, se pone en una estufa que da siempre el mismo calor. La gráfica va anotando su temperatura hasta que todo se vuelve gas.',
      estado: { curvas: [{ c: ACETICO, hasta: 0 }], y: [-20, 140, 20], tabla: SUSTANCIAS },
      ocultos: ['tf', 'te', 'temp'],
      pasos: [
        { tipo: 'accion', pide: 'Encender la estufa.', boton: 'Calentar', cambia: { hasta: 1 },
          final: 'La temperatura sube, y sigue siendo sólido.', renglon: 'Sólido: la temperatura sube', etq: 'Tramo 1' },
        { tipo: 'predice', pregunta: 'Empieza a derretirse. Mientras se derrite, ¿qué hace la temperatura?', opciones: [
          { txt: 'Se queda quieta hasta que se derrita todo', ok: true }, { txt: 'Sigue subiendo igual' }, { txt: 'Sube más rápido' }
        ], cambia: { hasta: 2 },
          explica: 'El calor se gasta en separar las partículas, no en calentarlas: por eso el tramo es plano. Mientras dura, hay sólido y líquido juntos.', renglon: 'Tramo plano: se funde', etq: 'Tramo 2' },
        { tipo: 'accion', pide: 'Seguir calentando hasta que todo sea gas.', boton: 'Seguir calentando', cambia: { hasta: 5 },
          final: 'Sube el líquido, se queda plano mientras hierve y después sube el gas.', renglon: 'Líquido → hierve (plano) → gas', etq: 'Tramos 3 a 5' },
        { tipo: 'predice', pregunta: 'Con la gráfica y la tabla, ¿qué sustancia es?', opciones: [
          { txt: 'Ácido acético', ok: true }, { txt: 'Agua' }, { txt: 'Etanol' }, { txt: 'Fenol' }
        ], revela: ['tf', 'te', 'temp'],
          explica: 'Los tramos planos están cerca de 20 °C y cerca de 120 °C: se funde a 17 y hierve a 118, el ácido acético. Las alturas de los tramos planos son la huella de la sustancia.', renglon: 'Planos en 17 °C y 118 °C → ácido acético', etq: 'Sustancia' }
      ]
    },
    {
      id: 'c2', titulo: 'Enfriar un gas',
      contexto: 'Ahora al revés: un gas de la sustancia Z, a 120 °C, se enfría poco a poco. Z hierve a 90 °C.',
      estado: { curvas: [{ c: SUST_Z, hasta: 0 }], y: [0, 120, 20] },
      ocultos: ['tf'],
      pasos: [
        { tipo: 'predice', pregunta: 'Al bajar a 90 °C, ¿qué pasa?', opciones: [
          { txt: 'Se condensa: pasa a líquido, y se queda en 90 °C mientras tanto', ok: true }, { txt: 'Se congela' }, { txt: 'Sigue bajando sin detenerse' }
        ], cambia: { hasta: 2 },
          explica: 'Se condensa a la misma temperatura a la que hierve: es la misma frontera, recorrida al revés. Mientras se condensa, la temperatura no baja.', renglon: 'Gas → se condensa a 90 °C (plano)', etq: 'Tramos 1 y 2' },
        { tipo: 'predice', pregunta: 'Al condensarse, ¿qué les pasa a las partículas?', opciones: [
          { txt: 'Se acercan: son las mismas, pero más juntas', ok: true }, { txt: 'Se vuelven más pequeñas' }, { txt: 'Se convierten en otra sustancia' }
        ], explica: 'Las partículas no cambian de tamaño ni de identidad: solo se acercan. Por eso un cambio de estado no es una reacción química: Z sigue siendo Z.', renglon: 'Las partículas se acercan; siguen siendo Z', etq: 'Partículas' },
        { tipo: 'accion', pide: 'Seguir enfriando.', boton: 'Seguir enfriando', cambia: { hasta: 5 },
          final: 'Baja el líquido, se queda plano mientras se solidifica y después baja el sólido.', renglon: 'Líquido → se solidifica (plano) → sólido', etq: 'Tramos 3 a 5' },
        { tipo: 'numero', pregunta: '¿A qué temperatura se solidifica?', unidad: '°C', respuesta: 30,
          errores: [
            { valor: 90, msg: 'Esa es donde se condensa. Se pregunta el segundo tramo plano.' },
            { valor: 10, msg: 'Ahí termina la gráfica. El que importa es el tramo plano.' },
            { valor: 0, msg: 'El agua se solidifica a 0 °C, pero esta es otra sustancia: hay que leer el tramo plano.' }
          ],
          renglon: 'Se solidifica a 30 °C: también se funde a 30 °C', etq: 'Solidifica', revela: 'tf', nota: 'Se funde y se solidifica a la misma temperatura; hierve y se condensa, también.' }
      ]
    },
    {
      id: 'c3', titulo: 'Hervir con más o menos aire encima',
      contexto: 'La curva del agua líquida que se calienta, al nivel del mar, donde hierve a 100 °C. Se compara con lo que pasa en la cima de un nevado y en una olla a presión.',
      estado: { curvas: [{ c: { t0: 20, te: 100, t1: 110, soloLiquido: true }, nombre: 'Nivel del mar' }], y: [0, 140, 20], sinCaja: true },
      ocultos: [],
      pasos: [
        { tipo: 'predice', pregunta: 'En la cima de un nevado hay menos aire encima: menos presión. ¿A qué temperatura hierve el agua allá?', opciones: [
          { txt: 'A menos de 100 °C', ok: true }, { txt: 'A más de 100 °C: allá hace frío' }, { txt: 'A 100 °C: el agua siempre hierve a 100' }
        ], cambia: { curvas: [{ c: { t0: 20, te: 100, t1: 110, soloLiquido: true }, nombre: 'Nivel del mar' }, { c: { t0: 20, te: 83, t1: 93, soloLiquido: true }, nombre: 'Nevado' }] },
          explica: 'Con menos aire empujando encima, a las partículas les cuesta menos escaparse: hierve antes, a unos 83 °C. Por eso allá la comida tarda más en cocinarse: el agua no pasa de 83.', renglon: 'Menos presión → hierve a menos de 100 °C', etq: 'Nevado' },
        { tipo: 'predice', pregunta: 'Una olla a presión encierra el vapor y aumenta la presión. ¿A qué temperatura hierve el agua adentro?', opciones: [
          { txt: 'A más de 100 °C: por eso cocina más rápido', ok: true }, { txt: 'A menos de 100 °C' }, { txt: 'No hierve nunca' }
        ], cambia: { curvas: [{ c: { t0: 20, te: 100, t1: 110, soloLiquido: true }, nombre: 'Nivel del mar' }, { c: { t0: 20, te: 83, t1: 93, soloLiquido: true }, nombre: 'Nevado' }, { c: { t0: 20, te: 120, t1: 130, soloLiquido: true }, nombre: 'Olla a presión' }] },
          explica: 'Más presión, más le cuesta escaparse: hierve a unos 120 °C. Más caliente el agua, más rápido se cocina.', renglon: 'Más presión → hierve a más de 100 °C', etq: 'Olla' }
      ]
    }
  ];

  /* ---------- Práctica ----------
     De lo básico a lo tipo examen, cada vez con menos ayuda. Básico e
     intermedio, sin calculadora y con la mesa a mano; tipo examen y
     retos, con calculadora, sin herramienta y con pistas de qué pensar,
     que se abren después del primer intento. Las opciones del tipo
     examen traen «porque», como en el ICFES: hay que cazar la razón
     falsa. */
  const mesa = (cual, problema) => ({ boton: cual === 'ph' ? 'Repasar en la mesa de pH' : 'Repasar en la curva de calentamiento', icono: cual === 'ph' ? 'matraz' : 'termometro', mesa: cual, problema });
  const opc = lista => ({ opciones: lista, opcionesPlano: lista.map(t => t.replace(/<[^>]+>/g, '')) });
  const EJERCICIOS = [
    // ----- Básico -----
    {
      id: 'e1', nivel: 'basico', tema: 'escala', tipo: 'opciones', correcta: 0,
      enunciado: 'Una muestra de leche tiene pH 6,5. ¿Cómo es?',
      plano: 'Una muestra de leche tiene pH 6,5. ¿Cómo es?',
      ...opc(['Ligeramente ácida', 'Neutra', 'Ligeramente básica', 'Muy ácida']),
      porQue: {
        1: 'Neutra sería con pH 7 exacto. 6,5 está por debajo.',
        2: 'Básica sería por encima de 7.',
        3: 'Está por debajo de 7, pero muy cerca: es un ácido muy suave. Muy ácido sería cerca de 0.'
      },
      pistas: ['¿Está por debajo o por encima de 7? ¿Lejos o cerca?'],
      solucion: ['6,5 es menor que 7: ácida.', 'Está muy cerca de 7: apenas ácida.'],
      herramienta: mesa('ph', 'r1')
    },
    {
      id: 'e2', nivel: 'basico', tema: 'indicadores', tipo: 'opciones', correcta: 0,
      enunciado: 'Una gota de un líquido limpiador cae sobre un papel tornasol rojo, y el papel se pone azul. ¿Qué se puede decir del limpiador?',
      plano: 'Una gota de un líquido limpiador cae sobre un papel tornasol rojo, y el papel se pone azul. ¿Qué se puede decir del limpiador?',
      ...opc(['Es básico', 'Es ácido', 'Es neutro', 'Tiene pH 7 exacto']),
      porQue: {
        1: 'Un ácido deja rojo el tornasol. Azul es de base.',
        2: 'Con un líquido neutro, el tornasol no cambia de color.',
        3: 'pH 7 es neutro, y el tornasol no cambiaría. Además, el tornasol no da el número: solo dice si es ácido o básico.'
      },
      pistas: ['El tornasol: rojo en ácido, azul en base.'],
      solucion: ['El papel se puso azul: el limpiador es básico.', 'El tornasol no dice cuánto: para eso hace falta un pHmetro.'],
      herramienta: mesa('ph', 'r2')
    },
    {
      id: 'e3', nivel: 'basico', tema: 'escala', tipo: 'opciones', correcta: 0,
      enunciado: '¿Cuál de estas es la más ácida?',
      plano: '¿Cuál de estas es la más ácida? Jugo gástrico, pH 1,5; yogur, pH 4,5; agua lluvia, pH 5,6; bicarbonato disuelto, pH 8,5.',
      ...opc(['Jugo gástrico, pH 1,5', 'Yogur, pH 4,5', 'Agua lluvia, pH 5,6', 'Bicarbonato disuelto, pH 8,5']),
      porQue: {
        1: 'Es ácido, pero 4,5 está más cerca de 7 que 1,5.',
        2: 'Es ácida, pero suave: 5,6 está cerca de 7.',
        3: 'El bicarbonato tiene el número más grande, pero eso lo hace básico, no ácido. Más pH es menos ácido.'
      },
      pistas: ['Ácido es por debajo de 7. ¿Cuál está más lejos de 7?'],
      solucion: ['Cuanto más bajo el pH, más ácido.', 'El jugo gástrico, de pH 1,5, es el más ácido.'],
      herramienta: mesa('ph', 'r1')
    },
    {
      id: 'e4', nivel: 'basico', tema: 'estados', tipo: 'opciones', correcta: 0,
      enunciado: 'Las bolitas de naftalina del armario se van achicando con los meses, sin dejar ningún líquido: pasan directo de sólido a gas. ¿Cómo se llama ese cambio?',
      plano: 'Las bolitas de naftalina del armario se van achicando con los meses, sin dejar ningún líquido: pasan directo de sólido a gas. ¿Cómo se llama ese cambio?',
      ...opc(['Sublimación', 'Evaporación', 'Fusión', 'Condensación']),
      porQue: {
        1: 'La evaporación es de líquido a gas. Aquí no hay líquido.',
        2: 'La fusión es de sólido a líquido: dejaría un charco.',
        3: 'La condensación es de gas a líquido, al revés.'
      },
      pistas: ['¿De qué estado a qué estado pasa, sin pasar por el líquido?'],
      solucion: ['De sólido a gas, sin pasar por líquido: sublimación.'],
      herramienta: mesa('calor', 'c2')
    },
    // ----- Intermedio -----
    {
      id: 'e5', nivel: 'intermedio', tema: 'potencias', tipo: 'numero', respuesta: 5,
      enunciado: `El agua de un pantano tiene ${H} = 0,00001 mol/L. ¿Qué pH tiene?`,
      plano: 'El agua de un pantano tiene [H⁺] = 0,00001 mol/L. ¿Qué pH tiene?',
      errores: [
        { valor: 4, msg: 'Ese resultado cuenta los ceros. Se cuentan los lugares después de la coma: 0,00001 tiene cinco.' },
        { valor: -5, msg: 'El pH es el exponente, sin el menos.' },
        { valor: 0.00001, msg: 'Eso es cuánto H⁺ hay. El pH es el exponente de esa potencia de 10.' }
      ],
      pistas: ['Escribirlo como potencia de 10: ¿cuántos lugares después de la coma va el 1?'],
      solucion: [mt(n('0,00001'), igual, p10(5)), 'El pH es el exponente sin el menos: pH 5.'],
      herramienta: mesa('ph', 'r3')
    },
    {
      id: 'e6', nivel: 'intermedio', tema: 'veces', tipo: 'numero', respuesta: 1000, unidad: 'veces',
      enunciado: 'El jugo de toronja tiene pH 3 y el de zanahoria, pH 6. ¿Cuántas veces más H⁺ tiene el jugo de toronja?',
      plano: 'El jugo de toronja tiene pH 3 y el de zanahoria, pH 6. ¿Cuántas veces más H⁺ tiene el jugo de toronja?',
      errores: [
        { valor: 3, msg: 'Esa es la diferencia de pH: 3 puntos. Cada punto es 10 veces.' },
        { valor: 2, msg: 'Ese resultado divide 6 ÷ 3. La escala va de 10 en 10.' },
        { valor: 30, msg: 'Cada punto multiplica por 10: 10 · 10 · 10.' },
        { valor: 100, msg: 'Eso serían dos puntos. De 3 a 6 hay tres.' }
      ],
      pistas: ['¿Cuántos puntos de pH hay entre los dos?', 'Cada punto es 10 veces.'],
      solucion: ['De 3 a 6 hay 3 puntos.', mt(n(10), por, n(10), por, n(10), igual, n(1000), P.veces)],
      herramienta: mesa('ph', 'r4')
    },
    {
      id: 'e7', nivel: 'intermedio', tema: 'diluir', tipo: 'numero', respuesta: 4,
      enunciado: 'Una solución de un ácido tiene pH 2. Se diluye con agua hasta 100 veces su volumen. ¿Qué pH queda?',
      plano: 'Una solución de un ácido tiene pH 2. Se diluye con agua hasta 100 veces su volumen. ¿Qué pH queda?',
      errores: [
        { valor: 3, msg: 'Eso sería diluir 10 veces. 100 veces son 10 · 10: dos veces 10.' },
        { valor: 200, msg: 'Ese resultado multiplica el pH. Lo que se divide entre 100 es el H⁺.' },
        { valor: 0.02, msg: 'Ese resultado divide el pH. El pH sube 1 por cada 10 veces.' },
        { valor: 102, msg: 'Al diluir, un ácido se acerca a 7: no puede pasar de 7.' }
      ],
      pistas: ['Cada vez que se diluye 10 veces, el pH sube 1.', '¿Cuántas veces 10 hay en 100?'],
      solucion: ['100 veces son 10 · 10: dos veces 10.', mt(P.pH, op(':'), n(2), op('→'), n(3), op('→'), n(4))],
      herramienta: mesa('ph', 'r5')
    },
    {
      id: 'e8', nivel: 'intermedio', tema: 'curva', tipo: 'opciones', correcta: 0,
      enunciado: `
        <p>Se calienta un sólido en una estufa que da siempre el mismo calor, y se anota la temperatura cada minuto:</p>
        <div class="tabla-envoltura"><table class="tabla m9-tabla-ej">
          <thead><tr><th scope="col">Minuto</th><th scope="col">0</th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th><th scope="col">5</th><th scope="col">6</th><th scope="col">7</th></tr></thead>
          <tbody><tr><th scope="row">Temperatura</th><td>20 °C</td><td>35 °C</td><td>50 °C</td><td>50 °C</td><td>50 °C</td><td>50 °C</td><td>65 °C</td><td>80 °C</td></tr></tbody>
        </table></div>
        <p>¿Qué pasa entre los minutos 2 y 5?</p>`,
      plano: 'Se calienta un sólido en una estufa que da siempre el mismo calor, y se anota la temperatura cada minuto: 20, 35, 50, 50, 50, 50, 65 y 80 °C. ¿Qué pasa entre los minutos 2 y 5?',
      ...opc(['Se está fundiendo: hay sólido y líquido juntos', 'La estufa se apagó', 'Ya es gas', 'Se está enfriando']),
      porQue: {
        1: 'La estufa da siempre el mismo calor: lo dice el enunciado. Y después vuelve a subir.',
        2: 'Era sólido, y es el primer tramo plano: se está fundiendo. El gas vendría después del segundo tramo plano.',
        3: 'No baja: se queda quieta.'
      },
      pistas: ['¿Qué significa un tramo plano en una curva de calentamiento?'],
      solucion: ['La temperatura se queda en 50 °C mientras la estufa sigue dando calor: es un cambio de estado.', 'Era sólido: se está fundiendo, y se funde a 50 °C.'],
      herramienta: mesa('calor', 'c1')
    },
    // ----- Tipo examen -----
    {
      id: 'e9', nivel: 'examen', tema: 'poh', tipo: 'numero', respuesta: 10,
      enunciado: `Una solución de soda cáustica tiene ${OH} = ${p10(4)} mol/L. ¿Qué pH tiene?`,
      plano: 'Una solución de soda cáustica tiene [OH⁻] = 10⁻⁴ mol/L. ¿Qué pH tiene?',
      errores: [
        { valor: 4, msg: 'Ese es el pOH. El pH es lo que le falta para llegar a 14.' },
        { valor: 18, msg: 'Ese resultado suma 14 + 4. El pH es 14 − pOH.' },
        { valor: -4, msg: 'El exponente va sin el menos, y es el del OH⁻: el pOH.' }
      ],
      pistas: ['Con OH⁻ se saca primero el pOH.', 'El pH y el pOH suman 14.'],
      solucion: [mt(OH, igual, p10(4), op('→'), P.pOH, igual, n(4)), mt(P.pH, igual, n(14), menos, n(4), igual, n(10)), 'pH 10: básica, como corresponde a la soda cáustica.']
    },
    {
      id: 'e10', nivel: 'examen', tema: 'neutralizar', tipo: 'opciones', correcta: 0,
      enunciado: 'Un agricultor tiene un suelo ácido, de pH 5. Para mejorarlo le echa cal (hidróxido de calcio, una base). ¿Qué le pasa al pH del suelo?',
      plano: 'Un agricultor tiene un suelo ácido, de pH 5. Para mejorarlo le echa cal (hidróxido de calcio, una base). ¿Qué le pasa al pH del suelo?',
      ...opc(['Sube hacia 7, porque la base neutraliza el ácido del suelo.', 'Baja, porque las bases bajan el pH.', 'Sube hasta 14, porque toda la acidez se vuelve básica.', 'Queda igual, porque la cal es un sólido y no reacciona.']),
      porQue: {
        1: 'Al revés: una base sube el pH. Lo que baja el pH es un ácido.',
        2: 'La conclusión «sube» va bien, pero la razón no: la base se gasta con el ácido y el pH va hacia 7. Para llegar a 14 haría falta una base muy fuerte, y de más.',
        3: 'La cal sí reacciona con el ácido del suelo: por eso se usa.'
      },
      pistas: ['¿Qué pasa cuando un ácido se encuentra con una base?', 'Cada opción trae un «porque»: también hay que revisarlo.'],
      solucion: ['Ácido + base → sal + agua: la cal neutraliza el ácido.', 'Queda menos H⁺: el pH sube, hacia 7.']
    },
    {
      id: 'e11', nivel: 'examen', tema: 'neutralizar', tipo: 'opciones', correcta: 0,
      enunciado: `En un laboratorio se neutraliza ácido sulfúrico con hidróxido de potasio: ${M8.ecHtml('H2SO4 + 2KOH -> K2SO4 + 2H2O')} ¿Qué afirmación es correcta?`,
      plano: 'En un laboratorio se neutraliza ácido sulfúrico con hidróxido de potasio: H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O. ¿Qué afirmación es correcta?',
      ...opc([
        'Los reactivos son un ácido y una base, y los productos, una sal y agua.',
        'Los productos son H₂SO₄ y KOH, porque están antes de la flecha.',
        'Está mal balanceada, porque hay 2 KOH y un solo H₂SO₄.',
        'El agua es un reactivo, porque toda neutralización empieza con agua.'
      ]),
      porQue: {
        1: 'Lo que está antes de la flecha son los reactivos: lo que reacciona. Los productos van después.',
        2: 'Cuadran los átomos, no las moléculas. Contando: 4 H, 1 S, 6 O y 2 K a cada lado. Está balanceada.',
        3: 'El agua está a la derecha: es un producto. Se forma al neutralizar.'
      },
      pistas: ['¿Qué va a la izquierda de la flecha y qué a la derecha?', 'Para saber si está balanceada, se cuentan los átomos, no las moléculas.'],
      solucion: ['Reactivos (izquierda): H₂SO₄, un ácido, y KOH, una base.', 'Productos (derecha): K₂SO₄, una sal, y H₂O, agua.', 'Átomos: H 2 + 2 = 4 y 2 · 2 = 4; K 2 y 2; S 1 y 1; O 4 + 2 = 6 y 4 + 2 = 6. Está balanceada.']
    },
    {
      id: 'e12', nivel: 'examen', tema: 'particulas', tipo: 'opciones', correcta: 0,
      enunciado: 'Una olla con agua hierve, y el vapor llena la cocina. Comparado con el agua líquida de la que salió, el vapor…',
      plano: 'Una olla con agua hierve, y el vapor llena la cocina. Comparado con el agua líquida de la que salió, el vapor…',
      ...opc([
        'ocupa mucho más espacio con la misma masa, porque sus partículas están más separadas.',
        'pesa menos, porque al hervir se pierden partículas.',
        'tiene partículas más grandes, porque el calor las hincha.',
        'es otra sustancia, porque hervir es una reacción química.'
      ]),
      porQue: {
        1: 'Las partículas no se pierden: las mismas que salieron del líquido están en el vapor. La masa es la misma.',
        2: 'Las partículas no cambian de tamaño: lo que cambia es la distancia entre ellas.',
        3: 'Hervir es un cambio de estado: las moléculas siguen siendo H₂O. No hay reacción.'
      },
      pistas: ['Al hervir, ¿cambian las partículas o la distancia entre ellas?'],
      solucion: ['Las mismas moléculas de H₂O, con la misma masa, pero muy separadas.', 'Por eso el vapor ocupa mucho más espacio: es mucho menos denso.']
    },
    {
      id: 'e13', nivel: 'examen', tema: 'presion', tipo: 'opciones', correcta: 0,
      enunciado: 'A 10 000 m de altura, donde vuelan los aviones, la presión del aire es más o menos la cuarta parte que al nivel del mar. Si en una cámara con esa presión se calentara agua, ¿cómo herviría?',
      plano: 'A 10 000 m de altura, donde vuelan los aviones, la presión del aire es más o menos la cuarta parte que al nivel del mar. Si en una cámara con esa presión se calentara agua, ¿cómo herviría?',
      ...opc([
        'A menos de 100 °C, porque hay menos presión del aire encima.',
        'A más de 100 °C, porque a esa altura hace mucho frío.',
        'A 100 °C, porque el agua siempre hierve a la misma temperatura.',
        'A menos de 100 °C, porque a esa altura hay menos gravedad.'
      ]),
      porQue: {
        1: 'El frío de afuera no cambia el punto de ebullición: lo cambia la presión. Y con menos presión, hierve antes.',
        2: 'Hierve a 100 °C solo al nivel del mar. Con otra presión, hierve a otra temperatura.',
        3: 'La conclusión va bien, pero la razón no: lo que importa es la presión del aire, no la gravedad.'
      },
      pistas: ['¿De qué depende la temperatura a la que hierve el agua?', 'Revisar también el «porque».'],
      solucion: ['Con menos aire empujando encima, a las partículas les cuesta menos escaparse.', 'Hierve a menos de 100 °C (a esa presión, a unos 65 °C).']
    },
    // ----- Retos -----
    {
      id: 'e14', nivel: 'reto', tema: 'calculadora', tipo: 'numero', respuesta: 3.5, tolerancia: 0.02,
      enunciado: `Un jugo de piña tiene ${H} = 3 · ${p10(4)} mol/L. Con la calculadora, ¿qué pH tiene? Con un decimal.`,
      plano: 'Un jugo de piña tiene [H⁺] = 3 · 10⁻⁴ mol/L. Con la calculadora, ¿qué pH tiene? Con un decimal.',
      errores: [
        { valor: 4, msg: 'Ese sería con 1 · 10⁻⁴. El 3 trae más H⁺: el pH queda un poco por debajo de 4, entre 3 y 4.' },
        { valor: -3.5, msg: 'El pH es −log: el menos de adelante lo vuelve positivo.' },
        { valor: 3, msg: 'Ese sería con 1 · 10⁻³. Aquí queda entre 3 y 4.' },
        { valor: 12, msg: 'Ese resultado multiplica 3 · 4. Hay que usar la tecla log.' }
      ],
      pistas: ['pH = −log [H⁺]. En la calculadora: (−) log ( 3 ×10ˣ (−) 4 ) =', 'Antes de calcular: 3 · 10⁻⁴ está entre 10⁻⁴ y 10⁻³, así que el pH queda entre 3 y 4.'],
      solucion: [`${mt(P.pH, igual, op('−'), pal('log'), op('('), n(3), por, p10(4), op(')'))} ≈ 3,5`, 'Comprobación: queda entre 3 y 4, como se esperaba.']
    },
    {
      id: 'e15', nivel: 'reto', tema: 'indicadores', tipo: 'opciones', correcta: 0,
      enunciado: `
        <p>La tabla dice el color de dos indicadores según el pH.</p>
        <div class="tabla-envoltura"><table class="tabla m9-tabla-ej">
          <thead><tr><th scope="col">Indicador</th><th scope="col">Por debajo</th><th scope="col">En el medio</th><th scope="col">Por encima</th></tr></thead>
          <tbody>
            <tr><th scope="row">Naranja de metilo</th><td>rojo (menor que 3,1)</td><td>naranja</td><td>amarillo (mayor que 4,4)</td></tr>
            <tr><th scope="row">Azul de bromotimol</th><td>amarillo (menor que 6)</td><td>verde</td><td>azul (mayor que 7,6)</td></tr>
          </tbody>
        </table></div>
        <p>Una muestra pone amarillo el naranja de metilo y verde el azul de bromotimol. ¿Entre qué valores está su pH?</p>`,
      plano: 'Naranja de metilo: rojo por debajo de 3,1, naranja en el medio, amarillo por encima de 4,4. Azul de bromotimol: amarillo por debajo de 6, verde en el medio, azul por encima de 7,6. Una muestra pone amarillo el naranja de metilo y verde el azul de bromotimol. ¿Entre qué valores está su pH?',
      ...opc(['Entre 6 y 7,6', 'Mayor que 4,4, sin poder decir más', 'Entre 4,4 y 6', 'Menor que 3,1']),
      porQue: {
        1: 'Eso dice solo el primero. El segundo recorta más.',
        2: 'Con pH entre 4,4 y 6, el azul de bromotimol estaría amarillo, no verde.',
        3: 'Menor que 3,1 pondría rojo el naranja de metilo.'
      },
      pistas: ['¿Qué rango dice cada indicador por separado?', 'El pH tiene que cumplir los dos a la vez.'],
      solucion: ['Naranja de metilo amarillo: mayor que 4,4.', 'Azul de bromotimol verde: entre 6 y 7,6.', 'Los dos a la vez: entre 6 y 7,6.']
    }
  ];

  const NIVELES = { basico: 'Básico', intermedio: 'Intermedio', examen: 'Tipo examen', reto: 'Reto' };
  const TEMAS = {
    escala: 'La escala del pH', indicadores: 'Los indicadores', estados: 'Los cambios de estado', potencias: 'El pH y las potencias de 10',
    veces: 'Cuántas veces más ácido', diluir: 'Diluir', curva: 'La curva de calentamiento', poh: 'Las bases y la regla del 14',
    neutralizar: 'Neutralizar', particulas: 'Las partículas', presion: 'Hervir y la presión', calculadora: 'El pH con calculadora'
  };

  /* ---------- Plan de la clase (lo ve el estudiante en la cabecera del módulo) ---------- */
  const PLAN_CLASE = [
    ['5 min', 'Tres cosas de cabeza, en el papel: unas flechas, una reacción y una concentración.'],
    ['8 min', 'Ideas clave, parte 1: tres apuestas, la escala del pH y los indicadores.'],
    ['6 min', 'La mesa de pH: retos 1 y 2.'],
    ['6 min', 'Ideas clave, parte 2: el pH y las potencias de 10.'],
    ['5 min', 'La mesa de pH: retos 3 y 4.'],
    ['6 min', 'Ideas clave, parte 3: diluir, las bases y neutralizar.'],
    ['7 min', 'La mesa de pH: retos 5 a 8.'],
    ['6 min', 'Ideas clave, parte 4: los estados de la materia y la curva de calentamiento.'],
    ['5 min', 'La curva de calentamiento: retos 1 a 3.'],
    ['20 min', 'Cinco preguntas reales de cuadernillos del ICFES, con cronómetro.'],
    ['6 min', 'Revisión y cierre: ¿cuál apuesta cambió? De tarea: la práctica.']
  ];

  MA.M9 = {
    P, H, OH, p10, p10Plano, dec, tipo, pal,
    lampara, escala, vaso, figVasos, particulas, caja, figEstados, cambiosEstado, tramos, recorrido, curvaCalor, NOMBRE_ESTADO,
    INDICADORES, SUSTANCIAS, RETOS_PH, RETOS_CALOR, EJERCICIOS, NIVELES, TEMAS, PLAN_CLASE
  };
})();
