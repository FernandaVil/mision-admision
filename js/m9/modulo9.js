/* =====================================================================
   Módulo 9 · página completa (química III: el pH y los estados de la
   materia)
   Secciones: 1) ideas clave, 2) la mesa de pH, 3) la curva de
   calentamiento, 4) práctica.
   Rutas: #m9-ideas (-p1 a -p4) · #m9-ph · #m9-calor · #m9-practica
   ---------------------------------------------------------------------
   Por qué está armado así (decisiones pedagógicas)
   1. Es la última clase de química, y la última antes del examen: el
      pH (un tema del correo) y los estados de la materia, que en los
      cuadernillos del ICFES salen tanto como la estequiometría y se
      responden leyendo una gráfica o un dibujo de partículas.
   2. Nivel ICFES, más lo que un examen de admisión con calculadora
      puede pedir: el pH desde el H⁺ y desde el OH⁻ (la regla del 14) y
      la tecla log. Fuera: ácidos débiles, Ka y soluciones amortiguadoras.
   3. Tres apuestas en las que la intuición falla, para que lo «fácil»
      deje de serlo: diluir un ácido nunca lo vuelve básico, dos puntos
      de pH son 100 veces, y el agua que hierve no se calienta más
      aunque se suba el fuego.
   4. Recordar sin mirar: abre con unas flechas, una reacción (reactivos
      y productos, que en la clase 9 entendió y después no recordaba) y
      una concentración. La neutralización vuelve a pedir los reactivos y
      los productos.
   5. Cada cosa tiene su chequeo: el pH de un ácido diluido no pasa de
      7; con la calculadora, antes se estima entre qué enteros queda; al
      neutralizar, se cuentan los átomos.
   6. Transferencia gradual: modelo en la diapositiva, guiado en la mesa
      e independiente en el papel. Las mesas trabajan sin calculadora;
      la práctica tipo examen, con ella y sin herramientas.
   Al final de las ideas clave va un repaso de toda la química (módulos
   7, 8 y 9), para la semana del examen.
   ===================================================================== */
