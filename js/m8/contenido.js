/* =====================================================================
   Módulo 8 · contenido (estequiometría II: la reacción química)
   ---------------------------------------------------------------------
   - Fórmulas y ecuaciones: ec('2H2 + O2 -> 2H2O') arma una ecuación;
     ecHtml y ecPlano la escriben, contar() da los átomos de cada lado y
     balanceada() dice si cuadran.
   - Dibujos: cada sustancia de ESP dice dónde va cada átomo de su
     molécula, y cada átomo lleva su letra adentro, para no depender del
     color. Con eso se dibujan una ecuación (una columna de moléculas por
     sustancia), un recipiente con moléculas, las recetas armadas antes y
     después de reaccionar (con moléculas o con paquetes de un mol), los
     sánduches, el paracaidista del diagrama de cabeza y la sal de frutas
     en la balanza.
   - Código de color: azul = el número de adelante (cuántas veces va la
     fórmula: moléculas, o átomos y unidades cuando hay un metal, como
     en Mg y MgO) y ámbar = el de abajo (cuenta átomos dentro de cada
     una); violeta = un mol, como en el módulo 7.
   - El oxígeno, el hidrógeno y el nitrógeno van con apellido cuando se
     puede confundir: «gas oxígeno, O₂, 32 g», no «oxígeno, 32 g». Los átomos: hidrógeno gris claro y
     pequeño, oxígeno azul, carbono oscuro, nitrógeno violeta, azufre
     ámbar y los metales gris medio.
   - RETOS_REACCIONES: la mesa de reacciones (ids: m8.reacciones.*).
   - EJERCICIOS: práctica (ids: m8.prac.*). Todo es de autoría propia, y
     ninguno repite una situación ni unos números de las diapositivas o
     de la mesa: si ya los vio en clase, respondería de memoria. Las
     preguntas del ICFES se muestran en clase desde los cuadernillos, y
     aquí no se usan sus reacciones.
   Los ids de retos y ejercicios no se cambian: el avance se guarda con
   ellos en el navegador.
   ===================================================================== */
