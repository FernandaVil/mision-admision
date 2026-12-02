/* =====================================================================
   Módulo 7 · página completa (estequiometría I: soluciones y el mol)
   Secciones: 1) ideas clave, 2) la mesa de mezclas, 3) práctica.
   Rutas: #m7-ideas (-p1 a -p4) · #m7-mezclas · #m7-practica
   ---------------------------------------------------------------------
   Por qué está armado así (decisiones pedagógicas)
   1. Química a nivel ICFES, no más alto: en los cuadernillos casi todo
      se responde leyendo una tabla, una gráfica o un dibujo de
      partículas, y las cuentas son cortas, con números redondos. Nada de
      nomenclatura, configuración electrónica ni cadenas de cuentas.
   2. Todo se apoya en cosas de la casa: el agua de panela recorre las
      diapositivas y resuelve las tres apuestas (servir no cambia la
      concentración, diluir no cambia el soluto, no cabe todo).
   3. La concentración es una proporción: soluto sobre toda la solución.
      El error que más se caza es dividir entre el agua sola, y el del
      ICFES, creer que más cantidad es más concentración.
   4. El mol se cuenta pesando, como los clavos en la ferretería: es la
      conversión del módulo 1 con el factor 1 mol = masa molar.
   5. La física no se olvida: la parte 1 abre con un diagrama de fuerzas
      de cabeza. Recordar sin mirar, en días distintos, es lo que fija.
   6. Transferencia gradual: modelo en la diapositiva, guiado en la mesa
      e independiente en el papel. Lo que se modela no se repite en la
      mesa ni en la práctica. La mesa trabaja sin calculadora; la
      práctica tipo examen, con ella y sin herramientas.
   ===================================================================== */
