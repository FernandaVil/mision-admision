/* =====================================================================
   Módulo 8 · página completa (estequiometría II: la reacción química)
   Secciones: 1) ideas clave, 2) la mesa de reacciones, 3) práctica.
   Rutas: #m8-ideas (-p1 a -p4) · #m8-reacciones · #m8-practica
   ---------------------------------------------------------------------
   Por qué está armado así (decisiones pedagógicas)
   1. Química a nivel ICFES, no más alto: leer una ecuación, contar
      átomos, comprobar si cuadra y cuentas cortas con números redondos.
      Fuera: rendimiento, pureza, gases y la cadena larga de gramos de un
      reactivo a gramos de un producto.
   2. Dos ejemplos de la casa resuelven las apuestas: la sal de frutas
      en la balanza (la masa se conserva, si se cuenta el gas) y los
      sánduches (se acaba primero el que alcanza para menos recetas, no
      el que hay menos). La tercera apuesta, con los mismos gramos de
      hidrógeno y de oxígeno, se resuelve pasando a moles.
   3. Las trampas del ICFES tienen nombre propio: sumar o juntar el
      número de adelante con el de abajo (2H₂ no es H₄), cambiar el de
      abajo para balancear, hacer la receta con gramos y creer que el
      reactivo límite es el que tiene menos.
   4. Él resuelve a su manera, y casi siempre le sale. No se le cambia
      el camino: cada cosa tiene un chequeo que él mismo hace (contar los
      átomos de cada lado, sumar las masas, ver que lo que se usa no pase
      de lo que hay), y el chequeo le muestra dónde se rompe su camino
      cuando se rompe.
   5. La física no se olvida: la parte 1 abre con un diagrama de fuerzas
      de cabeza, y con el mol de la clase 8. Recordar sin mirar, en días
      distintos, es lo que fija.
   6. Transferencia gradual: modelo en la diapositiva, guiado en la mesa
      e independiente en el papel. Al balancear en la mesa, el conteo se
      ve solo al pulsar «Contar», para que cuente a propósito y no pruebe
      números a ciegas. La mesa trabaja sin calculadora; la práctica tipo
      examen, con ella y sin herramientas.
   ===================================================================== */