(function () {
  'use strict';
  const MA = window.MA;
  const { n, op, fr, mt, q } = MA.f;
  const M5 = MA.M5;
  const por = op('·'), igual = op('='), mas = op('+'), menos = op('−'), entre = op('÷');

  /* ---------- Palabras dentro de las fórmulas (en letra normal, no como variables) ---------- */
  const pal = t => `<span class="m8-pal">${t}</span>`;
  const P = {
    moles: pal('moles'), gramos: pal('gramos'), masaMolar: pal('masa molar'), recetas: pal('recetas'),
    adelante: pal('número de adelante'), hay: pal('lo que hay'), usa: pal('lo que se usa'), sobra: pal('sobra')
  };

  /* ---------- Fórmulas y ecuaciones ----------
     Una fórmula se escribe con números normales ('C2H6O') y se muestra
     con el de abajo como subíndice. Una ecuación es
     { izq: [['H2', 2], ['O2', 1]], der: [['H2O', 2]] }: cada sustancia
     con su número de adelante. */
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  function piezas(f) {
    const r = [];
    f.replace(/([A-Z][a-z]?)(\d*)/g, (m, el, k) => { r.push([el, k ? Number(k) : 1]); return m; });
    return r;
  }
  const fHtml = f => f.replace(/(\d+)/g, '<sub>$1</sub>');
  const fPlano = f => f.replace(/\d/g, d => SUB[d]);
  const fx = f => `<span class="m8-f">${fHtml(f)}</span>`;
  const term = (f, c = 1) => `<span class="m8-term">${c !== 1 ? `<b class="m8-coef">${c}</b>` : ''}${fx(f)}</span>`;
  const termPlano = (f, c = 1) => (c !== 1 ? c : '') + fPlano(f);

  function ec(texto) {
    const lado = s => s.split('+').map(t => {
      const m = t.trim().match(/^(\d*)\s*(\S+)$/);
      return [m[2], m[1] ? Number(m[1]) : 1];
    });
    const [a, b] = texto.split('->');
    return { izq: lado(a), der: lado(b) };
  }
  const aEc = e => (typeof e === 'string' ? ec(e) : e);
  const ladoHtml = l => l.map(([f, c]) => term(f, c)).join('<span class="m8-mas">+</span>');
  const ecHtml = e => { e = aEc(e); return `<span class="m8-ec">${ladoHtml(e.izq)}<span class="m8-flecha">→</span>${ladoHtml(e.der)}</span>`; };
  const ecPlano = e => { e = aEc(e); return [e.izq, e.der].map(l => l.map(([f, c]) => termPlano(f, c)).join(' + ')).join(' → '); };

  // Los átomos de cada elemento a cada lado, en el orden en que aparecen
  function contar(e) {
    e = aEc(e);
    const izq = {}, der = {}, orden = [];
    const sumar = (dest, l) => l.forEach(([f, c]) => piezas(f).forEach(([el, k]) => {
      if (!orden.includes(el)) orden.push(el);
      dest[el] = (dest[el] || 0) + k * c;
    }));
    sumar(izq, e.izq);
    sumar(der, e.der);
    orden.forEach(el => { izq[el] = izq[el] || 0; der[el] = der[el] || 0; });
    return { izq, der, orden };
  }
  const balanceada = e => { const k = contar(e); return k.orden.every(el => k.izq[el] === k.der[el]); };
  const coefs = e => [...e.izq, ...e.der].map(([, c]) => c);
  const conCoefs = (e, cs) => { let i = 0; const m = l => l.map(([f]) => [f, cs[i++]]); return { izq: m(e.izq), der: m(e.der) }; };
  const coefDe = (e, f) => { const t = [...e.izq, ...e.der].find(([g]) => g === f); return t ? t[1] : 0; };
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const simplificada = cs => cs.reduce((a, b) => mcd(a, b)) === 1;
  // Las casillas del conteo, para taparlas: izq.O, der.O…
  const conteoOculto = e => contar(e).orden.flatMap(el => ['izq.' + el, 'der.' + el]);

  const ELEMENTOS = {
    H: 'Hidrógeno', C: 'Carbono', N: 'Nitrógeno', O: 'Oxígeno', S: 'Azufre', Mg: 'Magnesio', Fe: 'Hierro',
    Na: 'Sodio', Cl: 'Cloro', Ca: 'Calcio', Cu: 'Cobre'
  };
  // Con un metal no hay moléculas: Mg es un átomo suelto y MgO, una unidad
  const METALES = ['Mg', 'Fe', 'Na', 'Ca', 'Cu'];

  /* ---------- Átomos y moléculas ----------
     ESP: cada átomo de la molécula con su lugar (x, y), en el orden en
     que se dibuja: los de afuera primero y el del centro encima. */
  const RADIO = { H: 6, C: 8.5, N: 8.5, O: 9, S: 10, Mg: 10.5, Fe: 10.5 };
  const ESP = {
    H2: [['H', -5.5, 0], ['H', 5.5, 0]],
    O2: [['O', -8, 0], ['O', 8, 0]],
    O4: [['O', -24, 0], ['O', -8, 0], ['O', 8, 0], ['O', 24, 0]],
    N2: [['N', -7.5, 0], ['N', 7.5, 0]],
    H2O: [['H', -11, 7], ['H', 11, 7], ['O', 0, -1]],
    H2O2: [['H', -20, 6], ['H', 20, 6], ['O', -7, -1], ['O', 7, -1]],
    CO2: [['O', -16, 0], ['O', 16, 0], ['C', 0, 0]],
    CO: [['O', 8, 0], ['C', -8, 0]],
    CH4: [['H', -11, -8], ['H', 11, -8], ['H', -11, 8], ['H', 11, 8], ['C', 0, 0]],
    NH3: [['H', -12, 6], ['H', 12, 6], ['H', 0, 13], ['N', 0, -1]],
    NO2: [['O', -15, 6], ['O', 15, 6], ['N', 0, -2]],
    SO2: [['O', -16, 6], ['O', 16, 6], ['S', 0, -2]],
    SO3: [['O', -17, 7], ['O', 17, 7], ['O', 0, -16], ['S', 0, 1]],
    C3H8: [['H', -27, 0], ['H', -15, -12], ['H', -15, 12], ['H', 0, -12], ['H', 0, 12], ['H', 27, 0], ['H', 15, -12], ['H', 15, 12], ['C', -15, 0], ['C', 0, 0], ['C', 15, 0]],
    C2H6O: [['H', -26, 0], ['H', -14, -12], ['H', -14, 12], ['H', 1, -12], ['H', 1, 12], ['H', 27, 5], ['C', -14, 0], ['C', 1, 0], ['O', 16, -3]],
    C: [['C', 0, 0]],
    Mg: [['Mg', 0, 0]],
    Fe: [['Fe', 0, 0]],
    S: [['S', 0, 0]],
    MgO: [['O', 10, 0], ['Mg', -9, 0]],
    FeS: [['S', 10, 0], ['Fe', -9, 0]],
    Fe2O3: [['O', -27, 5], ['O', 0, 5], ['O', 27, 5], ['Fe', -14, -4], ['Fe', 14, -4]]
  };
  function atomo(el, x, y) {
    const r = RADIO[el] || 9, fs = (el.length > 1 ? 0.92 : 1.12) * r;
    return `<g class="m8-at m8-at-${el}"><circle cx="${x}" cy="${y}" r="${r}"/><text x="${x}" y="${(y + fs * 0.35).toFixed(1)}" font-size="${fs.toFixed(1)}" text-anchor="middle">${el}</text></g>`;
  }
  // Medidas de una molécula: ancho, alto y centro de lo que ocupa
  function medidas(f) {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    (ESP[f] || [['O', 0, 0]]).forEach(([el, x, y]) => {
      const r = RADIO[el] || 9;
      x0 = Math.min(x0, x - r); x1 = Math.max(x1, x + r);
      y0 = Math.min(y0, y - r); y1 = Math.max(y1, y + r);
    });
    return { w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
  }
  // Una molécula con el centro de lo que ocupa en (x, y)
  function molecula(f, x, y) {
    const m = medidas(f);
    return `<g class="m8-mol" transform="translate(${(x - m.cx).toFixed(1)} ${(y - m.cy).toFixed(1)})">${ESP[f].map(([el, ax, ay]) => atomo(el, ax, ay)).join('')}</g>`;
  }
  // Una fórmula dentro de un svg: el de abajo baja un poco y se achica.
  // resto: el texto que sigue, que vuelve a la línea de base.
  function fSvg(f, c = 1, resto = '') {
    let s = c !== 1 ? `<tspan class="m8-coef">${c}</tspan>` : '', abajo = false;
    f.replace(/([A-Z][a-z]?)|(\d+)/g, (m, el, k) => {
      if (el) { s += `<tspan${abajo ? ' dy="-4"' : ''}>${el}</tspan>`; abajo = false; }
      else { s += `<tspan class="m8-sub" dy="4" font-size="72%">${k}</tspan>`; abajo = true; }
      return m;
    });
    if (resto) s += `<tspan${abajo ? ' dy="-4"' : ''}>${resto}</tspan>`;
    return s;
  }

  /* ---------- Una ecuación dibujada ----------
     Cada sustancia es una columna con tantas moléculas como su número de
     adelante (de a 3 por columna), con la fórmula abajo.
     o: { max: el número más grande que puede tener (así el dibujo no
          cambia de tamaño al balancear), rotulos: paso en que aparecen
          «Reactivos» y «Productos» (true, siempre; 'tapados', guardan su
          lugar sin verse; sin él, no van), tapar: tapa las moléculas con
          «?» }. Devuelve { w, h, svg }. */
  function ecuacionDibujo(e, o = {}) {
    e = aEc(e);
    const FILAS = 3, GAP = 6, MAS = 26, FLECHA = 50, M = 12, ETQ = 28;
    const cols = [];
    let x = M, hMol = 0;
    [e.izq, e.der].forEach((l, li) => {
      l.forEach(([f, c], i) => {
        if (i > 0) x += MAS;
        const m = medidas(f);
        const tope = Math.max(c, o.max || 0);
        const nc = Math.max(1, Math.ceil(tope / FILAS));
        const ancho = Math.max(nc * (m.w + GAP) - GAP, 44);
        cols.push({ f, c, x, ancho, m, lado: li });
        hMol = Math.max(hMol, Math.min(tope, FILAS) * (m.h + GAP) - GAP);
        x += ancho;
      });
      if (li === 0) { cols.finIzq = x; x += FLECHA; }
    });
    const W = x + M, yc = M + hMol / 2, yEtq = M + hMol + 20;
    let s = '';
    cols.forEach((k, i) => {
      const usadas = Math.max(1, Math.ceil(k.c / FILAS)), filas = Math.ceil(k.c / usadas);
      const x0 = k.x + (k.ancho - (usadas * (k.m.w + GAP) - GAP)) / 2;
      const y0 = yc - (filas * (k.m.h + GAP) - GAP) / 2;
      if (o.tapar) s += `<text class="m8-tapa-txt" x="${(k.x + k.ancho / 2).toFixed(1)}" y="${(yc + 8).toFixed(1)}" text-anchor="middle">?</text>`;
      else {
        for (let j = 0; j < k.c; j++) {
          const col = Math.floor(j / filas), fila = j % filas;
          s += molecula(k.f, x0 + col * (k.m.w + GAP) + k.m.w / 2, y0 + fila * (k.m.h + GAP) + k.m.h / 2);
        }
      }
      s += `<text class="m8-etq" x="${(k.x + k.ancho / 2).toFixed(1)}" y="${yEtq}" text-anchor="middle">${fSvg(k.f, k.c)}</text>`;
      const sig = cols[i + 1];
      if (sig && sig.lado === k.lado) s += `<text class="m8-signo" x="${((k.x + k.ancho + sig.x) / 2).toFixed(1)}" y="${(yc + 6).toFixed(1)}" text-anchor="middle">+</text>`;
    });
    const xa = cols.finIzq + 10, xb = cols.finIzq + FLECHA - 10;
    s += `<path class="m8-flecha-svg" d="M${xa} ${yc}H${xb - 8}"/><polygon class="m8-punta" points="${xb},${yc} ${xb - 10},${yc - 5} ${xb - 10},${yc + 5}"/>`;
    let H = yEtq + 12;
    if (o.rotulos) {
      const izq = cols.filter(k => k.lado === 0), der = cols.filter(k => k.lado === 1);
      const centro = l => (l[0].x + l[l.length - 1].x + l[l.length - 1].ancho) / 2;
      const yR = yEtq + 24;
      const marca = o.rotulos === true ? '' : o.rotulos === 'tapados' ? ' m8-sin-ver' : ` d-oculta-svg" data-paso="${o.rotulos}`;
      s += `<g class="m8-rotulos${marca}"><text class="m8-rotulo" x="${centro(izq).toFixed(1)}" y="${yR}" text-anchor="middle">Reactivos</text><text class="m8-rotulo" x="${centro(der).toFixed(1)}" y="${yR}" text-anchor="middle">Productos</text></g>`;
      H = yR + 10;
    }
    return { w: W, h: H, svg: s };
  }
  const figEcuacion = (e, etiqueta, o = {}) => {
    const d = ecuacionDibujo(e, o);
    return `<svg class="m5-fig m8-fig" viewBox="0 0 ${d.w.toFixed(0)} ${d.h.toFixed(0)}" role="img" aria-label="${etiqueta}">${d.svg}</svg>`;
  };

  /* ---------- Un recipiente con moléculas ----------
     tapada: se ve el recipiente con «?», para contar con la fórmula. */
  function recipienteDibujo(f, cuantos, o = {}) {
    const m = medidas(f), porFila = Math.min(cuantos, o.porFila || 3), filas = Math.ceil(cuantos / porFila);
    const GX = 24, GY = 20, PAD = 24;
    const w = Math.max(porFila * m.w + (porFila - 1) * GX + 2 * PAD, 150), h = Math.max(filas * m.h + (filas - 1) * GY + 2 * PAD, 96);
    let s = `<rect class="m8-caja" x="1" y="1" width="${w}" height="${h}" rx="12"/>`;
    if (o.tapada) s += `<rect class="m8-tapa" x="8" y="8" width="${w - 14}" height="${h - 14}" rx="8"/><text class="m8-tapa-txt" x="${w / 2 + 1}" y="${h / 2 + 12}" text-anchor="middle">?</text>`;
    else {
      const x0 = (w - (porFila * m.w + (porFila - 1) * GX)) / 2, y0 = (h - (filas * m.h + (filas - 1) * GY)) / 2;
      for (let k = 0; k < cuantos; k++) {
        const i = k % porFila, j = Math.floor(k / porFila);
        s += molecula(f, 1 + x0 + i * (m.w + GX) + m.w / 2, 1 + y0 + j * (m.h + GY) + m.h / 2);
      }
    }
    return { w: w + 2, h: h + 2, svg: s };
  }

  /* ---------- Las recetas de una reacción ----------
     r: { ec, hay: { fórmula: cuántas o null }, unidad: 'moleculas' | 'moles',
          fase: 'monton' | 'recetas' | 'despues', gramos: { fórmula: g } }
     - monton: una fila por reactivo, sin agrupar. Si todavía no se sabe
       cuántas hay (null), se ve un montón con sus gramos; con 0, «?».
     - recetas: las recetas completas, cada una en un marco, y aparte lo
       que sobra.
     - despues: cada receta ya convertida en productos; lo que sobra,
       igual.
     El tamaño es el mismo en las tres fases, para que nada salte. */
  const PAQ = { w: 60, h: 38 };
  const tam = (f, u) => (u === 'moles' ? { w: PAQ.w, h: PAQ.h } : medidas(f));
  function paquete(f, x, y) {
    return `<g class="m8-paq"><rect x="${(x - PAQ.w / 2).toFixed(1)}" y="${(y - PAQ.h / 2).toFixed(1)}" width="${PAQ.w}" height="${PAQ.h}" rx="6"/>` +
      `<text class="m8-paq-f" x="${x.toFixed(1)}" y="${(y - 1).toFixed(1)}" text-anchor="middle">${fSvg(f)}</text>` +
      `<text class="m8-paq-mol" x="${x.toFixed(1)}" y="${(y + 13).toFixed(1)}" text-anchor="middle">1 mol</text></g>`;
  }
  const pieza = (f, u, x, y) => (u === 'moles' ? paquete(f, x, y) : molecula(f, x, y));
  function montonGramos(x, base, ancho, texto) {
    return `<path class="m8-monton" d="M${x} ${base}Q${x + ancho / 2} ${base - 46} ${x + ancho} ${base}z"/><text class="m8-monton-txt" x="${x + ancho / 2}" y="${base - 6}" text-anchor="middle">${texto}</text>`;
  }
  function cuentaRecetas(r) {
    const e = aEc(r.ec);
    const k = e.izq.map(([f, c]) => (r.hay[f] == null ? Infinity : Math.floor(r.hay[f] / c + 1e-9)));
    const N = Math.min(...k);
    return Number.isFinite(N) ? N : 0;
  }
  function recetasDibujo(r) {
    const e = aEc(r.ec), u = r.unidad || 'moleculas', fase = r.fase || 'monton';
    const GAP = 8, PAD = 10, LBL = 58, POR_FILA = 6, SEP = 14;
    const N = cuentaRecetas(r);
    const tamMax = l => l.reduce((a, [f]) => { const t = tam(f, u); return { w: Math.max(a.w, t.w), h: Math.max(a.h, t.h) }; }, { w: 0, h: 0 });
    const tr = tamMax(e.izq), tp = tamMax(e.der);
    // Montón: una fila por reactivo
    const filaH = Math.max(tr.h, 44) + GAP * 2;
    const maxHay = Math.max(1, ...e.izq.map(([f]) => r.hay[f] || 0), ...e.izq.map(([f]) => r.tope && r.tope[f] || 0));
    const montonW = LBL + Math.min(POR_FILA, maxHay) * (tr.w + GAP) + PAD;
    const filasDe = f => Math.max(1, Math.ceil((Math.max(r.hay[f] || 0, (r.tope && r.tope[f]) || 0)) / POR_FILA));
    const montonH = e.izq.reduce((a, [f]) => a + filasDe(f) * filaH, 0) + PAD;
    // Recetas: columnas con marco
    const altoPila = l => l.reduce((a, [f, c]) => a + c * (tam(f, u).h + GAP), 0) - GAP;
    const colW = Math.max(tr.w, tp.w) + 2 * PAD, colH = Math.max(altoPila(e.izq), altoPila(e.der)) + 2 * PAD;
    const sobra = e.izq.map(([f, c]) => [f, Math.max(0, Math.round(((r.hay[f] || 0) - N * c) * 1000) / 1000)]).filter(([, k]) => k > 0);
    const piezasSobra = sobra.reduce((a, [, k]) => a + Math.ceil(k), 0);
    const porColSobra = Math.max(1, Math.floor((colH - 2 * PAD + GAP) / (tr.h + GAP)));
    const colsSobra = piezasSobra ? Math.ceil(piezasSobra / porColSobra) : 0;
    const sobraW = colsSobra ? colsSobra * (tr.w + GAP) - GAP + 2 * PAD : 0;
    const recW = 4 + Math.max(N, 1) * (colW + SEP) + (sobraW ? sobraW + SEP : 0);
    const recH = 24 + colH + 6;
    const W = Math.max(montonW, recW, r.ancho || 0), H = Math.max(montonH, recH, r.alto || 0);
    let s = '';
    if (fase === 'monton') {
      let y = PAD / 2;
      e.izq.forEach(([f]) => {
        const k = r.hay[f], filas = filasDe(f), yc = y + filaH / 2;
        s += `<text class="m8-etq" x="8" y="${(yc + 5).toFixed(1)}">${fSvg(f)}</text>`;
        if (k == null && r.gramos) s += montonGramos(LBL, y + filaH - GAP, Math.min(150, W - LBL - PAD), `${MA.fmt(r.gramos[f])} g`);
        else if (!k) s += `<text class="m8-tapa-txt m8-tapa-chica" x="${LBL + 24}" y="${(yc + 9).toFixed(1)}" text-anchor="middle">?</text>`;
        else {
          for (let i = 0; i < k; i++) {
            const col = i % POR_FILA, fila = Math.floor(i / POR_FILA);
            s += pieza(f, u, LBL + col * (tr.w + GAP) + tr.w / 2, y + fila * filaH + filaH / 2);
          }
        }
        y += filas * filaH;
      });
    } else {
      const lista = fase === 'despues' ? e.der : e.izq;
      for (let k = 0; k < N; k++) {
        const x = 4 + k * (colW + SEP);
        s += `<text class="m8-receta-txt" x="${(x + colW / 2).toFixed(1)}" y="15" text-anchor="middle">Receta ${k + 1}</text>`;
        s += `<rect class="m8-receta" x="${x}" y="22" width="${colW}" height="${colH}" rx="8"/>`;
        let y = 22 + (colH - altoPila(lista)) / 2;
        lista.forEach(([f, c]) => {
          const t = tam(f, u);
          for (let i = 0; i < c; i++) { s += pieza(f, u, x + colW / 2, y + t.h / 2); y += t.h + GAP; }
        });
      }
      if (piezasSobra) {
        const x = 4 + Math.max(N, 1) * (colW + SEP);
        s += `<text class="m8-receta-txt m8-sobra-txt" x="${(x + sobraW / 2).toFixed(1)}" y="15" text-anchor="middle">Sobra</text>`;
        s += `<rect class="m8-receta m8-sobra" x="${x}" y="22" width="${sobraW}" height="${colH}" rx="8"/>`;
        let i = 0;
        sobra.forEach(([f, k]) => {
          for (let j = 0; j < Math.ceil(k); j++, i++) {
            const col = Math.floor(i / porColSobra), fila = i % porColSobra;
            s += pieza(f, u, x + PAD + col * (tr.w + GAP) + tr.w / 2, 22 + PAD + fila * (tr.h + GAP) + tr.h / 2);
          }
        });
      }
      if (!N) s += `<text class="m8-rotulo" x="${(colW / 2 + 4).toFixed(1)}" y="${(22 + colH / 2).toFixed(1)}" text-anchor="middle">Ninguna</text>`;
    }
    return { w: W, h: H, svg: s, N, wMonton: montonW, hMonton: montonH, wRecetas: recW, hRecetas: recH };
  }

  /* ---------- Para las diapositivas ---------- */
  // El diagrama de cabeza: un paracaidista que baja a velocidad constante
  function paracaidista(paso) {
    const cx = 160, cy = 200;
    return `
      <svg class="m5-fig m8-fig" viewBox="30 8 260 300" role="img" aria-label="Un paracaidista que baja a velocidad constante con el paracaídas abierto: el peso hacia abajo y la resistencia del aire hacia arriba, del mismo largo.">
        <path class="m8-vela" d="M84 96Q160 -2 236 96Q217 86 198 94Q179 84 160 92Q141 84 122 94Q103 86 84 96z"/>
        <path class="m8-cuerdas" d="M84 96L${cx - 11} ${cy - 20}M122 94L${cx - 6} ${cy - 22}M198 94L${cx + 6} ${cy - 22}M236 96L${cx + 11} ${cy - 20}"/>
        <g class="m5-cuerpo"><circle cx="${cx}" cy="${cy - 30}" r="9"/><rect x="${cx - 13}" y="${cy - 20}" width="26" height="42" rx="9"/></g>
        ${M5.flechaSvg(cx, cy, { dir: 'aba', px: 84, clase: 'peso', texto: 'Peso', paso }, 0)}
        ${M5.flechaSvg(cx, cy, { dir: 'arr', px: 84, clase: 'contacto', texto: 'Resistencia', paso }, 0)}
        ${M5.flechaSvg(cx + 78, cy - 34, { dir: 'aba', px: 52, clase: 'vel', texto: '' }, 0)}
        <text class="m5-rotulo m5-rotulo-vel" x="${cx + 90}" y="${cy - 6}">baja</text>
      </svg>`;
  }

  // La sal de frutas en un vaso abierto, sobre una balanza: al echarla y cuando deja de burbujear
  function balanza(cx, plato, lectura, extra = '') {
    return `
      <path class="m8-balanza" d="M${cx - 70} ${plato}h140v7h-140z"/>
      <path class="m8-balanza" d="M${cx - 12} ${plato + 7}h24v12h-24z"/>
      <rect class="m8-balanza" x="${cx - 84}" y="${plato + 19}" width="168" height="50" rx="9"/>
      <rect class="m8-pantalla" x="${cx - 50}" y="${plato + 29}" width="100" height="30" rx="5"/>
      ${lectura ? `<text class="m8-lectura" x="${cx + 40}" y="${plato + 51}" text-anchor="end">${lectura}</text>` : ''}${extra}`;
  }
  function salDeFrutas(paso) {
    const M7 = MA.M7, plato = 176;
    const vaso = x => M7.vaso({ x, base: plato, ancho: 96, alto: 120, cap: 300, soluto: 0, solvente: 220 });
    let burbujas = '';
    [[268, 150], [284, 132], [300, 156], [312, 120], [276, 104], [296, 92], [306, 66], [282, 52], [318, 40]].forEach(([x, y], i) => {
      burbujas += `<circle class="m8-burbuja" cx="${x}" cy="${y}" r="${i > 5 ? 3 : 4}"/>`;
    });
    const tapa = `<text class="m8-lectura m8-antes" data-paso="${paso}" x="${310 + 40}" y="${plato + 51}" text-anchor="end">? g</text>
      <text class="m8-lectura d-oculta-svg" data-paso="${paso}" x="${310 + 40}" y="${plato + 51}" text-anchor="end">248 g</text>`;
    return `
      <svg class="m5-fig m8-fig" viewBox="0 18 440 264" role="img" aria-label="Dos veces el mismo vaso con agua sobre una balanza. A la izquierda, al echar la pastilla de sal de frutas: la balanza marca 250 g. A la derecha, cuando deja de burbujear: el gas salió por arriba.">
        ${vaso(62)}<rect class="m8-pastilla" x="96" y="${plato - 14}" width="28" height="8" rx="3"/>
        ${balanza(110, plato + 2, '250 g')}
        ${vaso(262)}${burbujas}
        ${balanza(310, plato + 2, '', tapa)}
        <text class="m8-rotulo" x="110" y="${plato + 92}" text-anchor="middle">Al echar la pastilla</text>
        <text class="m8-rotulo" x="310" y="${plato + 92}" text-anchor="middle">Cuando deja de burbujear</text>
      </svg>`;
  }

  // 2O₂ (dos moléculas) frente a O₄ (una sola molécula, que es otra sustancia). Cada mitad aparece en su paso.
  function dosFormas(pasoIzq, pasoDer) {
    const g = paso => (paso ? `<g class="d-oculta-svg" data-paso="${paso}">` : '<g>');
    const grande = (f, x, y) => `<g transform="translate(${x} ${y}) scale(1.6)">${molecula(f, 0, 0)}</g>`;
    return `
      <svg class="m5-fig m8-fig" viewBox="0 0 300 236" role="img" aria-label="Arriba, 2O₂: dos moléculas separadas, cada una con dos átomos de oxígeno. Abajo, O₄: una sola molécula con cuatro átomos de oxígeno.">
        ${g(pasoIzq)}
          <rect class="m8-caja" x="4" y="4" width="292" height="74" rx="12"/>
          ${grande('O2', 96, 41)}${grande('O2', 204, 41)}
          <text class="m8-etq" x="150" y="100" text-anchor="middle">${fSvg('O2', 2, ': dos moléculas')}</text>
        </g>
        ${g(pasoDer)}
          <rect class="m8-caja" x="4" y="122" width="292" height="74" rx="12"/>
          ${grande('O4', 150, 159)}
          <text class="m8-etq" x="150" y="218" text-anchor="middle">${fSvg('O4', 1, ': una sola molécula')}</text>
        </g>
      </svg>`;
  }

  // Los sánduches: la receta es 2 tajadas de pan y 1 de queso
  function sanduches(paso) {
    const pan = (x, y) => `<rect class="m8-pan" x="${x}" y="${y}" width="30" height="11" rx="4"/>`;
    const queso = (x, y) => `<rect class="m8-queso" x="${x - 1}" y="${y}" width="32" height="6" rx="2"/>`;
    let hay = '', salen = '';
    for (let i = 0; i < 10; i++) hay += pan(86 + i * 34, 14);
    for (let i = 0; i < 6; i++) hay += queso(86 + i * 34, 46);
    for (let i = 0; i < 5; i++) { const x = 86 + i * 46; salen += pan(x, 96) + queso(x, 109) + pan(x, 117); }
    salen += `<text class="m8-rotulo" x="336" y="118">Sobra:</text>${queso(388, 110)}`;
    return `
      <svg class="m5-fig m8-fig" viewBox="0 0 440 146" role="img" aria-label="Arriba, lo que hay: 10 tajadas de pan y 6 de queso. Abajo, lo que sale: 5 sánduches de pan, queso y pan, y sobra 1 tajada de queso.">
        <text class="m8-rotulo" x="8" y="24">Pan</text><text class="m8-rotulo" x="8" y="53">Queso</text>
        ${hay}
        <path class="m8-separador" d="M8 74H432"/>
        <text class="m8-rotulo" x="8" y="118">Salen</text>
        <g class="d-oculta-svg" data-paso="${paso}">${salen}</g>
      </svg>`;
  }

  // Antes y después de reaccionar, uno al lado del otro (las recetas aparecen al revelar el paso)
  function recetasAntesDespues(r, paso, etiqueta) {
    const antes = recetasDibujo({ ...r, fase: 'monton' }), despues = recetasDibujo({ ...r, fase: 'despues' });
    const wa = antes.wMonton, wd = despues.wRecetas, h = Math.max(antes.hMonton, despues.hRecetas), x2 = wa + 36;
    return `
      <svg class="m5-fig m8-fig" viewBox="0 0 ${Math.ceil(x2 + wd)} ${Math.ceil(h + 26)}" role="img" aria-label="${etiqueta}">
        <text class="m8-rotulo" x="4" y="14">Antes</text>
        <g transform="translate(0 22)">${antes.svg}</g>
        <g class="d-oculta-svg" data-paso="${paso}">
          <path class="m8-separador" d="M${wa + 16} 6V${Math.ceil(h + 22)}"/>
          <text class="m8-rotulo" x="${x2}" y="14">Después</text>
          <g transform="translate(${x2 - 4} 22)">${despues.svg}</g>
        </g>
      </svg>`;
  }

  /* ---------- Retos de la mesa de reacciones ----------
     Un reto trae su estado inicial y una lista de pasos:
       predice: se elige y después se ve (cambia: cómo queda la mesa).
       numero: se escribe un resultado (revela destapa casillas).
       accion: un botón hace algo en la mesa.
       balancea: los números de adelante se cambian con − y +, y
         «Contar» dice si cuadra. Solo vale con los números más pequeños.
     El estado: escena 'recipiente' (moléculas en una caja), 'ecuacion'
     (la ecuación dibujada y el conteo de átomos) o 'reaccion' (las
     recetas y una tabla con una columna por sustancia).
     Las casillas tapadas: 'formula', 'atomos.O', 'izq.O', 'der.O',
     'rotulos' o, en la tabla, 'O2.hay', 'Fe.recetas'…
     luego: a dónde sigue la clase al terminar. */
  const fmt = MA.fmt;
  const E = ec;
  const R_PROPANO = E('C3H8 + 5O2 -> 3CO2 + 4H2O');
  const R_MG = E('Mg + O2 -> MgO');
  const R_AGUA_OX = E('H2O2 -> H2O + O2');
  const R_OXIDO = E('Fe + O2 -> Fe2O3');
  const R_SO3 = E('2SO2 + O2 -> 2SO3');
  const R_CO = E('2CO + O2 -> 2CO2');
  const R_FES = E('Fe + S -> FeS');
  const R_MGO = E('2Mg + O2 -> 2MgO');
  const opcion = (txt, ok) => (ok ? { txt, ok: true } : { txt });

  const RETOS_REACCIONES = [
    {
      id: 'r1', titulo: 'Del dibujo a la fórmula',
      contexto: `El dióxido de nitrógeno es el gas café del humo de las ciudades. Cada molécula tiene un átomo de nitrógeno (N) y dos de oxígeno (O). Así se ve un recipiente con ese gas.`,
      estado: { escena: 'recipiente', recipiente: { f: 'NO2', n: 3 } },
      ocultos: ['formula', 'atomos.N', 'atomos.O'],
      pasos: [
        { tipo: 'predice', pregunta: '¿Cómo se escribe lo que hay en el recipiente?', opciones: [
          opcion(term('NO2', 3), true), opcion(fx('N3O6')), opcion(fx('NO6')), opcion(term('NO', 3))
        ], explica: `Son 3 moléculas iguales, y cada una tiene 1 nitrógeno y 2 oxígenos. El 3 de adelante cuenta las moléculas; el 2 de abajo, los oxígenos de cada una. ${fx('N3O6')} sería una sola molécula grande: otra sustancia.`,
          revela: 'formula', renglon: term('NO2', 3), etq: 'Fórmula', nota: 'Adelante: cuántas moléculas. Abajo: cuántos átomos de esa letra en cada una.' },
        { tipo: 'numero', pregunta: '¿Cuántos átomos de oxígeno hay en total?', unidad: 'átomos', respuesta: 6,
          errores: [
            { valor: 5, msg: 'Ese resultado suma 3 + 2. El 3 de adelante multiplica: son 3 moléculas, cada una con 2 oxígenos.' },
            { valor: 2, msg: 'Ese es el oxígeno de una sola molécula. Hay 3.' },
            { valor: 3, msg: 'Ese es el número de moléculas. Falta contar los oxígenos de cada una.' }
          ],
          renglon: mt(n(3), por, n(2), igual, n(6)), etq: 'Oxígeno', revela: 'atomos.O' },
        { tipo: 'numero', pregunta: '¿Y de nitrógeno?', unidad: 'átomos', respuesta: 3,
          errores: [
            { valor: 1, msg: 'Ese es el de una molécula. Sin número abajo es 1 por molécula, pero hay 3 moléculas.' },
            { valor: 4, msg: 'Ese resultado suma 3 + 1. Es 3 · 1.' },
            { valor: 0, msg: 'Sin número abajo quiere decir 1, no 0: cada molécula tiene un nitrógeno.' }
          ],
          renglon: mt(n(3), por, n(1), igual, n(3)), etq: 'Nitrógeno', revela: 'atomos.N',
          nota: 'El número de adelante multiplica todo lo de la molécula.' }
      ]
    },
    {
      id: 'r2', titulo: 'Contar con la fórmula',
      contexto: `El alcohol del aguardiente es etanol, ${fx('C2H6O')}. En el recipiente hay ${term('C2H6O', 2)}, pero está tapado: hay que contar con la fórmula.`,
      estado: { escena: 'recipiente', recipiente: { f: 'C2H6O', n: 2, tapada: true } },
      ocultos: ['atomos.C', 'atomos.H', 'atomos.O'],
      pasos: [
        { tipo: 'numero', pregunta: `¿Cuántos átomos de carbono hay en ${term('C2H6O', 2)}?`, unidad: 'átomos', respuesta: 4,
          errores: [
            { valor: 2, msg: 'Ese es el carbono de una sola molécula. El 2 de adelante dice que hay dos.' },
            { valor: 3, msg: 'Ese resultado suma. El número de adelante multiplica: 2 · 2.' }
          ],
          renglon: mt(n(2), por, n(2), igual, n(4)), etq: 'Carbono', revela: 'atomos.C' },
        { tipo: 'numero', pregunta: '¿Y de hidrógeno?', unidad: 'átomos', respuesta: 12,
          errores: [
            { valor: 8, msg: 'Ese resultado suma 2 + 6. El de adelante multiplica: 2 · 6.' },
            { valor: 6, msg: 'Ese es el hidrógeno de una sola molécula. Hay dos.' }
          ],
          renglon: mt(n(2), por, n(6), igual, n(12)), etq: 'Hidrógeno', revela: 'atomos.H' },
        { tipo: 'numero', pregunta: '¿Y de oxígeno?', unidad: 'átomos', respuesta: 2,
          errores: [
            { valor: 1, msg: 'Sin número abajo es 1 por molécula, pero hay 2 moléculas.' },
            { valor: 0, msg: 'Sin número abajo quiere decir 1, no 0: cada molécula tiene un oxígeno.' },
            { valor: 3, msg: 'Ese resultado suma 2 + 1. Es 2 · 1.' }
          ],
          renglon: mt(n(2), por, n(1), igual, n(2)), etq: 'Oxígeno', revela: 'atomos.O' },
        { tipo: 'accion', pide: 'Ahora, a comprobar contando las bolitas.', boton: 'Destapar el recipiente',
          cambia: { recipiente: { f: 'C2H6O', n: 2 } },
          final: 'Dos moléculas de 9 átomos cada una: 4 carbonos, 12 hidrógenos y 2 oxígenos, 18 en total.' }
      ]
    },
    {
      id: 'r3', titulo: 'Leer una ecuación',
      contexto: `La pipeta de gas de la estufa tiene propano, ${fx('C3H8')}. Al quemarse: ${ecHtml(R_PROPANO)}.`,
      estado: { escena: 'ecuacion', ec: R_PROPANO },
      ocultos: ['rotulos', ...conteoOculto(R_PROPANO)],
      luego: { texto: 'Seguir con las ideas clave, parte 2', ir: '#m8-ideas-p2' },
      pasos: [
        { tipo: 'predice', pregunta: '¿Cuáles son los reactivos?', opciones: [
          opcion('El propano y el oxígeno', true), opcion('El dióxido de carbono y el agua'), opcion('Los cuatro: todos tienen un número adelante')
        ], explica: 'Los reactivos van a la izquierda de la flecha: es lo que se gasta. A la derecha van los productos: lo que se forma.',
          revela: 'rotulos', renglon: 'Reactivos: propano y oxígeno · productos: dióxido de carbono y agua', etq: 'Leer' },
        { tipo: 'numero', pregunta: '¿Cuántos átomos de oxígeno hay a la izquierda?', unidad: 'átomos', respuesta: 10,
          errores: [
            { valor: 7, msg: 'Ese resultado suma 5 + 2. Son 5 moléculas de O₂, cada una con 2 átomos.' },
            { valor: 5, msg: 'Esas son las moléculas de O₂. Cada una tiene 2 átomos.' },
            { valor: 2, msg: 'Ese es el de una sola molécula de O₂. Hay 5.' }
          ],
          renglon: mt(n(5), por, n(2), igual, n(10)), etq: 'O a la izquierda', revela: 'izq.O' },
        { tipo: 'numero', pregunta: '¿Y a la derecha?', unidad: 'átomos', respuesta: 10,
          errores: [
            { valor: 6, msg: 'Esos son solo los del CO₂. El agua también tiene oxígeno: 4 moléculas, con 1 cada una.' },
            { valor: 4, msg: 'Esos son solo los del agua. Falta el CO₂: 3 · 2.' },
            { valor: 7, msg: 'Ese resultado cuenta moléculas: 3 + 4. Cada CO₂ tiene 2 oxígenos.' },
            { valor: 3, msg: 'Así se cuenta una molécula de cada una. Hay 3 de CO₂ y 4 de agua.' }
          ],
          renglon: mt(n(3), por, n(2), mas, n(4), por, n(1), igual, n(10)), etq: 'O a la derecha', revela: 'der.O' },
        { tipo: 'predice', pregunta: '¿Está balanceada?', opciones: [
          opcion('Sí: de cada elemento hay lo mismo a los dos lados', true), opcion('No: entran 6 moléculas y salen 7'), opcion('No: el propano tiene 8 hidrógenos y el agua solo 2')
        ], explica: 'Lo que tiene que cuadrar son los átomos de cada elemento, no las moléculas. Carbono: 3 y 3. Hidrógeno: 8 y 8 (4 · 2). Oxígeno: 10 y 10.',
          revela: conteoOculto(R_PROPANO), renglon: 'C 3 y 3 · H 8 y 8 · O 10 y 10: balanceada', etq: 'Conteo' }
      ]
    },
    {
      id: 'r4', titulo: 'Balancear paso a paso',
      contexto: `El magnesio arde con una luz blanca muy fuerte, como en las bengalas. Con el oxígeno forma óxido de magnesio, ${fx('MgO')}. Sin balancear: ${ecHtml(R_MG)}.`,
      estado: { escena: 'ecuacion', ec: R_MG, max: 2 },
      ocultos: conteoOculto(R_MG),
      pasos: [
        { tipo: 'predice', pregunta: '¿Qué elemento no cuadra?', opciones: [
          opcion('El oxígeno: 2 a la izquierda y 1 a la derecha', true), opcion('El magnesio: 1 a la izquierda y 2 a la derecha'), opcion('Los dos')
        ], explica: `Magnesio: 1 y 1, cuadra. Oxígeno: 2 a la izquierda, en el ${fx('O2')}, y 1 a la derecha, en el ${fx('MgO')}.`,
          revela: conteoOculto(R_MG), renglon: 'Mg 1 y 1 · O 2 y 1', etq: 'Contar' },
        { tipo: 'predice', pregunta: '¿Cómo se arregla el oxígeno?', opciones: [
          opcion(`Con un 2 delante del ${fx('MgO')}`, true), opcion(`Cambiando ${fx('MgO')} por ${fx('MgO2')}`), opcion(`Escribiendo ${fx('O')} en lugar de ${fx('O2')}`)
        ], cambia: { coefs: [1, 1, 2], ocultar: conteoOculto(R_MG) },
          explica: `Con ${term('MgO', 2)} hay 2 oxígenos a la derecha. ${fx('MgO2')} y ${fx('O')} serían otras sustancias: el número de abajo no se toca.`,
          renglon: ecHtml('Mg + O2 -> 2MgO'), etq: 'Arreglar el O' },
        { tipo: 'predice', pregunta: 'Ahora, ¿qué pasó con el magnesio?', opciones: [
          opcion('Quedó 1 a la izquierda y 2 a la derecha', true), opcion('Sigue cuadrando: 1 y 1'), opcion('Quedó 2 y 2')
        ], explica: 'Arreglar el oxígeno desarregló el magnesio: ahora hay 2 a la derecha, uno en cada MgO. Por eso, después de cada cambio se vuelve a contar todo.',
          revela: conteoOculto(R_MG), renglon: 'Mg 1 y 2 · O 2 y 2', etq: 'Volver a contar' },
        { tipo: 'numero', pregunta: `¿Qué número va delante del ${fx('Mg')}?`, unidad: '', respuesta: 2,
          errores: [
            { valor: 1, msg: 'Con 1 hay 1 magnesio a la izquierda y 2 a la derecha.' },
            { valor: 4, msg: 'Con 4 serían 4 magnesios a la izquierda y 2 a la derecha.' },
            { valor: 3, msg: 'Con 3 serían 3 magnesios a la izquierda y 2 a la derecha.' }
          ],
          cambia: { coefs: [2, 1, 2] },
          renglon: ecHtml('2Mg + O2 -> 2MgO'), etq: 'Arreglar el Mg', nota: 'Magnesio 2 y 2, oxígeno 2 y 2: balanceada. Se lee: 2 átomos de magnesio con 1 molécula de oxígeno forman 2 unidades de óxido de magnesio.' }
      ]
    },
    {
      id: 'r5', titulo: 'Balancear solo',
      contexto: `El agua oxigenada burbujea en una herida: se descompone en agua y oxígeno. Sin balancear: ${ecHtml(R_AGUA_OX)}.`,
      estado: { escena: 'ecuacion', ec: R_AGUA_OX, max: 6 },
      ocultos: conteoOculto(R_AGUA_OX),
      pasos: [
        { tipo: 'numero', pregunta: 'Antes de cambiar nada: ¿cuántos oxígenos hay a la derecha?', unidad: 'átomos', respuesta: 3,
          errores: [
            { valor: 2, msg: 'Ese es solo el del O₂. El agua también tiene uno.' },
            { valor: 1, msg: 'Ese es solo el del agua. Falta el O₂, con 2.' },
            { valor: 4, msg: 'A la derecha hay una molécula de agua, con 1 oxígeno, y una de O₂, con 2.' }
          ],
          renglon: mt(n(1), mas, n(2), igual, n(3)), etq: 'O a la derecha', revela: 'der.O', nota: 'A la izquierda hay 2: no cuadra.' },
        { tipo: 'balancea', pide: 'Ahora, a balancear: los números de adelante con − y +, y después «Contar».',
          pista: 'El hidrógeno ya cuadra. Para el oxígeno, se puede probar un 2 delante del H₂O₂ y después arreglar el hidrógeno.',
          renglon: ecHtml('2H2O2 -> 2H2O + O2'), etq: 'Balanceada' }
      ]
    },
    {
      id: 'r6', titulo: 'Un reto de balanceo',
      contexto: `Un clavo de hierro se oxida al aire: el hierro y el oxígeno forman óxido de hierro, ${fx('Fe2O3')}. Sin balancear: ${ecHtml(R_OXIDO)}.`,
      estado: { escena: 'ecuacion', ec: R_OXIDO, max: 6 },
      ocultos: [],
      luego: { texto: 'Seguir con las ideas clave, parte 3', ir: '#m8-ideas-p3' },
      pasos: [
        { tipo: 'balancea', pide: 'Los números de adelante con − y +, y después «Contar». Un elemento a la vez.',
          pista: 'El oxígeno va de 2 en 2 a la izquierda y de 3 en 3 a la derecha. ¿Qué número está en la tabla del 2 y en la del 3? Con ese número de oxígenos a cada lado, después se arregla el hierro.',
          renglon: ecHtml('4Fe + 3O2 -> 2Fe2O3'), etq: 'Balanceada' }
      ]
    },
    {
      id: 'r7', titulo: 'La receta',
      contexto: `En el aire contaminado, el dióxido de azufre se vuelve trióxido, que con la lluvia forma la lluvia ácida: ${ecHtml(R_SO3)}. Reaccionan ${q(6, 'mol')} de ${fx('SO2')}. Cada paquete violeta es un mol.`,
      estado: { escena: 'reaccion', ec: R_SO3, unidad: 'moles', fase: 'monton', hay: { SO2: 6, O2: 0 }, tope: { O2: 3 }, n: 3, datos: ['receta', 'reacciona'] },
      ocultos: ['O2.reacciona', 'SO3.reacciona'],
      pasos: [
        { tipo: 'numero', pregunta: `¿Cuántos moles de ${fx('O2')} pide la receta para esos 6 mol de ${fx('SO2')}?`, unidad: 'mol', respuesta: 3,
          errores: [
            { valor: 6, msg: 'La receta pide 1 de O₂ por cada 2 de SO₂: la mitad, no lo mismo.' },
            { valor: 12, msg: 'Es al revés: la receta pide la mitad de O₂, no el doble.' },
            { valor: 1, msg: 'Ese es el de una sola receta. Con 6 mol de SO₂, la receta va 3 veces.' }
          ],
          cambia: { hay: { SO2: 6, O2: 3 } },
          renglon: 'La receta va 3 veces: 6 de SO₂ con 3 de O₂', etq: 'O₂', revela: 'O2.reacciona' },
        { tipo: 'numero', pregunta: `¿Cuántos moles de ${fx('SO3')} se forman?`, unidad: 'mol', respuesta: 6,
          errores: [
            { valor: 9, msg: 'Ese resultado suma 6 + 3. La receta dice 2 de SO₃ por cada 2 de SO₂: salen 6.' },
            { valor: 3, msg: 'Esas son las veces que va la receta. Cada vez salen 2 de SO₃.' },
            { valor: 2, msg: 'Ese es el de una sola receta. La receta va 3 veces.' }
          ],
          renglon: mt(n(3), por, n(2), igual, q(6, 'mol')) + ' de SO₃', etq: 'SO₃', revela: 'SO3.reacciona' },
        { tipo: 'accion', pide: 'Armar las recetas y reaccionar.', boton: 'Reaccionar',
          cambia: { fase: 'despues' },
          final: 'Tres recetas, y cada una se vuelve 2 mol de SO₃. Entran 9 mol y salen 6: los moles no tienen que cuadrar. Lo que se conserva son los átomos y la masa.' }
      ]
    },
    {
      id: 'r8', titulo: '¿Qué se acaba primero?',
      contexto: `El monóxido de carbono, el gas venenoso del exhosto, se quema y se vuelve dióxido: ${ecHtml(R_CO)}. En el recipiente hay 6 moléculas de ${fx('CO')} y 4 de ${fx('O2')}.`,
      estado: { escena: 'reaccion', ec: R_CO, unidad: 'moleculas', fase: 'monton', hay: { CO: 6, O2: 4 }, datos: ['hay', 'receta', 'recetas', 'reacciona'] },
      ocultos: ['CO.recetas', 'O2.recetas', 'CO.reacciona', 'O2.reacciona', 'CO2.reacciona'],
      luego: { texto: 'Seguir con las ideas clave, parte 4', ir: '#m8-ideas-p4' },
      pasos: [
        { tipo: 'numero', pregunta: `La receta pide 2 de ${fx('CO')}. ¿Para cuántas recetas alcanza el ${fx('CO')}?`, unidad: 'recetas', respuesta: 3,
          errores: [
            { valor: 6, msg: 'Esas son las moléculas. Cada receta usa 2: alcanzan para 6 ÷ 2.' },
            { valor: 12, msg: 'Es al revés: cada receta gasta 2, así que se divide.' }
          ],
          renglon: mt(n(6), entre, n(2), igual, n(3)) + ' recetas', etq: 'CO', revela: 'CO.recetas' },
        { tipo: 'numero', pregunta: `¿Y el ${fx('O2')}, que va de a 1?`, unidad: 'recetas', respuesta: 4,
          errores: [
            { valor: 2, msg: 'Ese resultado divide entre 2, pero la receta pide 1 de O₂, no 2.' },
            { valor: 8, msg: 'Es al revés: con 1 por receta, 4 moléculas alcanzan para 4 recetas.' }
          ],
          renglon: mt(n(4), entre, n(1), igual, n(4)) + ' recetas', etq: 'O₂', revela: 'O2.recetas' },
        { tipo: 'predice', pregunta: '¿Cuál se acaba primero?', opciones: [
          opcion(`El ${fx('CO')}, aunque haya más moléculas de ${fx('CO')}`, true), opcion(`El ${fx('O2')}: hay menos`), opcion('Se acaban al tiempo')
        ], cambia: { fase: 'recetas' }, revela: ['CO.reacciona', 'O2.reacciona'],
          explica: 'El CO alcanza para 3 recetas y el O₂ para 4: el CO se acaba primero. Había más CO, pero cada receta gasta el doble.',
          renglon: 'Límite: el CO · 3 recetas', etq: 'Primero' },
        { tipo: 'numero', pregunta: `¿Cuántas moléculas de ${fx('CO2')} se forman?`, unidad: 'moléculas', respuesta: 6,
          errores: [
            { valor: 8, msg: 'Así se gastaría todo el oxígeno, pero el CO no alcanza: solo hay 3 recetas.' },
            { valor: 3, msg: 'Esas son las recetas. Cada receta forma 2 CO₂.' },
            { valor: 10, msg: 'Ese resultado suma 6 + 4. Sale lo que dicen las recetas: 3 · 2.' }
          ],
          renglon: mt(n(3), por, n(2), igual, n(6)) + ' moléculas de CO₂', etq: 'CO₂', revela: 'CO2.reacciona' },
        { tipo: 'accion', pide: 'Ahora sí: a reaccionar.', boton: 'Reaccionar',
          cambia: { fase: 'despues' },
          final: 'Salen 6 CO₂ y sobra 1 molécula de O₂: el reactivo en exceso.' }
      ]
    },
    {
      id: 'r9', titulo: 'Con gramos',
      contexto: `El hierro y el azufre, calentados, forman sulfuro de hierro: ${ecHtml(R_FES)}. Se juntan ${q(112, 'g')} de hierro y ${q(96, 'g')} de azufre. Un mol de hierro pesa ${q(56, 'g')}, y uno de azufre, ${q(32, 'g')}.`,
      estado: { escena: 'reaccion', ec: R_FES, unidad: 'moles', fase: 'monton', hay: { Fe: null, S: null }, tope: { Fe: 2, S: 3 }, gramos: { Fe: 112, S: 96 }, mm: { Fe: 56, S: 32 }, datos: ['gramos', 'mm', 'hay', 'receta', 'recetas', 'sobra'] },
      ocultos: ['Fe.hay', 'S.hay', 'Fe.recetas', 'S.recetas', 'Fe.sobra', 'S.sobra'],
      pasos: [
        { tipo: 'predice', pregunta: '¿Qué hay que hacer primero?', opciones: [
          opcion('Pasar los gramos a moles', true), opcion('Comparar los gramos: se acaba primero el que tiene menos'), opcion('Restar los gramos')
        ], explica: 'La receta cuenta moles, no gramos: un gramo de hierro no tiene las mismas partículas que un gramo de azufre.',
          renglon: 'Primero, los gramos a moles', etq: 'Plan' },
        { tipo: 'numero', pregunta: '¿Cuántos moles de hierro hay?', unidad: 'mol', respuesta: 2,
          errores: [
            { valor: 6272, msg: 'Ese resultado multiplica. Hay que repartir los 112 g en paquetes de 56 g.' },
            { valor: 0.5, msg: 'Es al revés: los gramos van arriba.' },
            { valor: 56, msg: 'Ese resultado resta 112 − 56. Se cuenta cuántas veces cabe 56 en 112.' }
          ],
          cambia: { hay: { Fe: 2, S: null } },
          renglon: mt(fr(n(112), n(56)), igual, q(2, 'mol')) + ' de hierro', etq: 'Fe', revela: 'Fe.hay' },
        { tipo: 'numero', pregunta: '¿Y de azufre?', unidad: 'mol', respuesta: 3,
          errores: [
            { valor: 3072, msg: 'Ese resultado multiplica. Hay que repartir los 96 g en paquetes de 32 g.' },
            { valor: 0.333, msg: 'Es al revés: los gramos van arriba.' },
            { valor: 64, msg: 'Ese resultado resta. Se cuenta cuántas veces cabe 32 en 96.' }
          ],
          cambia: { hay: { Fe: 2, S: 3 } },
          renglon: mt(fr(n(96), n(32)), igual, q(3, 'mol')) + ' de azufre', etq: 'S', revela: 'S.hay' },
        { tipo: 'predice', pregunta: 'La receta es 1 de hierro con 1 de azufre. ¿Cuál se acaba primero?', opciones: [
          opcion('El hierro, aunque haya más gramos de hierro', true), opcion('El azufre: hay menos gramos de azufre'), opcion('Ninguno: alcanzan justo')
        ], cambia: { fase: 'recetas' }, revela: ['Fe.recetas', 'S.recetas'],
          explica: 'El hierro alcanza para 2 recetas y el azufre para 3: el hierro se acaba primero. Hay más gramos de hierro, pero cada mol de hierro pesa casi el doble.',
          renglon: 'Límite: el hierro · 2 recetas', etq: 'Primero' },
        { tipo: 'numero', pregunta: '¿Cuántos moles de azufre sobran?', unidad: 'mol', respuesta: 1,
          errores: [
            { valor: 3, msg: 'Ese es todo el azufre. Una parte sí reacciona: 2 mol, uno por receta.' },
            { valor: 0, msg: 'Sí sobra: las 2 recetas usan 2 de los 3 mol de azufre.' },
            { valor: 32, msg: 'Esos son gramos: 1 mol de azufre pesa 32 g. Se pregunta en moles.' },
            { valor: 2, msg: 'Eso es lo que reacciona. Lo que sobra es lo que hay menos eso.' }
          ],
          renglon: mt(n(3), menos, n(2), igual, q(1, 'mol')) + ' de azufre', etq: 'Sobra', revela: ['Fe.sobra', 'S.sobra'] },
        { tipo: 'accion', pide: 'A reaccionar.', boton: 'Reaccionar',
          cambia: { fase: 'despues' },
          final: 'Se forman 2 mol de sulfuro de hierro y sobra 1 mol de azufre, que son 32 g.' }
      ]
    },
    {
      id: 'r10', titulo: 'Sobra la mitad',
      contexto: `El magnesio del reto 4, ya balanceado: ${ecHtml(R_MGO)}. Se queman ${q(48, 'g')} de magnesio con ${q(64, 'g')} de gas oxígeno. Un mol de magnesio, ${fx('Mg')}, pesa ${q(24, 'g')}, y uno de gas oxígeno, ${fx('O2')}, ${q(32, 'g')}.`,
      estado: { escena: 'reaccion', ec: R_MGO, unidad: 'moles', fase: 'monton', hay: { Mg: null, O2: null }, tope: { Mg: 2, O2: 2 }, gramos: { Mg: 48, O2: 64 }, mm: { Mg: 24, O2: 32 }, datos: ['gramos', 'mm', 'hay', 'receta', 'recetas'] },
      ocultos: ['Mg.hay', 'O2.hay', 'Mg.recetas', 'O2.recetas'],
      pasos: [
        { tipo: 'numero', pregunta: '¿Cuántos moles de magnesio hay?', unidad: 'mol', respuesta: 2,
          errores: [
            { valor: 1152, msg: 'Ese resultado multiplica. Hay que repartir los 48 g en paquetes de 24 g.' },
            { valor: 0.5, msg: 'Es al revés: los gramos van arriba.' },
            { valor: 24, msg: 'Ese resultado resta. Se cuenta cuántas veces cabe 24 en 48.' }
          ],
          cambia: { hay: { Mg: 2, O2: null } },
          renglon: mt(fr(n(48), n(24)), igual, q(2, 'mol')) + ' de magnesio', etq: 'Mg', revela: 'Mg.hay' },
        { tipo: 'numero', pregunta: '¿Y de oxígeno?', unidad: 'mol', respuesta: 2,
          errores: [
            { valor: 2048, msg: 'Ese resultado multiplica. Hay que repartir los 64 g en paquetes de 32 g.' },
            { valor: 0.5, msg: 'Es al revés: los gramos van arriba.' },
            { valor: 32, msg: 'Ese resultado resta. Se cuenta cuántas veces cabe 32 en 64.' }
          ],
          cambia: { hay: { Mg: 2, O2: 2 } },
          renglon: mt(fr(n(64), n(32)), igual, q(2, 'mol')) + ' de oxígeno', etq: 'O₂', revela: 'O2.hay' },
        { tipo: 'numero', pregunta: 'La receta pide 2 de magnesio. ¿Para cuántas recetas alcanza el magnesio?', unidad: 'recetas', respuesta: 1,
          errores: [
            { valor: 2, msg: 'Esos son los moles. Cada receta usa 2 de magnesio: alcanzan para 2 ÷ 2.' },
            { valor: 4, msg: 'Es al revés: cada receta gasta 2, así que se divide.' }
          ],
          renglon: mt(n(2), entre, n(2), igual, n(1)) + ' receta', etq: 'Mg', revela: ['Mg.recetas', 'O2.recetas'], nota: 'El oxígeno, que va de a 1, alcanza para 2.' },
        { tipo: 'predice', pregunta: '¿Qué parte del oxígeno queda sin reaccionar?', opciones: [
          opcion('La mitad', true), opcion('Nada: hay 2 mol de cada uno'), opcion('Todo: el magnesio no alcanza ni para una receta')
        ], cambia: { fase: 'recetas' },
          explica: 'Se hace 1 receta, que usa 1 de los 2 mol de oxígeno: sobra la mitad. Que haya los mismos moles de cada uno no quiere decir que se acaben juntos: la receta pide el doble de magnesio.',
          renglon: 'Límite: el magnesio · sobra 1 de los 2 mol de oxígeno', etq: 'Sobra' },
        { tipo: 'accion', pide: 'A reaccionar.', boton: 'Reaccionar',
          cambia: { fase: 'despues' },
          final: 'Se forman 2 mol de óxido de magnesio y queda la mitad del oxígeno sin reaccionar: 1 mol de O₂, 32 g.' }
      ]
    }
  ];

  /* ---------- Práctica ----------
     De lo básico a lo tipo examen, cada vez con menos ayuda. Básico e
     intermedio, sin calculadora y con la mesa a mano; tipo examen y
     retos, con calculadora, sin herramienta y con pistas de qué pensar,
     que se abren después del primer intento. Las opciones del tipo
     examen traen «porque», como en el ICFES: hay que cazar la razón
     falsa. Las soluciones terminan con un chequeo: contar los átomos de
     cada lado, sumar las masas o ver que lo que se usa no pase de lo que
     hay. */
  const mesa = problema => ({ boton: 'Repasar en la mesa de reacciones', icono: 'matraz', mesa: 'reacciones', problema });
  const tablaEj = (cab, filas) => `
    <div class="tabla-envoltura"><table class="tabla m8-tabla-ej">
      <thead><tr>${cab.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>
      <tbody>${filas.map(f => `<tr>${f.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
  const EC = {
    acetileno: '2C2H2 + 5O2 -> 4CO2 + 2H2O',
    clorato: 'NaClO3 -> NaCl + O2',
    fotosintesis: '6CO2 + 6H2O -> C6H12O6 + 6O2',
    etileno: 'C2H4 + 3O2 -> 2CO2 + 2H2O',
    azufre: 'S + O2 -> SO2',
    metanol: '2CH3OH + 3O2 -> 2CO2 + 4H2O',
    calcio: '2Ca + O2 -> 2CaO',
    etanol: 'C2H6O + 3O2 -> 2CO2 + 3H2O'
  };
  const butano = ['2C4H10 + 13O2 -> 8CO2 + 10H2O', 'C4H10 + 6O2 -> 4CO2 + 5H2O', 'C4H10 + O13 -> 4CO2 + 5H2O', '2C4H10 + 13O2 -> 8CO2 + 5H2O'];
  const nitrogeno = ['N2 + O2 -> 2NO', 'N2 + O2 -> NO', 'N2 + 2O2 -> 2NO', '2N2 + O2 -> 2NO'];

  const EJERCICIOS = [
    // ----- Básico -----
    {
      id: 'e1', nivel: 'basico', tema: 'leer', tipo: 'opciones', correcta: 0,
      enunciado: `El soplete de los soldadores quema acetileno: ${ecHtml(EC.acetileno)}. ¿Cuáles son los productos de esta reacción?`,
      plano: `El soplete de los soldadores quema acetileno: ${ecPlano(EC.acetileno)}. ¿Cuáles son los productos de esta reacción?`,
      opciones: [`El ${fx('CO2')} y el ${fx('H2O')}`, `El ${fx('C2H2')} y el ${fx('O2')}`, `Solo el ${fx('CO2')}`, `El ${fx('C2H2')} y el ${fx('CO2')}`],
      opcionesPlano: ['El CO₂ y el H₂O', 'El C₂H₂ y el O₂', 'Solo el CO₂', 'El C₂H₂ y el CO₂'],
      porQue: {
        1: 'Esos son los reactivos: van a la izquierda de la flecha, y son lo que se gasta.',
        2: 'El agua también está a la derecha de la flecha: también es un producto.',
        3: 'El acetileno está a la izquierda: es un reactivo.'
      },
      pistas: ['¿De qué lado de la flecha va lo que se forma?'],
      solucion: ['Los productos van a la derecha de la flecha: es lo que se forma.', `Respuesta: el ${fx('CO2')} y el ${fx('H2O')}.`],
      herramienta: mesa('r3')
    },
    {
      id: 'e2', nivel: 'basico', tema: 'contar', tipo: 'numero', respuesta: 12, unidad: 'átomos',
      enunciado: `La batería de un carro tiene ácido sulfúrico, ${fx('H2SO4')}. ¿Cuántos átomos de oxígeno hay en ${term('H2SO4', 3)}?`,
      plano: 'La batería de un carro tiene ácido sulfúrico, H₂SO₄. ¿Cuántos átomos de oxígeno hay en 3H₂SO₄?',
      errores: [
        { valor: 7, msg: 'Ese resultado suma 3 + 4. El número de adelante multiplica: son 3 moléculas, cada una con 4 oxígenos.' },
        { valor: 4, msg: 'Ese es el oxígeno de una sola molécula. Hay 3.' },
        { valor: 3, msg: 'Ese es el número de moléculas. Falta contar los oxígenos de cada una.' },
        { valor: 6, msg: 'Ese resultado multiplica 3 · 2, pero el 2 de abajo es del hidrógeno. El del oxígeno es el 4.' }
      ],
      pistas: ['El número de abajo va con la letra que tiene a la izquierda. ¿Cuál es el del oxígeno?', '¿Cuántas moléculas hay?'],
      solucion: [`Cada ${fx('H2SO4')} tiene 4 oxígenos: el 4 de abajo va con la O.`, mt(n(3), por, n(4), igual, n(12)) + ' átomos de oxígeno.'],
      herramienta: mesa('r2')
    },
    {
      id: 'e3', nivel: 'basico', tema: 'conservar', tipo: 'numero', respuesta: 96, unidad: 'g',
      enunciado: `El cobre se calienta con azufre y forma sulfuro de cobre. Si ${q(64, 'g')} de cobre reaccionan por completo con ${q(32, 'g')} de azufre, sin que sobre nada, ¿cuántos gramos de sulfuro de cobre se forman?`,
      plano: 'El cobre se calienta con azufre y forma sulfuro de cobre. Si 64 g de cobre reaccionan por completo con 32 g de azufre, sin que sobre nada, ¿cuántos gramos de sulfuro de cobre se forman?',
      errores: [
        { valor: 32, msg: 'Ese resultado resta. En una reacción la masa no se pierde: lo que entra es lo que sale.' },
        { valor: 2, msg: 'Ese resultado divide. La masa del producto es la suma de lo que reaccionó.' },
        { valor: 2048, msg: 'Ese resultado multiplica. Lo que entra es lo que sale: se suma.' },
        { valor: 64, msg: 'Ese es solo el cobre. El producto lleva el cobre y el azufre.' }
      ],
      pistas: ['¿Puede aparecer o desaparecer masa en una reacción?'],
      solucion: ['La masa se conserva: los átomos solo cambian de pareja.', mt(n(64), mas, n(32), igual, q(96, 'g'))]
    },
    {
      id: 'e4', nivel: 'basico', tema: 'balancear', tipo: 'opciones', correcta: 0,
      enunciado: `En un motor caliente, el nitrógeno y el oxígeno del aire forman monóxido de nitrógeno, ${fx('NO')}. ¿Cuál de estas ecuaciones está balanceada?`,
      plano: 'En un motor caliente, el nitrógeno y el oxígeno del aire forman monóxido de nitrógeno, NO. ¿Cuál de estas ecuaciones está balanceada?',
      opciones: nitrogeno.map(ecHtml), opcionesPlano: nitrogeno.map(ecPlano),
      porQue: {
        1: 'A la izquierda hay 2 nitrógenos y 2 oxígenos; a la derecha, 1 y 1.',
        2: 'Con 2O₂ hay 4 oxígenos a la izquierda y solo 2 a la derecha.',
        3: 'Con 2N₂ hay 4 nitrógenos a la izquierda y solo 2 a la derecha.'
      },
      pistas: ['En cada opción, contar los nitrógenos y los oxígenos de cada lado.'],
      solucion: [`${ecHtml(nitrogeno[0])}: nitrógeno, 2 y 2; oxígeno, 2 y 2.`, 'En las demás hay un elemento que no cuadra.'],
      herramienta: mesa('r3')
    },
    // ----- Intermedio -----
    {
      id: 'e5', nivel: 'intermedio', tema: 'balancear', tipo: 'numero', respuesta: 3, unidad: '',
      enunciado: `Las máscaras de oxígeno que caen del techo de un avión sacan el oxígeno de una reacción: el clorato de sodio se vuelve sal y oxígeno, ${ecHtml(EC.clorato)}. Al balancearla con los números más pequeños posibles, ¿qué número va delante del ${fx('O2')}?`,
      plano: 'Las máscaras de oxígeno que caen del techo de un avión sacan el oxígeno de una reacción: el clorato de sodio se vuelve sal y oxígeno, NaClO₃ → NaCl + O₂. Al balancearla con los números más pequeños posibles, ¿qué número va delante del O₂?',
      errores: [
        { valor: 2, msg: 'Con 2O₂ hay 4 oxígenos a la derecha, y a la izquierda van de 3 en 3: no se llega a 4.' },
        { valor: 1.5, msg: 'Con 1,5 cuadra, pero no existe media molécula: se duplica todo y queda 2NaClO₃ → 2NaCl + 3O₂.' },
        { valor: 6, msg: 'Con 6O₂ cuadraría poniendo 4 delante del NaClO₃ y del NaCl, pero así todos los números se pueden dividir entre 2.' },
        { valor: 1, msg: 'Así hay 3 oxígenos a la izquierda y solo 2 a la derecha.' }
      ],
      pistas: ['El oxígeno va de 3 en 3 a la izquierda y de 2 en 2 a la derecha. ¿Qué número está en la tabla del 3 y en la del 2?', 'Con 6 oxígenos de cada lado, ¿cuántos NaClO₃ y cuántos O₂ hacen falta? Al final, el sodio y el cloro.'],
      solucion: ['Oxígeno: 3 en cada NaClO₃ y 2 en cada O₂. El 6 está en la tabla del 3 y en la del 2.', `${term('NaClO3', 2)} tiene 6 oxígenos, y ${term('O2', 3)} también.`, `Sodio y cloro: 2 a la izquierda, así que ${term('NaCl', 2)}.`, `${ecHtml('2NaClO3 -> 2NaCl + 3O2')}. Chequeo: Na 2 y 2, Cl 2 y 2, O 6 y 6.`],
      herramienta: mesa('r6')
    },
    {
      id: 'e6', nivel: 'intermedio', tema: 'receta', tipo: 'numero', respuesta: 12, unidad: 'mol',
      enunciado: `En la fotosíntesis, las plantas fabrican glucosa con la luz del sol: ${ecHtml(EC.fotosintesis)}. Si una planta fabrica ${q(2, 'mol')} de glucosa, ${fx('C6H12O6')}, ¿cuántos moles de ${fx('CO2')} usó?`,
      plano: 'En la fotosíntesis, las plantas fabrican glucosa con la luz del sol: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Si una planta fabrica 2 mol de glucosa, C₆H₁₂O₆, ¿cuántos moles de CO₂ usó?',
      errores: [
        { valor: 6, msg: 'Esos son los de una sola receta, para 1 mol de glucosa. Aquí son 2.' },
        { valor: 3, msg: 'Ese resultado divide 6 ÷ 2. Para el doble de glucosa hace falta el doble de CO₂.' },
        { valor: 8, msg: 'Ese resultado suma 6 + 2. La receta se multiplica: el doble de todo.' },
        { valor: 2, msg: 'Ese es el de la glucosa. Por cada mol de glucosa se usan 6 de CO₂.' }
      ],
      pistas: ['¿Cuántos moles de CO₂ pide la receta para 1 mol de glucosa?', '2 mol de glucosa son la receta dos veces.'],
      solucion: ['La receta: 6 mol de CO₂ por cada mol de glucosa.', mt(n(2), por, n(6), igual, q(12, 'mol')) + ' de CO₂.'],
      herramienta: mesa('r7')
    },
    {
      id: 'e7', nivel: 'intermedio', tema: 'limite', tipo: 'numero', respuesta: 6, unidad: 'moléculas',
      enunciado: `El etileno es el gas que hace madurar las frutas. Se quema así: ${ecHtml(EC.etileno)}. En un recipiente hay 4 moléculas de etileno y 9 de oxígeno. ¿Cuántas moléculas de ${fx('CO2')} se forman como máximo?`,
      plano: 'El etileno es el gas que hace madurar las frutas. Se quema así: C₂H₄ + 3O₂ → 2CO₂ + 2H₂O. En un recipiente hay 4 moléculas de etileno y 9 de oxígeno. ¿Cuántas moléculas de CO₂ se forman como máximo?',
      errores: [
        { valor: 8, msg: 'Así se gastaría todo el etileno, pero el oxígeno no alcanza: para 4 recetas harían falta 12 moléculas de O₂.' },
        { valor: 18, msg: 'Ese resultado multiplica 9 · 2. El oxígeno va de a 3 por receta: alcanza para 3 recetas.' },
        { valor: 3, msg: 'Esas son las recetas. Cada receta forma 2 moléculas de CO₂.' },
        { valor: 4, msg: 'Ese es el etileno. Las recetas las decide el que se acaba primero.' }
      ],
      pistas: ['¿Para cuántas recetas alcanza el etileno? ¿Y el oxígeno, que va de a 3?', 'Se hacen tantas recetas como permita el que se acaba primero. Cada una forma 2 CO₂.'],
      solucion: ['Etileno: 4 ÷ 1 = 4 recetas. Oxígeno: 9 ÷ 3 = 3 recetas.', 'El oxígeno se acaba primero, aunque haya más moléculas de oxígeno que de etileno.', mt(n(3), por, n(2), igual, n(6)) + ' moléculas de CO₂. Sobra 1 de etileno.'],
      herramienta: mesa('r8')
    },
    {
      id: 'e8', nivel: 'intermedio', tema: 'gramos', tipo: 'numero', respuesta: 3, unidad: 'mol',
      enunciado: `El azufre arde con una llama azul: ${ecHtml(EC.azufre)}. ¿Cuántos moles de oxígeno se necesitan para quemar ${q(96, 'g')} de azufre? Un mol de azufre pesa ${q(32, 'g')}.`,
      plano: 'El azufre arde con una llama azul: S + O₂ → SO₂. ¿Cuántos moles de oxígeno se necesitan para quemar 96 g de azufre? Un mol de azufre pesa 32 g.',
      errores: [
        { valor: 96, msg: 'Esos son gramos. La receta cuenta moles: primero hay que pasar los gramos a moles.' },
        { valor: 3072, msg: 'Ese resultado multiplica 96 · 32. Para pasar de gramos a moles, se divide.' },
        { valor: 0.333, msg: 'Es al revés: los gramos van arriba.' },
        { valor: 1, msg: 'Ese es el de una sola receta. ¿Cuántos moles de azufre hay?' }
      ],
      pistas: ['La receta cuenta moles, no gramos. ¿Cuántos moles son 96 g de azufre?', 'La receta es 1 a 1.'],
      solucion: [mt(P.moles, igual, fr(n(96), n(32)), igual, q(3, 'mol')) + ' de azufre.', 'La receta es 1 a 1: hacen falta 3 mol de oxígeno.'],
      herramienta: mesa('r9')
    },
    // ----- Tipo examen -----
    {
      id: 'e9', nivel: 'examen', tema: 'leer', tipo: 'opciones', correcta: 0,
      enunciado: `Algunos carros de carreras usan metanol como combustible: ${ecHtml(EC.metanol)}. ¿Cuál afirmación es correcta?`,
      plano: 'Algunos carros de carreras usan metanol como combustible: 2CH₃OH + 3O₂ → 2CO₂ + 4H₂O. ¿Cuál afirmación es correcta?',
      opciones: [
        'Por cada 2 moléculas de metanol reaccionan 3 moléculas de oxígeno, porque los números de adelante cuentan moléculas.',
        `El oxígeno entra como ${fx('O6')}, porque el 3 de adelante se multiplica con el 2 de abajo.`,
        'Se forman 4 átomos de agua, porque el 4 de adelante cuenta átomos.',
        'La ecuación no está balanceada, porque a la izquierda hay 5 moléculas y a la derecha 6.'
      ],
      opcionesPlano: [
        'Por cada 2 moléculas de metanol reaccionan 3 moléculas de oxígeno, porque los números de adelante cuentan moléculas.',
        'El oxígeno entra como O₆, porque el 3 de adelante se multiplica con el 2 de abajo.',
        'Se forman 4 átomos de agua, porque el 4 de adelante cuenta átomos.',
        'La ecuación no está balanceada, porque a la izquierda hay 5 moléculas y a la derecha 6.'
      ],
      porQue: {
        1: 'Sí hay 6 átomos de oxígeno, pero en 3 moléculas de O₂. O₆ sería una sola molécula: otra sustancia.',
        2: 'El número de adelante cuenta moléculas, no átomos: son 4 moléculas de agua.',
        3: 'Lo que tiene que cuadrar son los átomos, no las moléculas. C: 2 y 2; H: 8 y 8; O: 8 y 8. Sí está balanceada.'
      },
      pistas: ['¿Qué cuenta el número de adelante? ¿Y el de abajo?', 'En cada opción, revisar también el «porque».'],
      solucion: ['El número de adelante cuenta moléculas: 2 de metanol con 3 de oxígeno.', 'Para saber si está balanceada se cuentan átomos, no moléculas: C 2 y 2, H 8 y 8, O 8 y 8.']
    },
    {
      id: 'e10', nivel: 'examen', tema: 'conservar', tipo: 'opciones', correcta: 0,
      enunciado: `En una chimenea se quema un trozo de leña de ${q(2, 'kg')}, y al final quedan apenas ${q(50, 'g')} de cenizas. ¿Qué explica la diferencia?`,
      plano: 'En una chimenea se quema un trozo de leña de 2 kg, y al final quedan apenas 50 g de cenizas. ¿Qué explica la diferencia?',
      opciones: [
        'La masa que falta se fue al aire, en los gases que se formaron, como el dióxido de carbono y el vapor de agua.',
        'El fuego destruye una parte de la materia de la leña.',
        'La reacción no estaba balanceada, y por eso se perdieron átomos.',
        'El oxígeno del aire no pesa, así que no cuenta en la masa.'
      ],
      opcionesPlano: [
        'La masa que falta se fue al aire, en los gases que se formaron, como el dióxido de carbono y el vapor de agua.',
        'El fuego destruye una parte de la materia de la leña.',
        'La reacción no estaba balanceada, y por eso se perdieron átomos.',
        'El oxígeno del aire no pesa, así que no cuenta en la masa.'
      ],
      porQue: {
        1: 'En una reacción no se destruye materia: los átomos solo cambian de pareja.',
        2: 'Una reacción de verdad siempre conserva los átomos. Balancear es escribirla bien en el papel.',
        3: 'El oxígeno sí pesa, y entra en la reacción: los gases que salen pesan más que la leña que se quemó.'
      },
      pistas: ['Si la masa se conserva, ¿a dónde se fue la que falta?', 'La leña se quema con el oxígeno del aire. ¿Qué se forma?'],
      solucion: ['La masa se conserva: la leña y el oxígeno del aire se convierten en cenizas, dióxido de carbono y vapor de agua.', 'Los gases se van por la chimenea: en la balanza solo quedan las cenizas.']
    },
    {
      id: 'e11', nivel: 'examen', tema: 'gramos', tipo: 'opciones', correcta: 0,
      enunciado: `El calcio arde con el oxígeno: ${ecHtml(EC.calcio)}. Un mol de calcio pesa ${q(40, 'g')}, y uno de gas oxígeno, ${fx('O2')}, ${q(32, 'g')}. Si se juntan ${q(120, 'g')} de calcio y ${q(64, 'g')} de oxígeno, ¿cuál se acaba primero?`,
      plano: 'El calcio arde con el oxígeno: 2Ca + O₂ → 2CaO. Un mol de calcio pesa 40 g, y uno de gas oxígeno, O₂, 32 g. Si se juntan 120 g de calcio y 64 g de oxígeno, ¿cuál se acaba primero?',
      opciones: [
        'El calcio, porque sus 3 mol alcanzan para 1,5 recetas, y el oxígeno alcanza para 2.',
        'El oxígeno, porque hay menos gramos de oxígeno que de calcio.',
        'El oxígeno, porque la receta pide 2 de calcio y solo 1 de oxígeno.',
        'El calcio, porque un mol de calcio pesa más que un mol de oxígeno.'
      ],
      opcionesPlano: [
        'El calcio, porque sus 3 mol alcanzan para 1,5 recetas, y el oxígeno alcanza para 2.',
        'El oxígeno, porque hay menos gramos de oxígeno que de calcio.',
        'El oxígeno, porque la receta pide 2 de calcio y solo 1 de oxígeno.',
        'El calcio, porque un mol de calcio pesa más que un mol de oxígeno.'
      ],
      porQue: {
        1: 'Los gramos no deciden: la receta cuenta moles. 64 g de oxígeno son 2 mol, y alcanzan para 2 recetas.',
        2: 'Que la receta pida menos oxígeno hace que el oxígeno rinda más, no que se acabe primero.',
        3: 'La conclusión es correcta, pero la razón es falsa: lo que decide es para cuántas recetas alcanza cada uno, no cuánto pesa un mol.'
      },
      pistas: ['Primero, los gramos a moles.', 'Después, ¿para cuántas recetas alcanza cada uno? El calcio va de a 2.'],
      solucion: ['Calcio: 120 ÷ 40 = 3 mol. Oxígeno: 64 ÷ 32 = 2 mol.', 'Calcio: 3 ÷ 2 = 1,5 recetas. Oxígeno: 2 ÷ 1 = 2 recetas.', 'El calcio se acaba primero, aunque haya más gramos de calcio. Chequeo: 3 mol de calcio piden 1,5 mol de oxígeno, y hay 2: sobra medio mol.']
    },
    {
      id: 'e12', nivel: 'examen', tema: 'velocidad', tipo: 'opciones', correcta: 0,
      enunciado: `
        <p>Una estudiante echa pastillas efervescentes iguales en agua y mide cuántos segundos tardan en dejar de burbujear.</p>
        ${tablaEj(['Agua (200 mL)', '10 °C', '30 °C', '50 °C'], [['Tiempo', '80 s', '40 s', '20 s']])}
        ${tablaEj(['Agua a 30 °C', '100 mL', '200 mL', '300 mL'], [['Tiempo', '40 s', '40 s', '40 s']])}
        <p>¿Qué se puede concluir?</p>`,
      plano: 'Una estudiante echa pastillas efervescentes iguales en agua y mide cuántos segundos tardan en dejar de burbujear. Con 200 mL de agua: a 10 °C tarda 80 s, a 30 °C tarda 40 s y a 50 °C tarda 20 s. Con agua a 30 °C: con 100 mL, 200 mL o 300 mL tarda 40 s. ¿Qué se puede concluir?',
      opciones: [
        'La reacción va más rápido con el agua más caliente, y la cantidad de agua no cambia el tiempo.',
        'La reacción va más rápido con más agua y con el agua más caliente.',
        'El tiempo no depende de nada: en las dos tablas aparece 40 s.',
        'La reacción va más lenta con el agua más caliente, porque el tiempo baja.'
      ],
      opcionesPlano: [
        'La reacción va más rápido con el agua más caliente, y la cantidad de agua no cambia el tiempo.',
        'La reacción va más rápido con más agua y con el agua más caliente.',
        'El tiempo no depende de nada: en las dos tablas aparece 40 s.',
        'La reacción va más lenta con el agua más caliente, porque el tiempo baja.'
      ],
      porQue: {
        1: 'En la segunda tabla, con 100, 200 o 300 mL, el tiempo es el mismo: la cantidad de agua no lo cambia.',
        2: 'En la primera tabla el tiempo sí cambia con la temperatura: de 80 s a 20 s.',
        3: 'Que el tiempo baje quiere decir que termina antes: va más rápido.'
      },
      pistas: ['En cada tabla, ¿qué cambia y qué se mide?', 'Si lo que se mide no cambia, eso que se cambió no influye.'],
      solucion: ['Primera tabla: cambia la temperatura, y el tiempo baja de 80 s a 20 s. Más caliente, más rápido.', 'Segunda tabla: cambia la cantidad de agua, y el tiempo sigue en 40 s. No influye.']
    },
    {
      id: 'e13', nivel: 'examen', tema: 'balancear', tipo: 'opciones', correcta: 0,
      enunciado: `Los encendedores queman butano, ${fx('C4H10')}, que con el oxígeno forma dióxido de carbono y agua. ¿Cuál ecuación está bien balanceada?`,
      plano: 'Los encendedores queman butano, C₄H₁₀, que con el oxígeno forma dióxido de carbono y agua. ¿Cuál ecuación está bien balanceada?',
      opciones: butano.map(ecHtml), opcionesPlano: butano.map(ecPlano),
      porQue: {
        1: 'El oxígeno no cuadra: 12 a la izquierda y 13 a la derecha (8 + 5).',
        2: 'Los átomos cuadran, pero se cambió un número de abajo: O₁₃ no es el oxígeno del aire, que es O₂. El de abajo no se toca.',
        3: 'El hidrógeno no cuadra: 20 a la izquierda y 10 a la derecha.'
      },
      pistas: ['En cada opción, contar C, H y O de cada lado.', 'Revisar también que las sustancias sigan siendo las mismas: el de abajo no se toca.'],
      solucion: [`${ecHtml(butano[0])}: C 8 y 8, H 20 y 20, O 26 y 26 (16 + 10).`, 'La que usa O₁₃ cuadra, pero cambió el oxígeno por otra sustancia.']
    },
    // ----- Retos -----
    {
      id: 'e14', nivel: 'reto', tema: 'conservar', tipo: 'numero', respuesta: 6, unidad: 'g',
      enunciado: `En un recipiente cerrado, ${q(28, 'g')} de gas nitrógeno reaccionan por completo con gas hidrógeno y se forman ${q(34, 'g')} de amoníaco. ¿Cuántos gramos de hidrógeno reaccionaron?`,
      plano: 'En un recipiente cerrado, 28 g de gas nitrógeno reaccionan por completo con gas hidrógeno y se forman 34 g de amoníaco. ¿Cuántos gramos de hidrógeno reaccionaron?',
      errores: [
        { valor: 62, msg: 'Ese resultado suma 28 + 34. El amoníaco ya lleva el nitrógeno y el hidrógeno: lo que entra es lo que sale.' },
        { valor: 84, msg: 'Ese resultado usa la receta en gramos (3 por 28). La receta cuenta moles; aquí basta con la masa.' },
        { valor: 34, msg: 'Esa es la masa del amoníaco. Falta quitarle la del nitrógeno.' },
        { valor: 28, msg: 'Esa es la masa del nitrógeno. Se pregunta por el hidrógeno.' }
      ],
      pistas: ['La masa se conserva: lo que entra es lo que sale.', 'Nitrógeno más hidrógeno da el amoníaco.'],
      solucion: [mt(n(28), mas, pal('hidrógeno'), igual, n(34)), mt(pal('hidrógeno'), igual, n(34), menos, n(28), igual, q(6, 'g')), 'Chequeo con la receta, N₂ + 3H₂ → 2NH₃: 28 g de N₂ son 1 mol, que pide 3 mol de H₂, y 3 mol de H₂ pesan 6 g.']
    },
    {
      id: 'e15', nivel: 'reto', tema: 'gramos', tipo: 'numero', respuesta: 0.5, unidad: 'mol',
      enunciado: `El mechero del laboratorio quema alcohol: ${ecHtml(EC.etanol)}. Un mol de alcohol pesa ${q(46, 'g')}, y uno de gas oxígeno, ${fx('O2')}, ${q(32, 'g')}. Si se juntan ${q(92, 'g')} de alcohol con ${q(144, 'g')} de oxígeno, ¿cuántos moles de alcohol sobran?`,
      plano: 'El mechero del laboratorio quema alcohol: C₂H₆O + 3O₂ → 2CO₂ + 3H₂O. Un mol de alcohol pesa 46 g, y uno de gas oxígeno, O₂, 32 g. Si se juntan 92 g de alcohol con 144 g de oxígeno, ¿cuántos moles de alcohol sobran?',
      errores: [
        { valor: 0, msg: 'Sí sobra: el oxígeno alcanza solo para 1,5 recetas, y hay alcohol para 2.' },
        { valor: 52, msg: 'Ese resultado resta gramos: 144 − 92. La receta cuenta moles: primero, los gramos a moles.' },
        { valor: 23, msg: 'Esos son gramos: medio mol de alcohol pesa 23 g. Se pregunta en moles.' },
        { valor: 1.5, msg: 'Eso es lo que reacciona. Lo que sobra es lo que hay menos eso.' },
        { valor: 2.5, msg: 'Ese resultado resta 4,5 − 2, pero los moles de oxígeno y de alcohol no se restan entre sí: van por recetas.' }
      ],
      pistas: ['Primero, los gramos a moles. Después, ¿para cuántas recetas alcanza cada uno? El oxígeno va de a 3.', 'El que alcanza para menos recetas decide cuánto alcohol se usa. Lo que sobra es lo que hay menos lo que se usa.'],
      solucion: ['Alcohol: 92 ÷ 46 = 2 mol, para 2 recetas. Oxígeno: 144 ÷ 32 = 4,5 mol, para 4,5 ÷ 3 = 1,5 recetas.', 'El oxígeno se acaba primero: se hacen 1,5 recetas, que usan 1,5 mol de alcohol.', 'Sobran 2 − 1,5 = 0,5 mol de alcohol. Chequeo: 1,5 mol de alcohol piden 4,5 mol de oxígeno, justo lo que hay.']
    }
  ];

  const NIVELES = { basico: 'Básico', intermedio: 'Intermedio', examen: 'Tipo examen', reto: 'Reto' };
  const TEMAS = {
    leer: 'Leer una ecuación', contar: 'Contar átomos', conservar: 'La masa se conserva', balancear: 'Balancear',
    receta: 'La receta', limite: '¿Qué se acaba primero?', gramos: 'Con gramos, primero a moles', velocidad: 'Leer un experimento'
  };

  /* ---------- Plan de la clase (lo ve el estudiante en la cabecera del módulo) ---------- */
  const PLAN_CLASE = [
    ['4 min', 'Recordar sin mirar: un diagrama de fuerzas y una cuenta del mol, en el papel.'],
    ['5 min', 'Ideas clave, parte 1: tres apuestas, y cómo se lee una ecuación química.'],
    ['5 min', 'La mesa de reacciones: retos 1 a 3.'],
    ['6 min', 'Ideas clave, parte 2: la masa se conserva, y cómo se balancea una ecuación.'],
    ['8 min', 'La mesa de reacciones: retos 4 a 6.'],
    ['5 min', 'Ideas clave, parte 3: la receta de la reacción y qué se acaba primero.'],
    ['5 min', 'La mesa de reacciones: retos 7 y 8.'],
    ['4 min', 'Ideas clave, parte 4: la masa molar, y con gramos, primero a moles.'],
    ['4 min', 'La mesa de reacciones: retos 9 y 10.'],
    ['22 min', 'Práctica: dos ejercicios y preguntas reales de cuadernillos del ICFES, con cronómetro.'],
    ['7 min', 'Revisión: ¿qué trampa tenía cada una?'],
    ['5 min', 'Cierre: ¿cuál apuesta cambió? De tarea: los demás ejercicios de la práctica.']
  ];

  MA.M8 = {
    P, ELEMENTOS, METALES, ESP, RADIO,
    piezas, fHtml, fPlano, fx, term, termPlano, ec, ecHtml, ecPlano, contar, balanceada, coefs, conCoefs, coefDe, simplificada, conteoOculto,
    atomo, medidas, molecula, fSvg, ecuacionDibujo, figEcuacion, recipienteDibujo, recetasDibujo, cuentaRecetas, paquete,
    paracaidista, salDeFrutas, dosFormas, sanduches, recetasAntesDespues,
    RETOS_REACCIONES, EJERCICIOS, NIVELES, TEMAS, PLAN_CLASE
  };
})();