(function () {
  'use strict';
  const MA = window.MA;
  const { $, $$, crear, icono } = MA;
  const { n, op, fr, mt } = MA.f;
  const C = MA.M7;
  const { P } = C;
  const igual = op('='), por = op('·'), mas = op('+');

  const SECCIONES = [
    { id: 'ideas', nombre: 'Ideas clave', corto: 'Ideas', icono: 'libro' },
    { id: 'mezclas', nombre: 'La mesa de mezclas', corto: 'Mezclas', icono: 'matraz' },
    { id: 'practica', nombre: 'Práctica', corto: 'Práctica', icono: 'hoja' }
  ];

  function progreso() {
    const cuenta = (pref, ids) => [MA.progreso.contar(pref, ids), ids.length];
    const res = {
      ideas: cuenta('m7.ideas.', MA.Clase7.PARTES.map(p => p.id)),
      mezclas: cuenta('m7.mezclas.', C.RETOS_MEZCLAS.map(x => x.id)),
      practica: cuenta('m7.prac.', C.EJERCICIOS.map(x => x.id))
    };
    // Las diapositivas no entran en el porcentaje: se completa con las herramientas y la práctica
    const todos = SECCIONES.filter(s => s.id !== 'ideas').map(s => res[s.id]);
    res.hechos = todos.reduce((s, x) => s + x[0], 0);
    res.total = todos.reduce((s, x) => s + x[1], 0);
    res.pct = res.total ? res.hechos / res.total : 0;
    res.herramientas = res.mezclas;
    return res;
  }

  const cabeza = (paso, titulo, entrada) => `
    <div class="seccion-cabeza">
      <span class="etiqueta">Paso ${paso} de ${SECCIONES.length}</span>
      <h2>${titulo}</h2>
      <p class="entrada">${entrada}</p>
    </div>`;

  const formulaConc = mt(P.pct, igual, fr(P.soluto, P.solucion), por, n(100));

  function htmlIdeas() {
    return `
      ${cabeza(1, 'Ideas clave', 'Cuatro partes cortas: sustancias y mezclas, la concentración, la solubilidad y el mol. Cada una va justo antes de sus retos en la mesa de mezclas.')}
      <div class="m7-presentacion"></div>
      <section class="tarjeta m2-reglas" aria-labelledby="m7-reglas-titulo">
        <h3 id="m7-reglas-titulo">Resumen de reglas</h3>
        <p class="texto-2">Para tener a mano al practicar.</p>
        <div class="m2-reglas-grilla">
          <div>
            <h4>Sustancias y mezclas</h4>
            <ul>
              <li>Sustancia pura: una sola clase de partícula y una composición fija.</li>
              <li>Mezcla homogénea, o solución: uniforme, de una sola fase.</li>
              <li>Mezcla heterogénea: se ven las partes, o se separa en capas.</li>
            </ul>
          </div>
          <div>
            <h4>Concentración</h4>
            <ul>
              <li>${formulaConc}, y ${mt(P.solucion, igual, P.soluto, mas, P.solvente)}.</li>
              <li>% m/m, con gramos; % v/v, con mililitros.</li>
              <li>Servir no la cambia. Al diluir, el soluto queda igual y la concentración baja.</li>
            </ul>
          </div>
          <div>
            <h4>Solubilidad</h4>
            <ul>
              <li>Lo máximo que cabe en una cantidad de agua, a una temperatura.</li>
              <li>Con el doble de agua cabe el doble.</li>
              <li>Saturada: lo que sobra se va al fondo. En caliente suele caber más.</li>
            </ul>
          </div>
          <div>
            <h4>El mol</h4>
            <ul>
              <li>Un paquete de partículas. La masa molar es lo que pesa un mol.</li>
              <li>${mt(P.moles, igual, fr(P.gramos, P.masaMolar))}</li>
              <li>${mt(P.gramos, igual, P.moles, por, P.masaMolar)}</li>
            </ul>
          </div>
        </div>
      </section>`;
  }

  function htmlMezclas() {
    return `
      ${cabeza(2, 'La mesa de mezclas', 'Un vaso con su solución: el ámbar se intensifica con la concentración y lo que no se disuelve queda en el fondo. En los últimos retos, una balanza para contar moles. Antes de cada acción, se predice o se calcula en el papel.')}
      <ol class="pasos-concepto">
        <li><span class="pc-num">01</span><h3>Soluto sobre solución</h3><p>La concentración se calcula sobre todo: soluto más solvente.</p><div class="mt mt-bloque">${formulaConc}</div></li>
        <li><span class="pc-num">02</span><h3>Servir o diluir</h3><p>Servir no cambia la concentración. Diluir no cambia el soluto: cambia la solución, y la concentración baja.</p></li>
        <li><span class="pc-num">03</span><h3>Contar pesando</h3><p>Un mol es un paquete de partículas, y la masa molar dice cuánto pesa.</p><div class="mt mt-bloque">${mt(P.moles, igual, fr(P.gramos, P.masaMolar))}</div></li>
      </ol>
      <div class="m7-mesa"></div>
      <div class="caja caja-ojo">
        <div class="caja-titulo">${icono('pista')}Los errores que hay que cazar</div>
        <ul class="m7-errores">
          <li>Dividir entre el agua sola: la concentración es sobre toda la solución.</li>
          <li>Olvidar el · 100: 0,2 no es el 20 %.</li>
          <li>«Más cantidad, más concentración.» Un vaso servido de la jarra es igual de concentrado.</li>
          <li>Usar el tope de 100 g de agua con otra cantidad de agua.</li>
          <li>Multiplicar por la masa molar cuando hay que dividir. Si da un número enorme, algo anda mal.</li>
        </ul>
      </div>
      <div class="caja caja-neutra">
        <div class="caja-titulo">${icono('info')}¿Y si no dan la masa molar?</div>
        <p>Se suma lo que pesa cada átomo, con la tabla periódica. El agua, H₂O, tiene dos hidrógenos y un oxígeno: 1 + 1 + 16 = 18 g/mol. En el examen casi siempre viene dada.</p>
      </div>`;
  }

  function htmlPractica() {
    return `
      ${cabeza(3, 'Práctica', 'Quince ejercicios, del más sencillo al más parecido al examen, y cada vez con menos ayuda. Ninguno repite un ejemplo de la clase. Los básicos e intermedios van sin calculadora y pueden abrir la mesa. Desde el nivel tipo examen van como en el examen: con calculadora, de principio a fin, sin herramientas y con pistas que se abren después del primer intento. Unos 2 minutos por pregunta.')}
      <ol class="pasos-concepto">
        <li><span class="pc-num">01</span><h3>¿Cuál es el total?</h3><p>«En 160 g de solución» ya es todo. «En 160 g de agua» todavía falta sumarle el soluto.</p></li>
        <li><span class="pc-num">02</span><h3>Todo en porcentaje</h3><p>Para comparar dos soluciones, las dos en porcentaje. Los gramos solos no dicen qué tan concentrada está.</p></li>
        <li><span class="pc-num">03</span><h3>Cazar la razón falsa</h3><p>En las opciones con «porque», la conclusión puede estar bien y la razón, mal.</p></li>
      </ol>
      <div class="m7-practica"></div>`;
  }

  const vista = {
    secciones: SECCIONES,
    progreso,
    raiz: null,
    montar(cont) {
      const raiz = crear('section', 'vista-modulo');
      raiz.innerHTML = `
        <header class="mod-cabeza">
          <div>
            <span class="etiqueta">Módulo 7 de 9</span>
            <h1>Estequiometría I: soluciones y el mol</h1>
            <p class="entrada">Qué es una mezcla, qué tan concentrada está una solución, cuánto se puede disolver y cómo se cuentan las partículas pesándolas. Con una mesa de mezclas y preguntas como las de los exámenes.</p>
          </div>
          <div class="mod-resumen" aria-label="Avance en el módulo">
            <div class="dato"><small>Ideas clave</small><b data-prog="ideas"></b></div>
            <div class="dato"><small>Herramientas</small><b data-prog="herramientas"></b></div>
            <div class="dato"><small>Práctica</small><b data-prog="practica"></b></div>
          </div>
        </header>
        <details class="plan-clase">
          <summary>${icono('chevD', 'chev')}${icono('reloj')}Plan de la clase de hoy<span class="texto-3">unos 80 minutos</span></summary>
          <ol class="agenda">${C.PLAN_CLASE.map(([min, txt]) => `<li><span class="min">${min}</span><span>${txt}</span></li>`).join('')}</ol>
        </details>
        <div class="pestanas" role="tablist" aria-label="Secciones del módulo">
          ${SECCIONES.map((s, i) => `<a class="pestana" role="tab" href="#m7-${s.id}" data-sec="${s.id}" aria-controls="m7-${s.id}"><span class="pt-num">${i + 1}</span><span class="pt-largo">${s.nombre}</span><span class="pt-corto">${s.corto}</span><span class="pt-ok"></span></a>`).join('')}
        </div>
        <section class="m1-seccion m7-seccion" id="m7-ideas" data-sec="ideas" role="tabpanel">${htmlIdeas()}</section>
        <section class="m1-seccion m7-seccion" id="m7-mezclas" data-sec="mezclas" role="tabpanel" hidden>${htmlMezclas()}</section>
        <section class="m1-seccion m7-seccion" id="m7-practica" data-sec="practica" role="tabpanel" hidden>${htmlPractica()}</section>
        <nav class="pie-seccion" aria-label="Navegación entre secciones"></nav>`;
      cont.appendChild(raiz);
      this.raiz = raiz;

      this.presentacion = MA.Presentacion.crear($('.m7-presentacion', raiz), {
        diapositivas: MA.Clase7.DIAPOSITIVAS,
        partes: MA.Clase7.PARTES,
        clave: 'm7.diapositiva',
        alTerminarParte: id => MA.progreso.marcar('m7.ideas.' + id)
      });
      const irMesa = () => {
        location.hash = '#m7-mezclas';
        setTimeout(() => $('.m7-mesa', raiz).scrollIntoView({ block: 'start' }), 60);
      };
      const herramientas = {
        mezclas: MA.Mezclas.crear($('.m7-mesa', raiz), {
          final: { texto: 'Ir a la práctica', ir: () => { location.hash = '#m7-practica'; } }
        })
      };
      this.herramientas = herramientas;
      const practica = MA.Practica.crear($('.m7-practica', raiz), {
        datos: C,
        modulo: 'm7',
        ayudaCampo: 'Solo el número, sin la unidad: ya está al lado. Sirven la coma o el punto decimal (2,5 o 2.5) y las fracciones (1/2).',
        // Tipo examen y retos: primero un intento completo; las pistas y la solución se abren después
        primeroIntentar: ['examen', 'reto'],
        // Se sigue practicando el descarte de la clase 6: una × al lado de cada opción la tacha
        tachar: true,
        abrirHerramienta(ej, numero) {
          const h = ej.herramienta;
          herramientas[h.mesa].cargarProblema(h.problema, {
            etiqueta: `Ejercicio ${numero} de la práctica`,
            textoVolver: 'Volver a la práctica',
            textoFinal: `Volver al ejercicio ${numero}`,
            volver: () => { location.hash = '#m7-practica'; practica.irA(ej.id); }
          });
          irMesa();
        }
      });
      this.practica = practica;

      MA.bus.on('progreso', () => this.pintarProgreso());
      this.pintarProgreso();
    },
    pintarProgreso() {
      if (!this.raiz) return;
      const p = progreso();
      ['ideas', 'herramientas', 'practica'].forEach(k => { $(`[data-prog="${k}"]`, this.raiz).textContent = `${p[k][0]} de ${p[k][1]}`; });
      SECCIONES.forEach(s => {
        const [h, t] = p[s.id];
        $(`.pestana[data-sec="${s.id}"] .pt-ok`, this.raiz).innerHTML = h === t ? icono('check') : '';
      });
    },
    mostrar(seccion, extra) {
      const valida = id => SECCIONES.some(s => s.id === id);
      const guardada = MA.almacen.leer('m7.seccion', 'ideas');
      const sec = valida(seccion) ? seccion : valida(guardada) ? guardada : 'ideas';
      MA.almacen.guardar('m7.seccion', sec);
      if (sec !== 'ideas' && this.presentacion) this.presentacion.salir();
      $$('.m7-seccion', this.raiz).forEach(el => { el.hidden = el.dataset.sec !== sec; });
      $$('.pestana', this.raiz).forEach(a => a.setAttribute('aria-selected', String(a.dataset.sec === sec)));
      const i = SECCIONES.findIndex(s => s.id === sec);
      const ant = SECCIONES[i - 1], sig = SECCIONES[i + 1];
      $('.pie-seccion', this.raiz).innerHTML = `
        ${ant ? `<a class="btn btn-secundario" href="#m7-${ant.id}">${icono('flechaI')}${ant.nombre}</a>` : '<span></span>'}
        ${sig ? `<a class="btn" href="#m7-${sig.id}">Siguiente sección: ${sig.nombre.charAt(0).toLowerCase() + sig.nombre.slice(1)}${icono('flechaD')}</a>` : `<a class="btn btn-secundario" href="#inicio">Volver al panel general${icono('flechaD')}</a>`}`;
      if (sec === 'ideas' && extra && this.presentacion) this.presentacion.irParte(extra);
      if (sec === 'practica' && this.practica) this.practica.anunciar();
      return sec;
    }
  };

  MA.vistasModulo.m7 = vista;
})();
