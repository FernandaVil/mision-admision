/* =====================================================================
   Módulo 7 · contenido (estequiometría I: soluciones y el mol)
   ---------------------------------------------------------------------
   - Cuentas: conc(soluto, solución) da el porcentaje.
   - Dibujos: el diagrama de cabeza (el empleado empuja una caja, con las
     flechas del módulo 5), las partículas de una sustancia pura y de una
     mezcla, el vaso con su solución (lo usa también la mesa), la gráfica
     de solubilidad y los paquetes de un mol.
   - Código de color: ámbar = el soluto (cuanto más concentrada, más
     intenso; lo que no se disuelve queda ámbar en el fondo), azul = el
     agua y violeta = un mol, un paquete de partículas.
   - RETOS_MEZCLAS: la mesa de mezclas (ids: m7.mezclas.*).
   - EJERCICIOS: práctica (ids: m7.prac.*). Todo es de autoría propia, y
     ninguno repite una situación ni unos números de las diapositivas o
     de la mesa: si ya los vio en clase, respondería de memoria. Las
     preguntas del ICFES se muestran en clase desde los cuadernillos.
   Los ids de retos y ejercicios no se cambian: el avance se guarda con
   ellos en el navegador.
   ===================================================================== */
(function () {
  'use strict';
  const MA = window.MA;
  const { n, op, fr, mt, q } = MA.f;
  const M5 = MA.M5;
  const por = op('·'), igual = op('='), mas = op('+'), menos = op('−');

  /* ---------- Palabras dentro de las fórmulas (en letra normal, no como variables) ---------- */
  const pal = t => `<span class="m7-pal">${t}</span>`;
  const P = {
    soluto: pal('soluto'), solvente: pal('solvente'), solucion: pal('solución'), pct: pal('%'),
    moles: pal('moles'), gramos: pal('gramos'), masaMolar: pal('masa molar'), fondo: pal('fondo')
  };
  const conc = (soluto, solucion) => (solucion > 0 ? soluto / solucion * 100 : 0);

  /* ---------- Un montón de granos sin disolver ----------
     Lo usan el fondo del vaso y el azúcar que espera al lado: granos
     claros con borde ámbar, para que se distingan del líquido teñido. */
  function monton(x0, x1, base, alto) {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    let granos = '';
    const fila = (n, k) => {
      for (let i = 1; i < n; i++) {
        const u = i / n, h = 4 * u * (1 - u) * alto;
        if (h * k > 3) granos += `<circle class="m7-grano" cx="${(x0 + u * w).toFixed(1)}" cy="${(base - h * k).toFixed(1)}" r="1.7"/>`;
      }
    };
    fila(9, 0.35);
    if (alto > 12) fila(6, 0.7);
    return `<path class="m7-fondo" d="M${x0} ${base}Q${cx} ${(base - 2 * alto).toFixed(1)} ${x1} ${base}z"/>${granos}`;
  }

  /* ---------- El vaso ----------
     e: { x, base, ancho, alto, cap, soluto, solvente, fondo, nombre }.
     El nivel sube con lo que hay disuelto (soluto + solvente); el ámbar
     se intensifica con la concentración, y lo que no se disuelve queda
     en el fondo. cap es lo que cabe hasta la última raya. */
  function vaso(e) {
    const w = e.ancho || 120, h = e.alto || 160, x = e.x, base = e.base;
    const sol = (e.soluto || 0) + (e.solvente || 0);
    const util = h - 18;
    const hl = sol > 0 ? Math.max(12, Math.min(1, sol / e.cap) * util) : 0;
    const yl = (base - hl).toFixed(1);
    const c = sol > 0 ? (e.soluto || 0) / sol : 0;
    const opac = c > 0 ? Math.min(0.85, 0.1 + c * 1.5) : 0;
    const hf = e.fondo > 0.5 ? Math.max(5, Math.min(h * 0.22, e.fondo / e.cap * util * 0.8)) : 0;
    const liquido = `M${x + 2} ${yl}H${x + w - 2}V${base - 8}q0 6 -6 6H${x + 8}q-6 0 -6 -6z`;
    let marcas = '';
    for (let k = 1; k <= 4; k++) marcas += `M${x + w - 18} ${(base - k * util / 4).toFixed(1)}h14`;
    return `
      <g class="m7-vaso">
        ${hl ? `<path class="m7-agua" d="${liquido}"/><path class="m7-tinte" fill-opacity="${opac.toFixed(2)}" d="${liquido}"/>` : ''}
        ${hf ? monton(x + 8, x + w - 8, base - 2, hf) : ''}
        <path class="m7-marca" d="${marcas}"/>
        <path class="m7-vidrio" d="M${x - 8} ${base - h}h8V${base - 8}q0 8 8 8H${x + w - 8}q8 0 8 -8V${base - h}h8"/>
        ${e.nombre ? `<text class="m7-rotulo" x="${x + w / 2}" y="${base + 22}" text-anchor="middle">${e.nombre}</text>` : ''}
      </g>`;
  }
  // Uno o varios vasos en un dibujo de diapositiva. Cada vaso puede llevar paso: aparece al revelarlo.
  function figVasos(lista, etiqueta, alto = 230) {
    const cuerpo = lista.map(v => (v.paso ? `<g class="d-oculta-svg" data-paso="${v.paso}">${vaso(v)}</g>` : vaso(v))).join('');
    const ancho = Math.max(...lista.map(v => v.x + (v.ancho || 120))) + 20;
    return `<svg class="m5-fig m7-fig" viewBox="0 0 ${ancho} ${alto}" role="img" aria-label="${etiqueta}">${cuerpo}</svg>`;
  }

  /* ---------- Partículas ----------
     Tres cajas: un elemento (todas las partículas iguales, de un solo
     átomo), un compuesto (todas iguales, cada una con átomos distintos:
     sigue siendo una sustancia pura) y una mezcla (dos clases de
     partículas sueltas). */
  const SITIOS = [[26, 24], [68, 20], [106, 28], [28, 64], [72, 60], [108, 70], [24, 104], [66, 102], [106, 108]];
  const at = (x, y, k, r) => `<circle class="m7-at m7-at-${k}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
  const molAgua = (x, y) => at(x - 9, y + 6, 'b', 5) + at(x + 9, y + 6, 'b', 5) + at(x, y, 'a', 8);
  const molDoble = (x, y) => at(x - 6, y, 'c', 7) + at(x + 6, y, 'c', 7);
  function caja(tipo, x0, y0, letra) {
    let s = `<rect class="m7-caja" x="${x0}" y="${y0}" width="132" height="132" rx="8"/>`;
    SITIOS.forEach(([px, py], i) => {
      const x = x0 + px, y = y0 + py;
      if (tipo === 'elemento') s += at(x, y, 'c', 8);
      else if (tipo === 'compuesto') s += molAgua(x, y);
      else s += i % 2 ? molDoble(x, y) : molAgua(x, y);
    });
    return s + `<text class="m7-rotulo m7-rotulo-letra" x="${x0 + 66}" y="${y0 + 156}" text-anchor="middle">${letra}</text>`;
  }
  const particulas = () => `
    <svg class="m5-fig m7-fig m7-particulas" viewBox="0 0 464 168" role="img" aria-label="Tres cajas de partículas. A: todas iguales, de un solo átomo. B: todas iguales, cada una con un átomo grande y dos pequeños. C: dos clases de partículas mezcladas.">
      ${caja('elemento', 6, 4, 'A')}${caja('compuesto', 166, 4, 'B')}${caja('mezcla', 326, 4, 'C')}
    </svg>`;

  /* ---------- El diagrama de cabeza: el empleado empuja una caja ----------
     Avanza a velocidad constante: las flechas se anulan. Las flechas
     aparecen al revelar el paso. */
  function empujon(paso) {
    const cx = 230, cy = 112, piso = 144;
    let ray = '';
    for (let x = 70; x < 400; x += 16) ray += `M${x} ${piso}l-8 9`;
    return `
      <svg class="m5-fig m7-fig" viewBox="44 10 376 210" role="img" aria-label="Una caja que avanza sobre el piso a velocidad constante: peso hacia abajo y normal hacia arriba, del mismo largo; empuje hacia adelante y fricción hacia atrás, también del mismo largo.">
        <line class="m5-piso" x1="56" y1="${piso}" x2="410" y2="${piso}"/><path class="m5-rayado" d="${ray}"/>
        <g class="m5-cuerpo"><rect x="${cx - 32}" y="${cy - 32}" width="64" height="64" rx="4"/><path class="m5-raya" d="M${cx - 32} ${cy - 10}h64"/></g>
        ${M5.flechaSvg(cx, cy, { dir: 'aba', px: 74, clase: 'peso', texto: 'Peso', paso, et: { x: cx + 12, y: cy + 92, ancla: 'start' } }, 0)}
        ${M5.flechaSvg(cx, cy, { dir: 'arr', px: 74, clase: 'contacto', texto: 'Normal', paso }, 0)}
        ${M5.flechaSvg(cx, cy, { dir: 'der', px: 92, clase: 'contacto', texto: 'Empuje', paso }, 0)}
        ${M5.flechaSvg(cx, cy, { dir: 'izq', px: 92, clase: 'contacto', texto: 'Fricción', paso }, 0)}
      </svg>`;
  }

  /* ---------- La gráfica de solubilidad ----------
     Gramos que caben en 100 g de agua, según la temperatura. Valores
     redondeados del nitrato de potasio y de la sal de cocina. */
  const NITRATO = [[0, 14], [10, 21], [20, 30], [30, 44], [40, 60], [50, 84], [60, 110], [70, 138], [80, 168]];
  const SAL = [[0, 36], [20, 36], [40, 37], [60, 37], [80, 38]];
  function curva() {
    const X0 = 60, X1 = 380, Y0 = 26, Y1 = 236, TMAX = 80, GMAX = 180;
    const x = t => X0 + t / TMAX * (X1 - X0), y = g => Y1 - g / GMAX * (Y1 - Y0);
    let guias = '', nums = '';
    for (let g = 20; g <= GMAX; g += 20) guias += `M${X0} ${y(g).toFixed(1)}H${X1}`;
    for (let t = 10; t <= TMAX; t += 10) guias += `M${x(t).toFixed(1)} ${Y0}V${Y1}`;
    for (let g = 0; g <= GMAX; g += 20) nums += `<text class="m5-g-num" x="${X0 - 8}" y="${(y(g) + 4).toFixed(1)}" text-anchor="end">${g}</text>`;
    for (let t = 0; t <= TMAX; t += 10) nums += `<text class="m5-g-num" x="${x(t).toFixed(1)}" y="${Y1 + 18}" text-anchor="middle">${t}</text>`;
    const linea = pts => pts.map(([t, g]) => `${x(t).toFixed(1)},${y(g).toFixed(1)}`).join(' ');
    return `
      <svg class="m5-graf m7-graf" viewBox="0 0 400 290" role="img" aria-label="Gráfica de solubilidad: gramos que caben en 100 g de agua según la temperatura. El nitrato de potasio sube mucho: 30 g a 20 °C, 60 g a 40 °C y 110 g a 60 °C. La sal de cocina casi no cambia: unos 36 g.">
        <path class="m7-g-guia" d="${guias}"/>
        <path class="m5-g-eje" d="M${X0} ${Y0 - 8}V${Y1}H${X1 + 8}"/>
        ${nums}
        <polyline class="m7-g-sal" points="${linea(SAL)}"/>
        <polyline class="m7-g-nitrato" points="${linea(NITRATO)}"/>
        <text class="m7-g-rot m7-g-rot-nitrato" x="${(x(62) - 6).toFixed(1)}" y="${y(150).toFixed(1)}" text-anchor="end">Nitrato de potasio</text>
        <text class="m7-g-rot" x="${x(80).toFixed(1)}" y="${(y(38) - 10).toFixed(1)}" text-anchor="end">Sal de cocina</text>
        <text class="m5-g-rot" x="${X0 + 6}" y="${Y0 - 12}">Gramos en 100 g de agua</text>
        <text class="m5-g-rot" x="${X1}" y="${Y1 + 40}" text-anchor="end">Temperatura (°C)</text>
      </svg>`;
  }

  /* ---------- Paquetes de un mol ---------- */
  function paquetes(cuantos, masa, x0, y0, ancho = 62) {
    let s = '';
    for (let i = 0; i < cuantos; i++) {
      const x = x0 + i * (ancho + 10);
      s += `<g class="m7-paquete"><rect x="${x}" y="${y0}" width="${ancho}" height="44" rx="6"/><text x="${x + ancho / 2}" y="${y0 + 27}" text-anchor="middle">${MA.fmt(masa)} g</text><text class="m7-paquete-mol" x="${x + ancho / 2}" y="${y0 + 64}" text-anchor="middle">1 mol</text></g>`;
    }
    return s;
  }
  const figPaquetes = (cuantos, masa, etiqueta) => `<svg class="m5-fig m7-fig m7-paquetes" viewBox="0 0 ${12 + cuantos * 72} 74" role="img" aria-label="${etiqueta}">${paquetes(cuantos, masa, 6, 4)}</svg>`;

  /* ---------- Retos de la mesa de mezclas ----------
     Un reto trae su estado inicial y una lista de pasos:
       predice: se elige y después se ve (cambia: cómo queda la mesa).
       numero: se escribe un resultado (revela destapa una casilla).
       accion: un botón hace algo en la mesa.
     Las casillas tapadas se nombran «recipiente.dato» (0.conc, 1.soluto)
     o, en la balanza, por su dato (moles, gramos).
     luego: a dónde sigue la clase al terminar. */
  const AZUCAR = { titulo: 'Azúcar: lo máximo que cabe en 100 g de agua', filas: [[20, 200], [50, 260], [80, 360]] };
  const jarra = (soluto, solvente) => ({ nombre: 'Jarra', soluto, solvente, cap: 200 });
  const RETOS_MEZCLAS = [
    {
      id: 'r1', titulo: 'Preparar un jarabe',
      contexto: `Para un jarabe se disuelven ${q(30, 'g')} de azúcar en ${q(120, 'g')} de agua.`,
      estado: { soluto: 'Azúcar', vasos: [jarra(0, 120)], aparte: { gramos: 30, nombre: '30 g de azúcar' } },
      ocultos: ['0.solucion', '0.conc'],
      pasos: [
        { tipo: 'accion', pide: 'Echar el azúcar en el agua y revolver.', boton: 'Echar y revolver',
          cambia: { vasos: [jarra(30, 120)], aparte: null },
          final: 'Ya no se ven los granos: el azúcar se disolvió. El azúcar es el soluto, y el agua, el solvente.', renglon: 'Soluto: 30 g de azúcar · solvente: 120 g de agua', etq: 'Datos' },
        { tipo: 'numero', pregunta: '¿Cuánto pesa la solución?', unidad: 'g', respuesta: 150,
          errores: [
            { valor: 120, msg: 'Ese es solo el agua. La solución es todo: soluto más solvente.' },
            { valor: 90, msg: 'Ese resultado resta. Al disolver, las masas se suman.' },
            { valor: 30, msg: 'Ese es solo el azúcar. La solución es azúcar más agua.' }
          ],
          renglon: mt(P.solucion, igual, n(30), mas, n(120), igual, q(150, 'g')), etq: 'Solución', revela: '0.solucion' },
        { tipo: 'numero', pregunta: '¿Qué porcentaje de la solución es azúcar? Es el % m/m.', unidad: '%', respuesta: 20,
          errores: [
            { valor: 25, msg: 'Ese resultado sale de 30 ÷ 120: se dividió entre el agua. La concentración se calcula sobre toda la solución.' },
            { valor: 0.2, msg: 'Eso es 0,2: falta multiplicar por 100 para pasarlo a porcentaje.' },
            { valor: 500, msg: 'Es al revés: arriba va el soluto y abajo, la solución.' },
            { valor: 80, msg: 'Ese es el porcentaje de agua. Se pregunta por el azúcar.' }
          ],
          renglon: mt(P.pct, igual, fr(n(30), n(150)), por, n(100), igual, q(20, '%')), etq: '% m/m', revela: '0.conc', nota: 'De cada 100 g de jarabe, 20 son azúcar.' }
      ]
    },
    {
      id: 'r2', titulo: 'Servir un vaso',
      contexto: `El jarabe del reto 1: ${q(150, 'g')} al ${q(20, '%')}, con ${q(30, 'g')} de azúcar. De la jarra se sirve un vaso de ${q(50, 'g')}.`,
      estado: { soluto: 'Azúcar', vasos: [jarra(30, 120)] },
      ocultos: ['1.soluto', '1.solvente', '1.conc'],
      inicio: { etq: 'Viene del reto 1', html: 'Jarra: 150 g de jarabe al 20 %' },
      pasos: [
        { tipo: 'predice', pregunta: '¿Qué concentración tiene el jarabe del vaso?', opciones: [
          { txt: '20 %, la misma de la jarra', ok: true },
          { txt: 'Menos de 20 %: tiene menos jarabe' },
          { txt: 'Más de 20 %: en poco jarabe queda más concentrado' }
        ], cambia: { vasos: [jarra(20, 80), { nombre: 'Vaso', soluto: 10, solvente: 40, cap: 80 }] },
          explica: 'La misma: el vaso es un pedazo de la misma mezcla. Se lleva menos azúcar, pero también menos agua, en la misma proporción. Por eso el color es el mismo.',
          revela: '1.conc', renglon: 'Vaso: 20 %, igual que la jarra', etq: 'Concentración' },
        { tipo: 'numero', pregunta: '¿Cuántos gramos de azúcar trae el vaso?', unidad: 'g', respuesta: 10,
          errores: [
            { valor: 30, msg: 'Ese es todo el azúcar de la jarra. El vaso se lleva solo una parte.' },
            { valor: 20, msg: 'Ese es el porcentaje. Falta sacar el 20 % de 50 g.' },
            { valor: 2.5, msg: 'Ese resultado sale de 50 ÷ 20. El 20 % de 50 es 0,20 · 50.' },
            { valor: 40, msg: 'Ese es el agua del vaso. Se pregunta por el azúcar.' }
          ],
          renglon: mt(n('0,20'), por, n(50), igual, q(10, 'g')), etq: 'Azúcar del vaso', revela: ['1.soluto', '1.solvente'],
          nota: 'Más cantidad no es más concentración: la jarra tiene más azúcar, pero el vaso es igual de dulce.' }
      ]
    },
    {
      id: 'r3', titulo: 'Diluir',
      contexto: `El vaso del reto 2: ${q(50, 'g')} de jarabe al ${q(20, '%')}, con ${q(10, 'g')} de azúcar. Se le agregan ${q(50, 'g')} de agua.`,
      estado: { soluto: 'Azúcar', vasos: [{ nombre: 'Vaso', soluto: 10, solvente: 40, cap: 120 }] },
      ocultos: [],
      pasos: [
        { tipo: 'predice', pregunta: 'Al agregar el agua, ¿qué pasa con la cantidad de azúcar del vaso?', opciones: [
          { txt: 'Queda igual: 10 g', ok: true },
          { txt: 'Baja: el agua la diluye' },
          { txt: 'Sube: hay más solución' }
        ], cambia: { vasos: [{ nombre: 'Vaso', soluto: 10, solvente: 90, cap: 120 }], ocultar: ['0.solucion', '0.conc'] },
          explica: 'El agua no trae ni se lleva azúcar: siguen los mismos 10 g, repartidos en más solución. Por eso el color se aclara.',
          renglon: 'Azúcar: siguen 10 g', etq: 'Soluto' },
        { tipo: 'numero', pregunta: '¿Cuánto pesa ahora la solución?', unidad: 'g', respuesta: 100,
          errores: [
            { valor: 50, msg: 'Esa era la solución antes de agregar el agua.' },
            { valor: 90, msg: 'Ese es solo el agua: falta el azúcar.' },
            { valor: 60, msg: 'Ese resultado suma 10 + 50, pero el vaso ya tenía 40 g de agua.' }
          ],
          renglon: mt(P.solucion, igual, n(50), mas, n(50), igual, q(100, 'g')), etq: 'Solución', revela: '0.solucion' },
        { tipo: 'numero', pregunta: '¿Qué concentración tiene ahora?', unidad: '%', respuesta: 10,
          errores: [
            { valor: 20, msg: 'Esa era antes de agregar agua. El azúcar es el mismo, pero ahora se reparte en el doble de solución.' },
            { valor: 40, msg: 'Al agregar agua, la concentración baja, no sube.' },
            { valor: 0.1, msg: 'Eso es 0,1: falta multiplicar por 100.' },
            { valor: 11.11, msg: 'Ese resultado sale de 10 ÷ 90: se dividió entre el agua. Se divide entre toda la solución.' }
          ],
          renglon: mt(P.pct, igual, fr(n(10), n(100)), por, n(100), igual, q(10, '%')), etq: 'Concentración', revela: '0.conc',
          nota: 'El doble de solución, la mitad de concentración.' }
      ]
    },
    {
      id: 'r4', titulo: 'Por volumen',
      contexto: `Un limpiador trae ${q(45, 'mL')} de alcohol por cada ${q(300, 'mL')} de solución.`,
      estado: { soluto: 'Alcohol', unidad: 'mL', vasos: [{ nombre: 'Limpiador A', soluto: 45, solvente: 255, cap: 400 }] },
      ocultos: ['0.conc'],
      luego: { texto: 'Seguir con las ideas clave, parte 3', ir: '#m7-ideas-p3' },
      pasos: [
        { tipo: 'numero', pregunta: '¿Qué concentración tiene, en % v/v?', unidad: '%', respuesta: 15,
          errores: [
            { valor: 0.15, msg: 'Eso es 0,15: falta multiplicar por 100.' },
            { valor: 17.65, msg: 'Ese resultado divide entre el agua (300 − 45). «Por cada 300 mL de solución» quiere decir que los 300 mL ya son todo.' },
            { valor: 666.67, msg: 'Es al revés: arriba va el alcohol y abajo, la solución.' },
            { valor: 6.67, msg: 'Es al revés: arriba va el alcohol y abajo, la solución.' }
          ],
          renglon: mt(P.pct, igual, fr(n(45), n(300)), por, n(100), igual, q(15, '%')), etq: '% v/v', revela: '0.conc' },
        { tipo: 'predice', pregunta: 'El limpiador B dice «20 % v/v». ¿Cuál está más concentrado?', opciones: [
          { txt: 'El B: 20 % es más que 15 %', ok: true },
          { txt: 'El A: 45 es más que 20' },
          { txt: 'No se puede saber sin el volumen del B' }
        ], cambia: { vasos: [{ nombre: 'Limpiador A', soluto: 45, solvente: 255, cap: 400 }, { nombre: 'Limpiador B', soluto: 40, solvente: 160, cap: 400 }] },
          explica: 'Se comparan porcentajes con porcentajes. Los 45 mL no son un porcentaje: son lo que hay en 300 mL. Y no hace falta el volumen del B: la concentración no depende de cuánto haya.',
          renglon: '15 % contra 20 %: el B está más concentrado', etq: 'Comparar' }
      ]
    },
    {
      id: 'r5', titulo: '¿Cabe todo?',
      contexto: `En ${q(100, 'g')} de agua a ${q(20, '°C')} se echan ${q(250, 'g')} de azúcar, y se revuelve un buen rato. La tabla dice cuánto azúcar cabe como máximo.`,
      estado: { soluto: 'Azúcar', vasos: [{ nombre: 'Vaso', soluto: 0, solvente: 100, fondo: 0, cap: 360 }], temp: 20, tabla: AZUCAR, aparte: { gramos: 250, nombre: '250 g de azúcar' } },
      ocultos: ['0.fondo'],
      pasos: [
        { tipo: 'predice', pregunta: '¿Qué pasa con los 250 g de azúcar?', opciones: [
          { txt: 'Se disuelve una parte y el resto queda en el fondo', ok: true },
          { txt: 'Se disuelve todo, si se revuelve bastante' },
          { txt: 'No se disuelve nada: es demasiado' }
        ], cambia: { vasos: [{ nombre: 'Vaso', soluto: 200, solvente: 100, fondo: 50, cap: 360 }], aparte: null },
          explica: 'A 20 °C caben como máximo 200 g en 100 g de agua, por mucho que se revuelva. La solución queda saturada y lo demás se va al fondo.',
          renglon: 'A 20 °C caben 200 g: queda saturada', etq: 'Tope' },
        { tipo: 'numero', pregunta: '¿Cuántos gramos de azúcar quedan en el fondo?', unidad: 'g', respuesta: 50,
          errores: [
            { valor: 200, msg: 'Eso es lo que se disuelve. Se pregunta lo que sobra.' },
            { valor: 250, msg: 'Eso es todo lo que se echó. Una parte sí se disolvió.' },
            { valor: 450, msg: 'Ese resultado suma. Lo que sobra es lo que se echó menos lo que cabe.' }
          ],
          renglon: mt(P.fondo, igual, n(250), menos, n(200), igual, q(50, 'g')), etq: 'En el fondo', revela: '0.fondo',
          nota: 'Saturada: a esa temperatura ya no admite más azúcar.' }
      ]
    },
    {
      id: 'r6', titulo: 'La mitad del agua',
      contexto: `Ahora el vaso tiene solo ${q(50, 'g')} de agua, también a ${q(20, '°C')}. Al lado hay ${q(120, 'g')} de azúcar.`,
      estado: { soluto: 'Azúcar', vasos: [{ nombre: 'Vaso', soluto: 0, solvente: 50, fondo: 0, cap: 360 }], temp: 20, tabla: AZUCAR, aparte: { gramos: 120, nombre: '120 g de azúcar' } },
      ocultos: ['0.fondo'],
      pasos: [
        { tipo: 'numero', pregunta: 'En 50 g de agua a 20 °C, ¿cuántos gramos de azúcar caben como máximo?', unidad: 'g', respuesta: 100,
          errores: [
            { valor: 200, msg: 'Ese tope es para 100 g de agua. Con la mitad del agua, cabe la mitad.' },
            { valor: 400, msg: 'Es al revés: con menos agua cabe menos azúcar.' },
            { valor: 150, msg: 'Ese resultado resta 200 − 50. El tope cambia en proporción: la mitad del agua, la mitad del azúcar.' }
          ],
          renglon: '200 g en 100 g de agua → 100 g en 50 g de agua', etq: 'Proporción' },
        { tipo: 'predice', pregunta: 'Se echan los 120 g de azúcar en esos 50 g de agua. ¿Cómo queda?', opciones: [
          { txt: 'Saturada, con 20 g en el fondo', ok: true },
          { txt: 'Todo disuelto: 120 es menos que 200' },
          { txt: 'Saturada, con 70 g en el fondo' }
        ], cambia: { vasos: [{ nombre: 'Vaso', soluto: 100, solvente: 50, fondo: 20, cap: 360 }], aparte: null },
          explica: 'En 50 g de agua caben 100 g: los otros 20 g se van al fondo. Comparar con 200 sería usar el tope de 100 g de agua.',
          renglon: mt(P.fondo, igual, n(120), menos, n(100), igual, q(20, 'g')), etq: 'En el fondo', revela: '0.fondo' }
      ]
    },
    {
      id: 'r7', titulo: 'En caliente cabe más',
      contexto: `El vaso del reto 5: ${q(100, 'g')} de agua y ${q(250, 'g')} de azúcar, con ${q(50, 'g')} en el fondo. Ahora se calienta.`,
      estado: { soluto: 'Azúcar', vasos: [{ nombre: 'Vaso', soluto: 200, solvente: 100, fondo: 50, cap: 360 }], temp: 20, tabla: AZUCAR },
      ocultos: [],
      inicio: { etq: 'Viene del reto 5', html: '100 g de agua y 250 g de azúcar: 50 g en el fondo' },
      luego: { texto: 'Seguir con las ideas clave, parte 4', ir: '#m7-ideas-p4' },
      pasos: [
        { tipo: 'predice', pregunta: 'Se calienta el vaso hasta 50 °C. ¿Qué pasa con el azúcar del fondo?', opciones: [
          { txt: 'Se disuelve todo', ok: true },
          { txt: 'Se disuelve una parte' },
          { txt: 'Nada: el tope es siempre 200 g' }
        ], cambia: { vasos: [{ nombre: 'Vaso', soluto: 250, solvente: 100, fondo: 0, cap: 360 }], temp: 50 },
          explica: 'A 50 °C caben 260 g en 100 g de agua, y hay 250: se disuelve todo.',
          renglon: 'A 50 °C caben 260 g: se disuelve todo', etq: 'Calentar' },
        { tipo: 'numero', pregunta: 'A 50 °C, ¿cuántos gramos más de azúcar se podrían disolver todavía?', unidad: 'g', respuesta: 10,
          errores: [
            { valor: 260, msg: 'Ese es el tope. Ya hay 250 g disueltos.' },
            { valor: 60, msg: 'Ese resultado sale de 260 − 200, pero ya hay 250 g disueltos, no 200.' },
            { valor: 510, msg: 'Ese resultado suma. Lo que falta es el tope menos lo que ya hay.' }
          ],
          renglon: mt(n(260), menos, n(250), igual, q(10, 'g')), etq: 'Caben más' },
        { tipo: 'predice', pregunta: 'Ahora se deja enfriar otra vez hasta 20 °C. ¿Qué pasa?', opciones: [
          { txt: 'Vuelven al fondo 50 g', ok: true },
          { txt: 'Nada: lo que ya se disolvió no vuelve a salir' },
          { txt: 'Todo el azúcar se va al fondo' }
        ], cambia: { vasos: [{ nombre: 'Vaso', soluto: 200, solvente: 100, fondo: 50, cap: 360 }], temp: 20 },
          explica: 'A 20 °C solo caben 200 g: los 50 g que sobran vuelven a salir, en forma de cristales.',
          renglon: 'A 20 °C: 50 g vuelven al fondo', etq: 'Enfriar' }
      ]
    },
    {
      id: 'r8', titulo: 'Contar pesando',
      contexto: `En la balanza hay ${q(168, 'g')} de clavos de hierro. Un mol de hierro pesa ${q(56, 'g')}: su masa molar es ${q(56, 'g/mol')}.`,
      estado: { escena: 'balanza', balanza: { gramos: 168, masaMolar: 56, moles: 3, paquetes: 0 } },
      ocultos: ['moles'],
      pasos: [
        { tipo: 'predice', pregunta: '¿Qué cuenta dice cuántos moles hay?', opciones: [
          { txt: 'Dividir: 168 ÷ 56', ok: true },
          { txt: 'Multiplicar: 168 · 56' },
          { txt: 'Dividir: 56 ÷ 168' }
        ], explica: 'Cada mol es un paquete de 56 g: hay que ver cuántos paquetes de 56 g caben en 168 g. Se divide, como al contar clavos por el peso.',
          renglon: mt(P.moles, igual, fr(P.gramos, P.masaMolar)), etq: 'Regla' },
        { tipo: 'numero', pregunta: '¿Cuántos moles de hierro hay?', unidad: 'mol', respuesta: 3,
          errores: [
            { valor: 9408, msg: 'Ese resultado multiplica. Hay que repartir los 168 g en paquetes de 56 g.' },
            { valor: 0.333, msg: 'Es al revés: los gramos van arriba.' },
            { valor: 112, msg: 'Ese resultado resta. Se cuenta cuántas veces cabe 56 en 168.' }
          ],
          cambia: { balanza: { gramos: 168, masaMolar: 56, moles: 3, paquetes: 3 } },
          renglon: mt(P.moles, igual, fr(n(168), n(56)), igual, q(3, 'mol')), etq: 'Moles', revela: 'moles', nota: 'Tres paquetes de 56 g.' }
      ]
    },
    {
      id: 'r9', titulo: 'De moles a gramos',
      contexto: `Para un experimento hay que pesar ${q(4, 'mol')} de carbono. Un mol de carbono pesa ${q(12, 'g')}.`,
      estado: { escena: 'balanza', balanza: { gramos: 0, masaMolar: 12, moles: 4, paquetes: 0 } },
      ocultos: ['gramos'],
      pasos: [
        { tipo: 'predice', pregunta: '¿Qué cuenta da los gramos?', opciones: [
          { txt: 'Multiplicar: 4 · 12', ok: true },
          { txt: 'Dividir: 12 ÷ 4' },
          { txt: 'Dividir: 4 ÷ 12' }
        ], explica: 'Son 4 paquetes, y cada uno pesa 12 g: se multiplica.',
          renglon: mt(P.gramos, igual, P.moles, por, P.masaMolar), etq: 'Al revés' },
        { tipo: 'numero', pregunta: '¿Cuántos gramos de carbono hay que pesar?', unidad: 'g', respuesta: 48,
          errores: [
            { valor: 3, msg: 'Ese resultado divide 12 ÷ 4. Aquí se buscan gramos: cuatro paquetes de 12 g.' },
            { valor: 0.333, msg: 'Ese resultado divide 4 ÷ 12. Se buscan gramos: se multiplica.' },
            { valor: 16, msg: 'Ese resultado suma 4 + 12. Son cuatro paquetes de 12 g.' }
          ],
          cambia: { balanza: { gramos: 48, masaMolar: 12, moles: 4, paquetes: 4 } },
          renglon: mt(P.gramos, igual, n(4), por, n(12), igual, q(48, 'g')), etq: 'Gramos', revela: 'gramos',
          nota: 'Es la conversión del módulo 1, con el factor 1 mol = 12 g.' }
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
  const mesa = problema => ({ boton: 'Repasar en la mesa de mezclas', icono: 'matraz', mesa: 'mezclas', problema });
  const EJERCICIOS = [
    // ----- Básico -----
    {
      id: 'e1', nivel: 'basico', tema: 'clasificar', tipo: 'opciones', correcta: 0,
      enunciado: '¿Cuál de estas es una sustancia pura?',
      plano: '¿Cuál de estas es una sustancia pura? Azúcar refinada, jugo de naranja, aire de una habitación o una gaseosa.',
      opciones: ['Azúcar refinada', 'Jugo de naranja', 'El aire de una habitación', 'Una gaseosa'],
      opcionesPlano: ['Azúcar refinada', 'Jugo de naranja', 'El aire de una habitación', 'Una gaseosa'],
      porQue: {
        1: 'El jugo tiene agua, azúcares y pulpa: varias sustancias mezcladas.',
        2: 'El aire es una mezcla de gases, sobre todo nitrógeno y oxígeno.',
        3: 'La gaseosa tiene agua, azúcar y gas disueltos: es una solución, y una solución es una mezcla.'
      },
      pistas: ['¿Cuántas clases de partículas tiene cada una?', 'Una sustancia pura tiene una sola clase de partícula y una composición fija.'],
      solucion: ['El azúcar refinada es una sola sustancia (sacarosa): todas sus partículas son iguales.', 'El jugo, el aire y la gaseosa tienen varias sustancias: son mezclas.']
    },
    {
      id: 'e2', nivel: 'basico', tema: 'clasificar', tipo: 'opciones', correcta: 0,
      enunciado: 'Se echa tierra en un vaso con agua y se revuelve. Al dejarlo quieto, la tierra se va al fondo y el agua queda turbia. ¿Qué es?',
      plano: 'Se echa tierra en un vaso con agua y se revuelve. Al dejarlo quieto, la tierra se va al fondo y el agua queda turbia. ¿Qué es?',
      opciones: ['Una mezcla heterogénea', 'Una mezcla homogénea', 'Una sustancia pura', 'Una solución'],
      opcionesPlano: ['Una mezcla heterogénea', 'Una mezcla homogénea', 'Una sustancia pura', 'Una solución'],
      porQue: {
        1: 'Homogénea sería uniforme, sin partes que se distingan. Aquí la tierra se ve y se separa.',
        2: 'Tiene dos sustancias, agua y tierra: no puede ser pura.',
        3: 'Una solución es una mezcla homogénea: no se ven las partes. Aquí sí se ven.'
      },
      pistas: ['¿Se ven las partes, o todo se ve igual?'],
      solucion: ['La tierra se distingue y se separa en el fondo: la mezcla no es uniforme.', 'Es una mezcla heterogénea.']
    },
    {
      id: 'e3', nivel: 'basico', tema: 'concentracion', tipo: 'numero', respuesta: 15, unidad: '%',
      enunciado: `Se disuelven ${q(15, 'g')} de sal en ${q(85, 'g')} de agua. ¿Qué concentración tiene la solución, en % m/m?`,
      plano: 'Se disuelven 15 g de sal en 85 g de agua. ¿Qué concentración tiene la solución, en % m/m?',
      errores: [
        { valor: 17.65, msg: 'Ese resultado sale de 15 ÷ 85: se dividió entre el agua. La concentración se calcula sobre toda la solución.' },
        { valor: 0.15, msg: 'Eso es 0,15: falta multiplicar por 100.' },
        { valor: 100, msg: 'Esa es la masa de la solución, en gramos. Falta la división.' },
        { valor: 85, msg: 'Ese es el porcentaje de agua. Se pregunta por la sal.' }
      ],
      pistas: ['¿Cuánto pesa toda la solución?', 'Concentración: soluto ÷ solución · 100.'],
      solucion: [mt(P.solucion, igual, n(15), mas, n(85), igual, q(100, 'g')), mt(P.pct, igual, fr(n(15), n(100)), por, n(100), igual, q(15, '%'))],
      herramienta: mesa('r1')
    },
    {
      id: 'e4', nivel: 'basico', tema: 'servir', tipo: 'opciones', correcta: 0,
      enunciado: `Una botella de ${q(1, 'L')} de jugo tiene ${q(14, '%')} de azúcar. Se sirve un vaso de ${q(250, 'mL')}. ¿Qué concentración de azúcar tiene el jugo del vaso?`,
      plano: 'Una botella de 1 L de jugo tiene 14 % de azúcar. Se sirve un vaso de 250 mL. ¿Qué concentración de azúcar tiene el jugo del vaso?',
      opciones: ['14 %', '3,5 %', '56 %', 'Depende de cuánto se revuelva'],
      opcionesPlano: ['14 %', '3,5 %', '56 %', 'Depende de cuánto se revuelva'],
      porQue: {
        1: '3,5 % sale de repartir el 14 % entre cuatro vasos. Pero cada vaso es un pedazo de la misma mezcla: tiene menos azúcar, y también menos agua.',
        2: 'Servir no concentra: el vaso es un pedazo de la misma mezcla.',
        3: 'Una solución es uniforme: todas sus partes tienen la misma concentración.'
      },
      pistas: ['El vaso, ¿es una mezcla distinta o un pedazo de la misma?'],
      solucion: ['El vaso es un pedazo de la misma solución: tiene menos azúcar y menos agua, en la misma proporción.', 'Respuesta: 14 %. Más cantidad no es más concentración.'],
      herramienta: mesa('r2')
    },
    // ----- Intermedio -----
    {
      id: 'e5', nivel: 'intermedio', tema: 'diluir', tipo: 'numero', respuesta: 10, unidad: '%',
      enunciado: `Un vaso con ${q(200, 'g')} de una solución de azúcar al ${q(30, '%')} se completa con agua hasta tener ${q(600, 'g')} de solución. ¿Qué concentración queda?`,
      plano: 'Un vaso con 200 g de una solución de azúcar al 30 % se completa con agua hasta tener 600 g de solución. ¿Qué concentración queda?',
      errores: [
        { valor: 30, msg: 'Esa era la concentración antes de agregar agua.' },
        { valor: 90, msg: 'Ese resultado multiplica por 3. Al agregar agua, la concentración baja.' },
        { valor: 15, msg: 'Ese resultado parte a la mitad, pero la solución pasó de 200 g a 600 g: creció tres veces.' },
        { valor: 0.1, msg: 'Eso es 0,1: falta multiplicar por 100.' }
      ],
      pistas: ['Primero, ¿cuántos gramos de azúcar hay? Al agregar agua, no cambian.', 'Después, ese azúcar sobre la solución nueva.'],
      solucion: [`Azúcar: ${mt(n('0,30'), por, n(200), igual, q(60, 'g'))}, y al agregar agua sigue igual.`, mt(P.pct, igual, fr(n(60), n(600)), por, n(100), igual, q(10, '%'))],
      herramienta: mesa('r3')
    },
    {
      id: 'e6', nivel: 'intermedio', tema: 'volumen', tipo: 'numero', respuesta: 48, unidad: '%',
      enunciado: `Un desinfectante trae ${q(120, 'mL')} de alcohol por cada ${q(250, 'mL')} de solución. ¿Qué concentración tiene, en % v/v?`,
      plano: 'Un desinfectante trae 120 mL de alcohol por cada 250 mL de solución. ¿Qué concentración tiene, en % v/v?',
      errores: [
        { valor: 0.48, msg: 'Eso es 0,48: falta multiplicar por 100.' },
        { valor: 92.31, msg: 'Ese resultado divide entre el agua (250 − 120). «Por cada 250 mL de solución» quiere decir que los 250 mL ya son todo.' },
        { valor: 208.33, msg: 'Es al revés: arriba va el alcohol y abajo, la solución.' },
        { valor: 2.083, msg: 'Es al revés: arriba va el alcohol y abajo, la solución.' }
      ],
      pistas: ['«Por cada 250 mL de solución»: ¿los 250 mL son el agua o todo?', 'Alcohol ÷ solución · 100.'],
      solucion: [mt(P.pct, igual, fr(n(120), n(250)), por, n(100), igual, q(48, '%'))],
      herramienta: mesa('r4')
    },
    {
      id: 'e7', nivel: 'intermedio', tema: 'solubilidad', tipo: 'numero', respuesta: 135, unidad: 'g',
      enunciado: `A ${q(30, '°C')}, en ${q(100, 'g')} de agua se disuelven como máximo ${q(45, 'g')} de una sal. ¿Cuántos gramos de esa sal se disuelven como máximo en ${q(300, 'g')} de agua, a la misma temperatura?`,
      plano: 'A 30 °C, en 100 g de agua se disuelven como máximo 45 g de una sal. ¿Cuántos gramos de esa sal se disuelven como máximo en 300 g de agua, a la misma temperatura?',
      errores: [
        { valor: 45, msg: 'Ese tope es para 100 g de agua. Aquí hay tres veces más agua.' },
        { valor: 15, msg: 'Es al revés: con más agua cabe más sal.' },
        { valor: 345, msg: 'Ese resultado suma. El tope crece en proporción al agua: se multiplica.' }
      ],
      pistas: ['¿Cuántas veces cabe 100 g de agua en 300 g?', 'El tope crece en la misma proporción.'],
      solucion: ['300 g de agua son 3 veces 100 g.', mt(n(3), por, n(45), igual, q(135, 'g'))],
      herramienta: mesa('r6')
    },
    {
      id: 'e8', nivel: 'intermedio', tema: 'mol', tipo: 'numero', respuesta: 2.5, unidad: 'mol',
      enunciado: `La tiza es casi toda carbonato de calcio, cuya masa molar es ${q(100, 'g/mol')}. ¿Cuántos moles hay en ${q(250, 'g')} de carbonato de calcio?`,
      plano: 'La tiza es casi toda carbonato de calcio, cuya masa molar es 100 g/mol. ¿Cuántos moles hay en 250 g de carbonato de calcio?',
      errores: [
        { valor: 25000, msg: 'Ese resultado multiplica. Hay que repartir los 250 g en paquetes de 100 g.' },
        { valor: 0.4, msg: 'Es al revés: los gramos van arriba.' },
        { valor: 150, msg: 'Ese resultado resta. Se cuenta cuántas veces cabe 100 en 250.' }
      ],
      pistas: ['Cada mol pesa 100 g. ¿Cuántos paquetes de 100 g caben en 250 g?', 'Moles = gramos ÷ masa molar.'],
      solucion: [mt(P.moles, igual, fr(n(250), n(100)), igual, q('2,5', 'mol'))],
      herramienta: mesa('r8')
    },
    // ----- Tipo examen -----
    {
      id: 'e9', nivel: 'examen', tema: 'comparar', tipo: 'opciones', correcta: 0,
      enunciado: `La solución P tiene ${q(40, 'g')} de soluto en ${q(160, 'g')} de solución. La solución R tiene una concentración de ${q(20, '%')} m/m. ¿Cuál está más concentrada?`,
      plano: 'La solución P tiene 40 g de soluto en 160 g de solución. La solución R tiene una concentración de 20 % m/m. ¿Cuál está más concentrada?',
      opciones: ['La P, porque su concentración es del 25 %.', 'Son iguales, porque 40 g en 160 g dan el 20 %.', 'La R, porque tiene menos soluto.', 'La P, porque tiene más gramos de soluto.'],
      opcionesPlano: ['La P, porque su concentración es del 25 %.', 'Son iguales, porque 40 g en 160 g dan el 20 %.', 'La R, porque tiene menos soluto.', 'La P, porque tiene más gramos de soluto.'],
      porQue: {
        1: 'El 20 % sale de dividir 40 entre 200, como si 160 g fueran el agua. Pero el enunciado dice 160 g de solución: 40 ÷ 160 es el 25 %.',
        2: 'De la R no se sabe cuánto soluto tiene: solo su porcentaje. Y la cantidad no decide la concentración.',
        3: 'La conclusión es correcta, pero la razón es falsa: tener más gramos no es estar más concentrada. Una olla de agua de panela suave tiene más panela que un pocillo cargado.'
      },
      pistas: ['¿Los 160 g son el agua o toda la solución?', 'Para comparar, las dos en porcentaje. Y cada opción trae un «porque»: también hay que revisarlo.'],
      solucion: [mt(P.pct, igual, fr(n(40), n(160)), por, n(100), igual, q(25, '%')), 'El 25 % es más que el 20 %: la P está más concentrada, por su porcentaje y no por sus gramos.']
    },
    {
      id: 'e10', nivel: 'examen', tema: 'experimento', tipo: 'opciones', correcta: 0,
      enunciado: 'Un estudiante prepara cinco soluciones de sal con distinta concentración. Pone 100 mL de cada una en el mismo congelador y mide cuántos minutos tarda cada una en congelarse. ¿Qué buscaba estudiar?',
      plano: 'Un estudiante prepara cinco soluciones de sal con distinta concentración. Pone 100 mL de cada una en el mismo congelador y mide cuántos minutos tarda cada una en congelarse. ¿Qué buscaba estudiar?',
      opciones: ['El efecto de la concentración de sal sobre el tiempo que tarda en congelarse.', 'El efecto del tiempo de congelación sobre la concentración de sal.', 'El efecto del volumen de la solución sobre el tiempo que tarda en congelarse.', 'El efecto de la temperatura del congelador sobre la concentración.'],
      opcionesPlano: ['El efecto de la concentración de sal sobre el tiempo que tarda en congelarse.', 'El efecto del tiempo de congelación sobre la concentración de sal.', 'El efecto del volumen de la solución sobre el tiempo que tarda en congelarse.', 'El efecto de la temperatura del congelador sobre la concentración.'],
      porQue: {
        1: 'Está al revés: lo que el estudiante cambia es la concentración, y lo que mide es el tiempo.',
        2: 'El volumen no cambia: siempre son 100 mL.',
        3: 'El congelador es el mismo para todas: no cambia.'
      },
      pistas: ['¿Qué cambia de una solución a otra? ¿Qué mide? ¿Qué deja igual?', 'Se estudia el efecto de lo que se cambia sobre lo que se mide.'],
      solucion: ['Cambia la concentración, mide el tiempo y deja igual el volumen y el congelador.', 'Estudia el efecto de la concentración sobre el tiempo que tarda en congelarse.']
    },
    {
      id: 'e11', nivel: 'examen', tema: 'mol', tipo: 'numero', respuesta: 2, unidad: 'mol',
      enunciado: `Un frasco tiene ${q(117, 'g')} de sal de cocina (cloruro de sodio, NaCl), cuya masa molar es ${q('58,5', 'g/mol')}. ¿Cuántos moles de sal hay en el frasco?`,
      plano: 'Un frasco tiene 117 g de sal de cocina (cloruro de sodio, NaCl), cuya masa molar es 58,5 g/mol. ¿Cuántos moles de sal hay en el frasco?',
      errores: [
        { valor: 6844.5, msg: 'Ese resultado multiplica. Hay que repartir los gramos en paquetes de 58,5 g.' },
        { valor: 0.5, msg: 'Es al revés: los gramos van arriba.' },
        { valor: 58.5, msg: 'Esa es la masa molar: lo que pesa un solo mol.' }
      ],
      pistas: ['¿Cuántos paquetes de 58,5 g caben en 117 g?'],
      solucion: [mt(P.moles, igual, fr(n(117), n('58,5')), igual, q(2, 'mol'))]
    },
    {
      id: 'e12', nivel: 'examen', tema: 'concentracion', tipo: 'numero', respuesta: 20, unidad: 'g',
      enunciado: `Para un experimento se necesitan ${q(250, 'g')} de una solución de sal al ${q(8, '%')} m/m. ¿Cuántos gramos de sal hay que pesar?`,
      plano: 'Para un experimento se necesitan 250 g de una solución de sal al 8 % m/m. ¿Cuántos gramos de sal hay que pesar?',
      errores: [
        { valor: 31.25, msg: 'Ese resultado sale de 250 ÷ 8. El 8 % de 250 es 0,08 · 250.' },
        { valor: 2000, msg: 'Ese resultado sale de 250 · 8: falta dividir entre 100.' },
        { valor: 230, msg: 'Esa es el agua. Se pregunta por la sal.' },
        { valor: 3.2, msg: 'Ese resultado sale de 8 ÷ 250 · 100. Se busca el 8 % de 250.' }
      ],
      pistas: ['El 8 % de toda la solución es sal.', 'El 8 % se escribe 0,08.'],
      solucion: [mt(n('0,08'), por, n(250), igual, q(20, 'g')), 'El resto es agua: 250 − 20 = 230 g.']
    },
    {
      id: 'e13', nivel: 'examen', tema: 'solubilidad', tipo: 'numero', respuesta: 100, unidad: 'g',
      enunciado: `
        <p>La tabla dice cuántos gramos de una sal caben como máximo en ${q(100, 'g')} de agua.</p>
        <div class="tabla-envoltura"><table class="tabla m7-tabla-ej">
          <thead><tr><th scope="col">Temperatura</th><th scope="col">30 °C</th><th scope="col">50 °C</th><th scope="col">70 °C</th></tr></thead>
          <tbody><tr><th scope="row">Sal en 100 g de agua</th><td>40 g</td><td>65 g</td><td>90 g</td></tr></tbody>
        </table></div>
        <p>Una solución con ${q(200, 'g')} de agua, saturada a ${q(70, '°C')}, se enfría hasta ${q(30, '°C')}. ¿Cuántos gramos de sal se van al fondo?</p>`,
      plano: 'La tabla dice cuántos gramos de una sal caben como máximo en 100 g de agua: 40 g a 30 °C, 65 g a 50 °C y 90 g a 70 °C. Una solución con 200 g de agua, saturada a 70 °C, se enfría hasta 30 °C. ¿Cuántos gramos de sal se van al fondo?',
      errores: [
        { valor: 50, msg: 'Ese sería con 100 g de agua. Aquí hay 200 g: todo es el doble.' },
        { valor: 180, msg: 'Eso es lo que había disuelto a 70 °C. Se pregunta lo que ya no cabe a 30 °C.' },
        { valor: 80, msg: 'Eso es lo que cabe a 30 °C. Se pregunta lo que sobra.' },
        { valor: 130, msg: 'Ese resultado suma 90 + 40. Lo que se va al fondo es lo que había menos lo que cabe ahora.' }
      ],
      pistas: ['Con 200 g de agua, ¿cuánto cabe a 70 °C? ¿Y a 30 °C?', 'Lo que se va al fondo es lo que había menos lo que cabe ahora.'],
      solucion: ['A 70 °C, en 200 g de agua, estaba saturada con 2 · 90 = 180 g.', 'A 30 °C caben 2 · 40 = 80 g.', 'Al fondo: 180 − 80 = 100 g.']
    },
    // ----- Retos -----
    {
      id: 'e14', nivel: 'reto', tema: 'diluir', tipo: 'numero', respuesta: 800, unidad: 'mL',
      enunciado: `Un fertilizante líquido concentrado tiene ${q(40, '%')} v/v de nutriente. Para regar, se toman ${q(200, 'mL')} y se quieren llevar al ${q(10, '%')}. ¿Hasta qué volumen total hay que completar con agua?`,
      plano: 'Un fertilizante líquido concentrado tiene 40 % v/v de nutriente. Para regar, se toman 200 mL y se quieren llevar al 10 %. ¿Hasta qué volumen total hay que completar con agua?',
      errores: [
        { valor: 600, msg: 'Esa es el agua que se agrega. Se pregunta el volumen total.' },
        { valor: 50, msg: 'Así quedaría más concentrado. Para bajar la concentración, el volumen tiene que crecer.' },
        { valor: 80, msg: 'Esos son los mililitros de nutriente: no cambian al diluir.' },
        { valor: 400, msg: 'Ese resultado duplica. Del 40 % al 10 % es la cuarta parte: el volumen tiene que crecer cuatro veces.' }
      ],
      pistas: ['¿Cuántos mililitros de nutriente hay? Al agregar agua no cambian.', 'Esos mililitros tienen que ser el 10 % del total.'],
      solucion: [`Nutriente: ${mt(n('0,40'), por, n(200), igual, q(80, 'mL'))}.`, `Si 80 mL son el 10 %, el total es ${mt(fr(n(80), n('0,10')), igual, q(800, 'mL'))}.`, 'Se completa hasta 800 mL: se agregan 600 mL de agua.']
    },
    {
      id: 'e15', nivel: 'reto', tema: 'mezclar', tipo: 'numero', respuesta: 25, unidad: '%',
      enunciado: `Se mezclan ${q(100, 'g')} de una solución de azúcar al ${q(10, '%')} con ${q(300, 'g')} de otra solución de azúcar al ${q(30, '%')}. ¿Qué concentración tiene la mezcla?`,
      plano: 'Se mezclan 100 g de una solución de azúcar al 10 % con 300 g de otra solución de azúcar al 30 %. ¿Qué concentración tiene la mezcla?',
      errores: [
        { valor: 20, msg: 'Ese es el promedio de 10 y 30. Pero hay tres veces más de la segunda: pesa más en la mezcla.' },
        { valor: 40, msg: 'Ese resultado suma los porcentajes. Se suman los gramos, no los porcentajes.' },
        { valor: 100, msg: 'Esos son los gramos de azúcar. Falta dividirlos entre toda la solución.' }
      ],
      pistas: ['¿Cuántos gramos de azúcar trae cada una?', 'Azúcar total ÷ solución total · 100.'],
      solucion: [`Azúcar: ${mt(n('0,10'), por, n(100), igual, q(10, 'g'))} y ${mt(n('0,30'), por, n(300), igual, q(90, 'g'))}.`, 'En total, 100 g de azúcar en 400 g de solución.', mt(P.pct, igual, fr(n(100), n(400)), por, n(100), igual, q(25, '%'))]
    }
  ];

  const NIVELES = { basico: 'Básico', intermedio: 'Intermedio', examen: 'Tipo examen', reto: 'Reto' };
  const TEMAS = {
    clasificar: 'Sustancia pura o mezcla', concentracion: 'La concentración', servir: 'Servir una solución', diluir: 'Diluir',
    volumen: 'Por volumen: % v/v', solubilidad: 'La solubilidad', mol: 'El mol', comparar: 'Comparar concentraciones',
    experimento: 'Leer un experimento', mezclar: 'Mezclar dos soluciones'
  };

  /* ---------- Plan de la clase (lo ve el estudiante en la cabecera del módulo) ---------- */
  const PLAN_CLASE = [
    ['3 min', 'Un diagrama de fuerzas de cabeza, en el papel.'],
    ['7 min', 'Ideas clave, parte 1: tres apuestas, sustancias puras y mezclas, soluto y solvente.'],
    ['6 min', 'Ideas clave, parte 2: la concentración.'],
    ['10 min', 'La mesa de mezclas: retos 1 a 4.'],
    ['5 min', 'Ideas clave, parte 3: la solubilidad, y cómo leer un experimento.'],
    ['6 min', 'La mesa de mezclas: retos 5 a 7.'],
    ['5 min', 'Ideas clave, parte 4: el mol.'],
    ['5 min', 'La mesa de mezclas: retos 8 y 9.'],
    ['22 min', 'Práctica: los ejercicios 9 y 12, y cinco preguntas reales de cuadernillos del ICFES, con cronómetro.'],
    ['6 min', 'Revisión: ¿qué trampa tenía cada una?'],
    ['5 min', 'Cierre: ¿cuál apuesta cambió? De tarea: los demás ejercicios de la práctica.']
  ];

  MA.M7 = {
    P, conc, monton, vaso, figVasos, particulas, empujon, curva, paquetes, figPaquetes,
    RETOS_MEZCLAS, EJERCICIOS, NIVELES, TEMAS, PLAN_CLASE
  };
})();