(function () {
  'use strict';
  const MA = window.MA;
  const { $, $$, crear, icono } = MA;
  const { n, op, mt } = MA.f;
  const C = MA.M9;
  const { P, H, OH, p10 } = C;
  const { fx, term } = MA.M8;
  const igual = op('='), mas = op('+'), menos = op('−'), entre = op('÷');

  const SECCIONES = [
    { id: 'ideas', nombre: 'Ideas clave', corto: 'Ideas', icono: 'libro' },
    { id: 'ph', nombre: 'La mesa de pH', corto: 'pH', icono: 'matraz' },
    { id: 'calor', nombre: 'La curva de calentamiento', corto: 'Curva', icono: 'termometro' },
    { id: 'practica', nombre: 'Práctica', corto: 'Práctica', icono: 'hoja' }
  ];

  function progreso() {
    const cuenta = (pref, ids) => [MA.progreso.contar(pref, ids), ids.length];
    const res = {
      ideas: cuenta('m9.ideas.', MA.Clase9.PARTES.map(p => p.id)),
      ph: cuenta('m9.ph.', C.RETOS_PH.map(x => x.id)),
      calor: cuenta('m9.calor.', C.RETOS_CALOR.map(x => x.id)),
      practica: cuenta('m9.prac.', C.EJERCICIOS.map(x => x.id))
    };
    // Las diapositivas no entran en el porcentaje: se completa con las herramientas y la práctica
    const todos = SECCIONES.filter(s => s.id !== 'ideas').map(s => res[s.id]);
    res.hechos = todos.reduce((s, x) => s + x[0], 0);
    res.total = todos.reduce((s, x) => s + x[1], 0);
    res.pct = res.total ? res.hechos / res.total : 0;
    res.herramientas = [res.ph[0] + res.calor[0], res.ph[1] + res.calor[1]];
    return res;
  }

  const cabeza = (paso, titulo, entrada) => `
    <div class="seccion-cabeza">
      <span class="etiqueta">Paso ${paso} de ${SECCIONES.length}</span>
      <h2>${titulo}</h2>
      <p class="entrada">${entrada}</p>
    </div>`;

  // Toda la química de las clases 8, 9 y 10 en una tarjeta, para la semana del examen
  function htmlRepaso() {
    return `
      <details class="tarjeta m9-repaso">
        <summary>${icono('chevD', 'chev')}${icono('libro')}Repaso de toda la química: módulos 7, 8 y 9</summary>
        <div class="m2-reglas-grilla m9-repaso-grilla">
          <div>
            <h4>Mezclas y concentración</h4>
            <ul>
              <li>Sustancia pura: una sola clase de partícula. Mezcla homogénea: uniforme; heterogénea: se ven las partes.</li>
              <li>Concentración = soluto ÷ <b>toda</b> la solución · 100. Servir no la cambia; diluir no cambia el soluto.</li>
              <li>Más cantidad no es más concentración.</li>
              <li>Solubilidad: «en 100 g de agua»; con el doble de agua, cabe el doble. Lo que no cabe se va al fondo.</li>
              <li>Un experimento: qué se cambia, qué se mide y qué se deja igual.</li>
            </ul>
          </div>
          <div>
            <h4>El mol y la reacción</h4>
            <ul>
              <li>${mt(C.pal('moles'), igual, C.pal('gramos'), entre, C.pal('masa molar'))}. La masa molar de una molécula se suma contando los de abajo: ${fx('H2O')} = 2 · 1 + 16 = 18 g/mol.</li>
              <li>Reactivos (lo que reacciona) a la izquierda; productos (lo que se produce) a la derecha.</li>
              <li><b class="m8-azul">Adelante</b> cuenta moléculas y multiplica todo; <b class="m8-ambar">abajo</b> cuenta átomos. ${term('H2', 2)} no es ${fx('H4')}.</li>
              <li>La masa se conserva. Para balancear, solo los de adelante.</li>
              <li>La receta va en moles. Reactivo límite: el que alcanza para menos recetas, no el que hay menos.</li>
            </ul>
          </div>
          <div>
            <h4>El pH</h4>
            <ul>
              <li>Menor que 7, ácido; 7, neutro; mayor que 7, básico. Más lejos de 7, más fuerte.</li>
              <li>pH 3 es ${H} = ${mt(p10(3))} mol/L. Cada punto es 10 veces.</li>
              <li>Diluir acerca a 7 sin cruzarlo. Ácido + base → sal + agua.</li>
              <li>${mt(P.pH, mas, P.pOH, igual, n(14))}. Con la calculadora: ${mt(P.pH, igual, op('−'), C.pal('log'), H)}.</li>
            </ul>
          </div>
          <div>
            <h4>Estados y frases sueltas</h4>
            <ul>
              <li>Un cambio de estado no cambia las partículas: solo cuánto se separan. El gas es mucho menos denso.</li>
              <li>Tramo plano de una curva: cambia el estado y la temperatura no sube. Su altura identifica la sustancia.</li>
              <li>Menos presión, hierve a menos temperatura.</li>
              <li>Un gas que se calienta se expande; si se aprieta, ocupa menos.</li>
              <li>Rendimiento = lo que sale de verdad ÷ lo que debería salir · 100.</li>
              <li>En las opciones con «porque», revisar también la razón.</li>
            </ul>
          </div>
        </div>
      </details>`;
  }

  function htmlIdeas() {
    return `
      ${cabeza(1, 'Ideas clave', 'Cuatro partes cortas: la escala del pH, las potencias de 10, diluir y neutralizar, y los estados de la materia. Cada una va justo antes de sus retos.')}
      <div class="m9-presentacion"></div>
      <section class="tarjeta m2-reglas" aria-labelledby="m9-reglas-titulo">
        <h3 id="m9-reglas-titulo">Resumen de reglas</h3>
        <p class="texto-2">Para tener a mano al practicar.</p>
        <div class="m2-reglas-grilla">
          <div>
            <h4>La escala</h4>
            <ul>
              <li>Menor que 7: ácido. 7: neutro. Mayor que 7: básico.</li>
              <li>Cuanto más lejos de 7, más fuerte.</li>
              <li>Un indicador da un rango; con dos, se recorta más.</li>
            </ul>
          </div>
          <div>
            <h4>Las potencias de 10</h4>
            <ul>
              <li>pH 4 es ${H} = ${mt(p10(4))} = 0,0001 mol/L. M es mol por litro.</li>
              <li>Menos pH, más H⁺. Cada punto, 10 veces.</li>
              <li>Con la calculadora, antes se estima entre qué enteros queda.</li>
            </ul>
          </div>
          <div>
            <h4>Diluir y neutralizar</h4>
            <ul>
              <li>Diluir 10 veces: el pH se acerca 1 punto a 7, y nunca lo cruza.</li>
              <li>Con ${OH}: primero el pOH; ${mt(P.pH, igual, n(14), menos, P.pOH)}.</li>
              <li>Ácido + base → sal + agua: el pH va hacia 7.</li>
            </ul>
          </div>
          <div>
            <h4>Los estados</h4>
            <ul>
              <li>Las partículas no cambian: se separan o se juntan.</li>
              <li>Tramo plano: cambia el estado, y la temperatura no sube.</li>
              <li>Se funde y se solidifica a la misma temperatura; hierve y se condensa, también.</li>
              <li>Menos presión, hierve antes.</li>
            </ul>
          </div>
        </div>
      </section>
      ${htmlRepaso()}`;
  }

  function htmlPh() {
    return `
      ${cabeza(2, 'La mesa de pH', 'Vasos con distintas sustancias, la escala de 0 a 14 y una tabla con lo que se mide de cada uno. Antes de cada acción, se predice o se calcula en el papel.')}
      <ol class="pasos-concepto">
        <li><span class="pc-num">01</span><h3>¿Lejos o cerca de 7?</h3><p>Por debajo, ácido; por encima, básico. Cuanto más lejos, más fuerte.</p></li>
        <li><span class="pc-num">02</span><h3>Cada punto, 10 veces</h3><p>El pH es el exponente: pH 3 es ${mt(p10(3))} mol/L de H⁺. De pH 3 a pH 5 hay 100 veces.</p></li>
        <li><span class="pc-num">03</span><h3>Hacia 7</h3><p>Diluir acerca el pH a 7 sin cruzarlo. Una base con un ácido lo llevan hacia 7.</p></li>
      </ol>
      <div class="m9-mesa-ph"></div>
      <div class="caja caja-ojo">
        <div class="caja-titulo">${icono('pista')}Los errores que hay que cazar</div>
        <ul class="m7-errores">
          <li>«Más pH, más ácido.» Es al revés: el pH más bajo es el más ácido.</li>
          <li>Restar los pH y creer que esa es la respuesta: dos puntos no son el doble, son 100 veces.</li>
          <li>Contar los ceros en lugar de los lugares después de la coma: 0,001 es ${mt(p10(3))}.</li>
          <li>Creer que con mucha agua un ácido se vuelve básico.</li>
          <li>Confundir el pOH con el pH: el pH es lo que le falta al pOH para llegar a 14.</li>
        </ul>
      </div>
      <div class="caja caja-neutra">
        <div class="caja-titulo">${icono('info')}Cada cosa tiene su chequeo</div>
        <p>Un ácido diluido sigue por debajo de 7, y una base diluida, por encima. Con la calculadora, el pH queda entre los dos enteros de las potencias de 10 que lo rodean. En una neutralización, los átomos cuadran a los dos lados.</p>
      </div>`;
  }

  function htmlCalor() {
    return `
      ${cabeza(3, 'La curva de calentamiento', 'Una sustancia que se calienta (o se enfría) con una estufa que da siempre el mismo calor: la gráfica se va dibujando, y al lado se ven sus partículas.')}
      <ol class="pasos-concepto">
        <li><span class="pc-num">01</span><h3>El tramo plano</h3><p>Mientras cambia de estado, la temperatura no sube: el calor se gasta en separar las partículas.</p></li>
        <li><span class="pc-num">02</span><h3>La huella</h3><p>La altura de los tramos planos dice a qué temperatura se funde y a cuál hierve: con una tabla, identifica la sustancia.</p></li>
        <li><span class="pc-num">03</span><h3>La presión</h3><p>Con menos aire encima, hierve a menos temperatura; con más presión, a más.</p></li>
      </ol>
      <div class="m9-mesa-calor"></div>
      <div class="caja caja-ojo">
        <div class="caja-titulo">${icono('pista')}Los errores que hay que cazar</div>
        <ul class="m7-errores">
          <li>Creer que en el tramo plano la estufa se apagó: sigue dando calor.</li>
          <li>Creer que el gas pesa menos: tiene la misma masa, más separada.</li>
          <li>Creer que las partículas crecen o cambian al calentarse: solo se separan.</li>
          <li>«El agua siempre hierve a 100 °C»: solo al nivel del mar.</li>
        </ul>
      </div>`;
  }

  function htmlPractica() {
    return `
      ${cabeza(4, 'Práctica', 'Quince ejercicios, del más sencillo al más parecido al examen, y cada vez con menos ayuda. Ninguno repite un ejemplo de la clase. Los básicos e intermedios van sin calculadora y pueden abrir una mesa. Desde el nivel tipo examen van como en el examen: con calculadora, de principio a fin, sin herramientas y con pistas que se abren después del primer intento. Unos 2 minutos por pregunta.')}
      <ol class="pasos-concepto">
        <li><span class="pc-num">01</span><h3>Ubicar en la escala</h3><p>Antes de calcular, ¿es ácido o básico? ¿Más cerca o más lejos de 7?</p></li>
        <li><span class="pc-num">02</span><h3>Contar los lugares</h3><p>Con potencias de 10, el pH dice cuántos lugares después de la coma va el 1. Cada punto, 10 veces.</p></li>
        <li><span class="pc-num">03</span><h3>Comprobar al final</h3><p>¿Tiene sentido? Un ácido diluido no pasa de 7; un gas no pierde masa. En las opciones con «porque», también la razón.</p></li>
      </ol>
      <div class="m9-practica"></div>`;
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
            <span class="etiqueta">Módulo 9 de 9</span>
            <h1>Química III: el pH y los estados de la materia</h1>
            <p class="entrada">Qué tan ácida o básica es una sustancia y cómo se lee en tablas e indicadores, el pH y las potencias de 10, qué pasa al diluir y al neutralizar, y los estados de la materia: las partículas, los cambios de estado y la curva de calentamiento. Con una mesa de pH, una curva que se dibuja sola y preguntas como las de los exámenes.</p>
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
          ${SECCIONES.map((s, i) => `<a class="pestana" role="tab" href="#m9-${s.id}" data-sec="${s.id}" aria-controls="m9-${s.id}"><span class="pt-num">${i + 1}</span><span class="pt-largo">${s.nombre}</span><span class="pt-corto">${s.corto}</span><span class="pt-ok"></span></a>`).join('')}
        </div>
        <section class="m1-seccion m9-seccion" id="m9-ideas" data-sec="ideas" role="tabpanel">${htmlIdeas()}</section>
        <section class="m1-seccion m9-seccion" id="m9-ph" data-sec="ph" role="tabpanel" hidden>${htmlPh()}</section>
        <section class="m1-seccion m9-seccion" id="m9-calor" data-sec="calor" role="tabpanel" hidden>${htmlCalor()}</section>
        <section class="m1-seccion m9-seccion" id="m9-practica" data-sec="practica" role="tabpanel" hidden>${htmlPractica()}</section>
        <nav class="pie-seccion" aria-label="Navegación entre secciones"></nav>`;
      cont.appendChild(raiz);
      this.raiz = raiz;

      this.presentacion = MA.Presentacion.crear($('.m9-presentacion', raiz), {
        diapositivas: MA.Clase9.DIAPOSITIVAS,
        partes: MA.Clase9.PARTES,
        clave: 'm9.diapositiva',
        alTerminarParte: id => MA.progreso.marcar('m9.ideas.' + id)
      });
      const herramientas = {
        ph: MA.Laboratorio.crear($('.m9-mesa-ph', raiz), {
          retos: C.RETOS_PH, clave: 'm9.ph', sufijo: 'ph', titulo: 'La mesa de pH',
          final: { texto: 'Seguir con las ideas clave, parte 4', ir: () => { location.hash = '#m9-ideas-p4'; } }
        }),
        calor: MA.Laboratorio.crear($('.m9-mesa-calor', raiz), {
          retos: C.RETOS_CALOR, clave: 'm9.calor', sufijo: 'calor', titulo: 'La curva de calentamiento',
          final: { texto: 'Ir a la práctica', ir: () => { location.hash = '#m9-practica'; } }
        })
      };
      this.herramientas = herramientas;
      const practica = MA.Practica.crear($('.m9-practica', raiz), {
        datos: C,
        modulo: 'm9',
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
            volver: () => { location.hash = '#m9-practica'; practica.irA(ej.id); }
          });
          location.hash = '#m9-' + h.mesa;
          setTimeout(() => $('.m9-mesa-' + h.mesa, raiz).scrollIntoView({ block: 'start' }), 60);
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
      const guardada = MA.almacen.leer('m9.seccion', 'ideas');
      const sec = valida(seccion) ? seccion : valida(guardada) ? guardada : 'ideas';
      MA.almacen.guardar('m9.seccion', sec);
      if (sec !== 'ideas' && this.presentacion) this.presentacion.salir();
      $$('.m9-seccion', this.raiz).forEach(el => { el.hidden = el.dataset.sec !== sec; });
      $$('.pestana', this.raiz).forEach(a => a.setAttribute('aria-selected', String(a.dataset.sec === sec)));
      const i = SECCIONES.findIndex(s => s.id === sec);
      const ant = SECCIONES[i - 1], sig = SECCIONES[i + 1];
      $('.pie-seccion', this.raiz).innerHTML = `
        ${ant ? `<a class="btn btn-secundario" href="#m9-${ant.id}">${icono('flechaI')}${ant.nombre}</a>` : '<span></span>'}
        ${sig ? `<a class="btn" href="#m9-${sig.id}">Siguiente sección: ${sig.nombre.charAt(0).toLowerCase() + sig.nombre.slice(1)}${icono('flechaD')}</a>` : `<a class="btn btn-secundario" href="#inicio">Volver al panel general${icono('flechaD')}</a>`}`;
      if (sec === 'ideas' && extra && this.presentacion) this.presentacion.irParte(extra);
      if (sec === 'practica' && this.practica) this.practica.anunciar();
      return sec;
    }
  };

  MA.vistasModulo.m9 = vista;
})();