(function () {
  'use strict';
  const MA = window.MA;
  const { $, $$, crear, icono } = MA;
  const { op, fr, mt } = MA.f;
  const C = MA.M8;
  const { P, fx, term } = C;
  const igual = op('='), menos = op('−');

  const SECCIONES = [
    { id: 'ideas', nombre: 'Ideas clave', corto: 'Ideas', icono: 'libro' },
    { id: 'reacciones', nombre: 'La mesa de reacciones', corto: 'Reacciones', icono: 'matraz' },
    { id: 'practica', nombre: 'Práctica', corto: 'Práctica', icono: 'hoja' }
  ];

  function progreso() {
    const cuenta = (pref, ids) => [MA.progreso.contar(pref, ids), ids.length];
    const res = {
      ideas: cuenta('m8.ideas.', MA.Clase8.PARTES.map(p => p.id)),
      reacciones: cuenta('m8.reacciones.', C.RETOS_REACCIONES.map(x => x.id)),
      practica: cuenta('m8.prac.', C.EJERCICIOS.map(x => x.id))
    };
    // Las diapositivas no entran en el porcentaje: se completa con las herramientas y la práctica
    const todos = SECCIONES.filter(s => s.id !== 'ideas').map(s => res[s.id]);
    res.hechos = todos.reduce((s, x) => s + x[0], 0);
    res.total = todos.reduce((s, x) => s + x[1], 0);
    res.pct = res.total ? res.hechos / res.total : 0;
    res.herramientas = res.reacciones;
    return res;
  }

  const cabeza = (paso, titulo, entrada) => `
    <div class="seccion-cabeza">
      <span class="etiqueta">Paso ${paso} de ${SECCIONES.length}</span>
      <h2>${titulo}</h2>
      <p class="entrada">${entrada}</p>
    </div>`;

  function htmlIdeas() {
    return `
      ${cabeza(1, 'Ideas clave', 'Cuatro partes cortas: leer una ecuación, la masa se conserva y cómo se balancea, la receta de la reacción y qué se acaba primero, y lo mismo con gramos. Cada una va justo antes de sus retos en la mesa de reacciones.')}
      <div class="m8-presentacion"></div>
      <section class="tarjeta m2-reglas" aria-labelledby="m8-reglas-titulo">
        <h3 id="m8-reglas-titulo">Resumen de reglas</h3>
        <p class="texto-2">Para tener a mano al practicar.</p>
        <div class="m2-reglas-grilla">
          <div>
            <h4>Leer una ecuación</h4>
            <ul>
              <li>Reactivos (lo que se gasta) → productos (lo que se forma).</li>
              <li><b class="m8-azul">Adelante:</b> cuántas moléculas; multiplica todo.</li>
              <li><b class="m8-ambar">Abajo:</b> cuántos átomos de la letra de su izquierda; sin número, 1. ${term('H2', 2)} no es ${fx('H4')}.</li>
            </ul>
          </div>
          <div>
            <h4>La masa se conserva</h4>
            <ul>
              <li>Los átomos solo cambian de pareja: lo que entra es lo que sale, contando los gases.</li>
              <li>Balancear: solo los números de adelante, un elemento a la vez, y volver a contar.</li>
              <li>Cuadran los átomos, no las moléculas.</li>
            </ul>
          </div>
          <div>
            <h4>La receta</h4>
            <ul>
              <li>Los números de adelante son una receta en moléculas o en moles, nunca en gramos.</li>
              <li>Se escala como una de cocina: el doble de todo.</li>
            </ul>
          </div>
          <div>
            <h4>¿Qué se acaba primero?</h4>
            <ul>
              <li>Con gramos, primero a moles: ${mt(P.moles, igual, fr(P.gramos, P.masaMolar))}.</li>
              <li>¿Para cuántas recetas alcanza cada uno? ${mt(P.moles, op('÷'), P.adelante)}. El que alcanza para menos es el reactivo límite.</li>
              <li>Lo que sobra: ${mt(P.hay, menos, P.usa)}.</li>
            </ul>
          </div>
        </div>
      </section>`;
  }

  function htmlReacciones() {
    return `
      ${cabeza(2, 'La mesa de reacciones', 'Un recipiente con moléculas, una ecuación dibujada con sus átomos y las recetas de una reacción, antes y después de reaccionar. Antes de cada acción, se predice o se calcula en el papel.')}
      <ol class="pasos-concepto">
        <li><span class="pc-num">01</span><h3>Contar átomos</h3><p>El número de adelante por el de abajo. En ${term('CaCO3', 3)} hay 3 calcios, 3 carbonos y 3 · 3 = 9 oxígenos.</p></li>
        <li><span class="pc-num">02</span><h3>Solo los de adelante</h3><p>Para balancear se cambian los números de adelante. El de abajo no se toca: cambiaría la sustancia.</p></li>
        <li><span class="pc-num">03</span><h3>¿Para cuántas recetas alcanza?</h3><p>Lo que hay, dividido entre su número de adelante. El que alcanza para menos se acaba primero.</p></li>
      </ol>
      <div class="m8-mesa"></div>
      <div class="caja caja-ojo">
        <div class="caja-titulo">${icono('pista')}Los errores que hay que cazar</div>
        <ul class="m8-errores">
          <li>Sumar el de adelante con el de abajo: en ${term('CaCO3', 3)} no hay 6 oxígenos, sino 9.</li>
          <li>Juntar los números: ${term('H2', 2)} son dos moléculas de ${fx('H2')}, no una de ${fx('H4')}.</li>
          <li>Cambiar el de abajo para que cuadre: ${fx('H2O2')} ya no es agua.</li>
          <li>Hacer la receta con gramos: primero, a moles.</li>
          <li>«Se acaba primero el que hay menos.» Decide la receta, no la cantidad.</li>
        </ul>
      </div>
      <div class="caja caja-neutra">
        <div class="caja-titulo">${icono('info')}Cada cosa tiene su chequeo</div>
        <p>Cualquier camino vale si pasa el chequeo. Una ecuación: los átomos de cada elemento, a los dos lados. Una masa: lo que entra es lo que sale. Un reactivo límite: lo que se usa de cada uno no puede pasar de lo que hay.</p>
      </div>`;
  }

  function htmlPractica() {
    return `
      ${cabeza(3, 'Práctica', 'Quince ejercicios, del más sencillo al más parecido al examen, y cada vez con menos ayuda. Ninguno repite un ejemplo de la clase. Los básicos e intermedios van sin calculadora y pueden abrir la mesa. Desde el nivel tipo examen van como en el examen: con calculadora, de principio a fin, sin herramientas y con pistas que se abren después del primer intento. Unos 2 minutos por pregunta.')}
      <ol class="pasos-concepto">
        <li><span class="pc-num">01</span><h3>Contar antes de responder</h3><p>Si la pregunta es si algo cuadra, se cuentan los átomos de cada elemento a cada lado. No las moléculas.</p></li>
        <li><span class="pc-num">02</span><h3>Gramos, primero a moles</h3><p>La receta cuenta moles. Dos sustancias con los mismos gramos casi nunca tienen los mismos moles.</p></li>
        <li><span class="pc-num">03</span><h3>Comprobar al final</h3><p>Con la respuesta, el chequeo: ¿cuadran los átomos? ¿Lo que entra es lo que sale? ¿Alcanza lo que hay? En las opciones con «porque», también la razón.</p></li>
      </ol>
      <div class="m8-practica"></div>`;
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
            <span class="etiqueta">Módulo 8 de 9</span>
            <h1>Estequiometría II: la reacción química</h1>
            <p class="entrada">Cómo se lee una ecuación química, por qué la masa se conserva, cómo se balancea, y la receta de la reacción: cuánto se necesita, cuánto sale y qué se acaba primero. Con una mesa de reacciones y preguntas como las de los exámenes.</p>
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
          ${SECCIONES.map((s, i) => `<a class="pestana" role="tab" href="#m8-${s.id}" data-sec="${s.id}" aria-controls="m8-${s.id}"><span class="pt-num">${i + 1}</span><span class="pt-largo">${s.nombre}</span><span class="pt-corto">${s.corto}</span><span class="pt-ok"></span></a>`).join('')}
        </div>
        <section class="m1-seccion m8-seccion" id="m8-ideas" data-sec="ideas" role="tabpanel">${htmlIdeas()}</section>
        <section class="m1-seccion m8-seccion" id="m8-reacciones" data-sec="reacciones" role="tabpanel" hidden>${htmlReacciones()}</section>
        <section class="m1-seccion m8-seccion" id="m8-practica" data-sec="practica" role="tabpanel" hidden>${htmlPractica()}</section>
        <nav class="pie-seccion" aria-label="Navegación entre secciones"></nav>`;
      cont.appendChild(raiz);
      this.raiz = raiz;

      this.presentacion = MA.Presentacion.crear($('.m8-presentacion', raiz), {
        diapositivas: MA.Clase8.DIAPOSITIVAS,
        partes: MA.Clase8.PARTES,
        clave: 'm8.diapositiva',
        alTerminarParte: id => MA.progreso.marcar('m8.ideas.' + id)
      });
      const irMesa = () => {
        location.hash = '#m8-reacciones';
        setTimeout(() => $('.m8-mesa', raiz).scrollIntoView({ block: 'start' }), 60);
      };
      const herramientas = {
        reacciones: MA.Reacciones.crear($('.m8-mesa', raiz), {
          final: { texto: 'Ir a la práctica', ir: () => { location.hash = '#m8-practica'; } }
        })
      };
      this.herramientas = herramientas;
      const practica = MA.Practica.crear($('.m8-practica', raiz), {
        datos: C,
        modulo: 'm8',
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
            volver: () => { location.hash = '#m8-practica'; practica.irA(ej.id); }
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
      const guardada = MA.almacen.leer('m8.seccion', 'ideas');
      const sec = valida(seccion) ? seccion : valida(guardada) ? guardada : 'ideas';
      MA.almacen.guardar('m8.seccion', sec);
      if (sec !== 'ideas' && this.presentacion) this.presentacion.salir();
      $$('.m8-seccion', this.raiz).forEach(el => { el.hidden = el.dataset.sec !== sec; });
      $$('.pestana', this.raiz).forEach(a => a.setAttribute('aria-selected', String(a.dataset.sec === sec)));
      const i = SECCIONES.findIndex(s => s.id === sec);
      const ant = SECCIONES[i - 1], sig = SECCIONES[i + 1];
      $('.pie-seccion', this.raiz).innerHTML = `
        ${ant ? `<a class="btn btn-secundario" href="#m8-${ant.id}">${icono('flechaI')}${ant.nombre}</a>` : '<span></span>'}
        ${sig ? `<a class="btn" href="#m8-${sig.id}">Siguiente sección: ${sig.nombre.charAt(0).toLowerCase() + sig.nombre.slice(1)}${icono('flechaD')}</a>` : `<a class="btn btn-secundario" href="#inicio">Volver al panel general${icono('flechaD')}</a>`}`;
      if (sec === 'ideas' && extra && this.presentacion) this.presentacion.irParte(extra);
      if (sec === 'practica' && this.practica) this.practica.anunciar();
      return sec;
    }
  };

  MA.vistasModulo.m8 = vista;
})();
