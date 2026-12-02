/* =====================================================================
   Clase 10 · ideas clave (diapositivas del módulo 9)
   ---------------------------------------------------------------------
   Cuatro bloques cortos:
     parte 1 (diapositivas 1-9)    -> recordar sin mirar (unas flechas,
                                      una reacción y una concentración),
                                      tres apuestas, la escala del pH y
                                      los indicadores, antes de los
                                      retos 1 y 2 de la mesa de pH
     parte 2 (diapositivas 10-14)  -> el pH y las potencias de 10: cada
                                      punto es 10 veces, antes de los
                                      retos 3 y 4
     parte 3 (diapositivas 15-18)  -> diluir, las bases (la regla del 14)
                                      y neutralizar, antes de los retos
                                      5 a 8
     parte 4 (diapositivas 19-23)  -> las partículas, los cambios de
                                      estado, la curva de calentamiento
                                      y la presión, antes de los retos
                                      de la curva
   Tres apuestas en las que la intuición falla: diluir un ácido nunca lo
   vuelve básico, dos puntos de pH son 100 veces y el agua que hierve no
   sube de temperatura aunque se suba el fuego.
   La diapositiva 4 vuelve sobre los reactivos y los productos: en la
   clase 9 los entendió y después no los recordaba. La neutralización
   (diapositiva 17) los vuelve a usar.
   Química a nivel ICFES, más lo que un examen de admisión puede pedir
   con calculadora: el pH desde [H⁺] y desde [OH⁻] (la regla del 14), y
   la tecla log. Fuera: ácidos débiles, Ka y soluciones amortiguadoras.
   Los ejemplos de aquí no se repiten en las mesas ni en la práctica: si
   ya los vio, respondería de memoria.
   Las diapositivas le hablan de usted al estudiante.
   Respuestas tapadas: lo que se pregunta en clase no se ve hasta
   revelarlo (MA.f.oculto, con «Revelar» o con la flecha).
   ===================================================================== */
(function () {
  'use strict';
  const MA = window.MA;
  const { icono } = MA;
  const { n, op, fr, mt, q, oculto, ocultoBloque } = MA.f;
  const C = MA.M9;
  const { P, H, OH, p10 } = C;
  const { fx, ecHtml } = MA.M8;
  const por = op('·'), igual = op('='), mas = op('+'), menos = op('−');

  const figura = (svg, clase = '') => `<div class="d-svg m5-d-fig m9-d-fig ${clase}">${svg}</div>`;
  const minuscula = t => t.charAt(0).toLowerCase() + t.slice(1);
  const turno = (titulo, items) => ({
    titulo: 'Su turno: ' + minuscula(titulo),
    clase: 'd-turno',
    html: `
      <div class="d-icono">${icono('matraz')}</div>
      <h2>Su turno: ${minuscula(titulo)}</h2>
      <ul class="d-lista">${items.map(t => `<li>${t}</li>`).join('')}</ul>`
  });
  const ZINC = 'Zn + 2HCl -> ZnCl2 + H2';
  const NEUTRA = 'HCl + NaOH -> NaCl + H2O';

  const DIAPOSITIVAS = [
    // ---------------- Parte 1 · la escala ----------------
    {
      titulo: 'Portada',
      html: `
        <div class="d-portada">
          <p class="d-kicker">Módulo 9 · clase 10</p>
          <h2>Química III: el pH y los estados de la materia</h2>
          <p class="d-sub">En este módulo va a poder:</p>
          <ul class="d-lista">
            <li>Decir si algo es ácido, neutro o básico, y leerlo en tablas e indicadores.</li>
            <li>Usar las potencias de 10 del pH: cuántas veces más ácido, y qué pasa al diluir o neutralizar.</li>
            <li>Leer una curva de calentamiento y explicar los cambios de estado con partículas.</li>
          </ul>
        </div>`
    },
    {
      titulo: 'Tres cosas de cabeza',
      html: `
        <h2>Antes de empezar: tres cosas de cabeza</h2>
        <p>En el papel, sin mirar nada de las clases anteriores.</p>
        <div class="d-tarjetas m9-d-tarjetas">
          <div class="d-tarjeta"><span class="d-num">Física</span>Una lámpara cuelga quieta del techo, de un cable. Las flechas que actúan sobre ella, con su nombre.</div>
          <div class="d-tarjeta"><span class="d-num">La reacción</span>${ecHtml(ZINC)}<br>¿Cuáles son los reactivos y cuáles los productos? ¿Cuántos átomos de hidrógeno hay a cada lado?</div>
          <div class="d-tarjeta"><span class="d-num">La cuenta</span>Se disuelven ${q(25, 'g')} de azúcar en ${q(225, 'g')} de agua. ¿Qué concentración tiene, en % m/m?</div>
        </div>`
    },
    {
      titulo: 'Compare: las flechas y la cuenta',
      html: `
        <h2>Compare con su papel: las flechas y la cuenta</h2>
        <div class="d-dos m9-d-figtexto">
          ${figura(C.lampara(3), 'm9-d-alta')}
          <div>
            <p>¿Quién la toca? ${oculto('El cable', 1)}</p>
            <p>¿Cuál flecha es más larga? ${oculto('Ninguna: iguales', 2)}</p>
            <p>¿Y el azúcar? ${oculto(mt(fr(n(25), n(250)), por, n(100), igual, q(10, '%')), 4)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Quieta: las flechas empatan. Y la concentración se divide entre toda la solución: 25 + 225 = 250 g.</p>', 5)}`
    },
    {
      titulo: 'Compare: la reacción',
      html: `
        <h2>Compare con su papel: la reacción</h2>
        <p class="m9-d-ec">${ecHtml(ZINC)}</p>
        <div class="d-dos m9-d-preguntas">
          <div>
            <p>¿Cuáles son los reactivos? ${oculto(`${fx('Zn')} y ${fx('HCl')}`, 1)}</p>
            <p>¿Y los productos? ${oculto(`${fx('ZnCl2')} y ${fx('H2')}`, 2)}</p>
          </div>
          <div>
            <p>¿Hidrógenos a la izquierda? ${oculto(mt(n(2), por, n(1), igual, n(2)), 3)}</p>
            <p>¿Y a la derecha? ${oculto(mt(n(1), por, n(2), igual, n(2)), 4)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado"><b>Reactivos:</b> lo que reacciona, a la izquierda de la flecha. <b>Productos:</b> lo que se produce, a la derecha.</p>', 5)}`
    },
    {
      titulo: 'Tres apuestas',
      html: `
        <h2>Tres apuestas</h2>
        <p>Escríbalas en el papel. Todavía no se corrigen: vuelven al final de la clase.</p>
        <div class="m5-apuestas">
          <div class="d-tarjeta"><span class="d-num">Apuesta 1</span>A un vaso de jugo de limón se le echa agua, y más agua, y más agua. ¿Puede llegar a volverse básico, con pH mayor que 7?</div>
          <div class="d-tarjeta"><span class="d-num">Apuesta 2</span>Una gaseosa tiene pH 3 y un café, pH 5. ¿Cuántas veces más ácida es la gaseosa?</div>
          <div class="d-tarjeta"><span class="d-num">Apuesta 3</span>Una olla de agua está hirviendo. Si se sube el fuego al máximo, ¿la temperatura del agua sigue subiendo mientras hierve?</div>
        </div>`
    },
    {
      titulo: 'La escala del pH',
      html: `
        <h2>La escala del pH: de 0 a 14</h2>
        ${figura(C.escala({ zonas: 3 }), 'm9-d-escala')}
        <div class="d-dos m9-d-preguntas">
          <div>
            <p>Por debajo de 7: ${oculto('ácido', 1)}</p>
            <p>En 7: ${oculto('neutro, como el agua pura', 2)}</p>
            <p>Por encima de 7: ${oculto('básico (o alcalino)', 3)}</p>
          </div>
          <div>
            <p>¿Qué es más ácido, pH 1 o pH 5? ${oculto('pH 1', 4)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Cuanto más lejos de 7, más fuerte: el ácido, hacia 0; la base, hacia 14.</p>', 5)}`
    },
    {
      titulo: 'Cosas de la casa',
      html: `
        <h2>Cosas de la casa</h2>
        ${figura(C.escala({ marcas: [
          { ph: 2, nombre: 'Limón' }, { ph: 3, nombre: 'Vinagre', lado: 'abajo' }, { ph: 7, nombre: 'Agua pura' },
          { ph: 7.4, nombre: 'Sangre', lado: 'abajo' }, { ph: 10, nombre: 'Jabón' }, { ph: 12.5, nombre: 'Límpido', lado: 'abajo' }
        ], etiqueta: 'La escala del pH con cosas de la casa: limón 2, vinagre 3, agua pura 7, sangre 7,4, jabón 10 y límpido 12,5.' }), 'm9-d-escala')}
        <div class="m9-d-tres m9-d-preguntas">
          <p>¿El vinagre? ${oculto('Ácido', 1)}</p>
          <p>¿La sangre? ${oculto('Básica, apenas', 2)}</p>
          <p>¿El límpido? ${oculto('Básico, y fuerte', 3)}</p>
        </div>
        ${ocultoBloque('<p class="d-destacado">Ácido: agrio, como el limón. Básico: amargo y jabonoso, como el jabón. En el laboratorio no se prueba nada.</p>', 4)}`
    },
    {
      titulo: 'Los indicadores',
      html: `
        <h2>Los indicadores: el color dice ácido o básico</h2>
        <div class="d-tabla-envoltura">
          <table class="d-tabla m9-d-tabla">
            <thead><tr><th scope="col">Indicador</th><th scope="col">En un ácido</th><th scope="col">En un neutro</th><th scope="col">En una base</th></tr></thead>
            <tbody>
              <tr><th scope="row">Papel tornasol</th><td>rojo</td><td>no cambia</td><td>azul</td></tr>
              <tr><th scope="row">Jugo de repollo morado</th><td>rojo o rosado</td><td>morado</td><td>verde o amarillo</td></tr>
            </tbody>
          </table>
        </div>
        <div class="d-dos m9-d-preguntas">
          <p>Un líquido pone azul el tornasol: ¿qué es? ${oculto('Básico', 1)}</p>
          <p>¿El tornasol dice el pH exacto? ${oculto('No: solo ácido o básico', 2)}</p>
        </div>
        ${ocultoBloque('<p class="d-destacado">Un indicador da un rango, no el número; para el número, un pHmetro. En las tablas del examen, cada color es un rango de pH.</p>', 3)}`
    },
    turno('La mesa de pH', ['En <b>La mesa de pH</b>: los retos 1 y 2.', 'Antes de cada clic: ácido, neutro o básico, y por qué.']),
    // ---------------- Parte 2 · las potencias de 10 ----------------
    {
      titulo: '¿Qué mide el pH?',
      html: `
        <h2>¿Qué mide el pH?</h2>
        <p>Un ácido suelta H<sup>+</sup> en el agua: hidrógenos sin su electrón. El pH dice cuánto H<sup>+</sup> hay: ${H}, en mol por litro.</p>
        <div class="d-tabla-envoltura">
          <table class="d-tabla m9-d-tabla m9-d-potencias">
            <thead><tr><th scope="col">pH</th><th scope="col">${H} en mol/L</th><th scope="col">Como potencia de 10</th></tr></thead>
            <tbody>
              <tr><th scope="row">1</th><td>0,1</td><td>${mt(p10(1))}</td></tr>
              <tr><th scope="row">2</th><td>0,01</td><td>${oculto(mt(p10(2)), 1)}</td></tr>
              <tr><th scope="row">3</th><td>0,001</td><td>${oculto(mt(p10(3)), 2)}</td></tr>
              <tr><th scope="row">7, el agua pura</th><td>0,0000001</td><td>${oculto(mt(p10(7)), 3)}</td></tr>
            </tbody>
          </table>
        </div>
        ${ocultoBloque(`<p class="d-destacado">El pH es el exponente, sin el menos: pH 3 es ${H} = ${mt(p10(3))}. Cuando el examen escribe M, quiere decir mol por litro.</p>`, 4)}`
    },
    {
      titulo: 'Cada punto, 10 veces',
      html: `
        <h2>Cada punto de pH es 10 veces</h2>
        <div class="d-dos m9-d-preguntas">
          <div>
            <p>pH 2: ${H} = 0,01</p>
            <p>pH 3: ${H} = 0,001</p>
          </div>
          <div>
            <p>¿Cuál tiene más H<sup>+</sup>? ${oculto('El de pH 2', 1)}</p>
            <p>¿Cuántas veces más? ${oculto('10 veces', 2)}</p>
            <p>¿Y pH 2 contra pH 4? ${oculto(mt(n(10), por, n(10), igual, n(100)), 3)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Menos pH, más H⁺, más ácido. Cada punto multiplica por 10: dos puntos son 100 veces; tres, 1000.</p>', 4)}`
    },
    {
      titulo: 'La segunda apuesta',
      html: `
        <h2>La segunda apuesta</h2>
        ${figura(C.escala({ marcas: [{ ph: 3, nombre: 'Gaseosa' }, { ph: 5, nombre: 'Café', lado: 'abajo' }], etiqueta: 'La escala del pH: la gaseosa en 3 y el café en 5.' }), 'm9-d-escala')}
        <div class="d-dos m9-d-preguntas">
          <p>¿Cuántos puntos de diferencia? ${oculto('2', 1)}</p>
          <p>¿Cuántas veces más ácida es la gaseosa? ${oculto(mt(n(10), por, n(10), igual, n(100)), 2)}</p>
        </div>
        ${ocultoBloque('<p class="d-destacado">No es «un poquito más»: es 100 veces más H⁺. La escala del pH va de 10 en 10. Segunda apuesta.</p>', 3)}`
    },
    {
      titulo: 'Con la calculadora',
      html: `
        <h2>Con la calculadora: ${mt(P.pH, igual, op('−'), C.pal('log'), H)}</h2>
        <p>Si el número de adelante es 1, el pH se lee directo. Si no, se usa la tecla log.</p>
        <div class="d-dos m9-d-preguntas">
          <div>
            <p>${H} = ${mt(n(2), por, p10(3))}</p>
            <p>¿Entre qué pH queda? ${oculto('Entre 2 y 3', 1)}</p>
          </div>
          <div>
            <p>En la calculadora: <span class="m9-teclas">(−) log ( 2 ×10ˣ (−) 3 ) =</span></p>
            <p>pH = ${oculto('2,7', 2)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">2 · 10⁻³ está entre 10⁻³ y 10⁻²: el pH queda entre 3 y 2. Antes de la calculadora, se estima entre qué enteros va: ese es el chequeo.</p>', 3)}`
    },
    turno('Las potencias de 10', ['En <b>La mesa de pH</b>: los retos 3 y 4.', 'Para cada pH: ¿cuántos lugares después de la coma va el 1?']),
    // ---------------- Parte 3 · diluir y neutralizar ----------------
    {
      titulo: 'Diluir',
      html: `
        <h2>Diluir: el pH se acerca a 7</h2>
        <p>Un vaso de jugo de limón, de pH 2, se diluye con agua.</p>
        <div class="d-dos m9-d-figtexto">
          ${figura(C.figVasos([
            { x: 26, base: 178, ph: 2, nivel: 0.14, nombre: 'Limón' },
            { x: 176, base: 178, ph: 3, nivel: 0.45, nombre: '10 veces', paso: 1 },
            { x: 326, base: 178, ph: 4, nivel: 0.92, nombre: '100 veces', paso: 2 }
          ], 'Tres vasos: el jugo de limón, diluido 10 veces y diluido 100 veces; el ámbar se aclara cada vez.'), 'm9-d-vasos')}
          <div>
            <p>¿Diluido 10 veces? ${oculto('pH 3', 1)}</p>
            <p>¿Diluido 100 veces? ${oculto('pH 4', 2)}</p>
            <p>¿Con muchísima agua, puede pasar de 7? ${oculto('No: se acerca a 7', 3)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Diluir acerca el pH a 7: el de un ácido sube y el de una base baja. Con agua, nunca se cruza el 7. Primera apuesta.</p>', 4)}`
    },
    {
      titulo: 'Las bases y la regla del 14',
      html: `
        <h2>Las bases: el OH⁻ y la regla del 14</h2>
        <p>Una base suelta OH<sup>−</sup> en el agua. Como el pH con el H<sup>+</sup>, el pOH es el exponente del OH<sup>−</sup>.</p>
        <p class="m9-d-regla">${mt(P.pH, mas, P.pOH, igual, n(14))}</p>
        <div class="d-dos m9-d-preguntas">
          <p>${OH} = ${mt(p10(3))}: pOH = ${oculto('3', 1)}</p>
          <p>pH = ${oculto(mt(n(14), menos, n(3), igual, n(11)), 2)}</p>
        </div>
        ${ocultoBloque('<p class="d-destacado">Si dan el OH⁻: primero el pOH, y el pH es lo que le falta para 14. pH 11: básica.</p>', 3)}`
    },
    {
      titulo: 'Neutralizar',
      html: `
        <h2>Neutralizar: un ácido con una base</h2>
        <p class="m9-d-ec">${ecHtml(NEUTRA)}</p>
        <div class="d-dos m9-d-preguntas">
          <div>
            <p>¿Los reactivos? ${oculto('Un ácido y una base', 1)}</p>
            <p>¿Los productos? ${oculto('Una sal y agua', 2)}</p>
          </div>
          <div>
            <p>¿Está balanceada? ${oculto('Sí: cuadra cada átomo', 3)}</p>
            <p>¿Qué pasa con el pH? ${oculto('Va hacia 7', 4)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Ácido + base → sal + agua. Con la cantidad justa queda neutro; con base de más, pasa de 7. Diluir con agua nunca cruza el 7; neutralizar sí puede.</p>', 5)}`
    },
    turno('Diluir y neutralizar', ['En <b>La mesa de pH</b>: los retos 5 a 8.', 'Antes de cada clic: ¿el pH sube o baja, y hasta dónde?']),
    // ---------------- Parte 4 · los estados de la materia ----------------
    {
      titulo: 'Las partículas en cada estado',
      html: `
        <h2>Las partículas en cada estado</h2>
        ${figura(C.figEstados(), 'm9-d-estados')}
        <div class="d-dos m9-d-preguntas">
          <div>
            <p>¿En cuál están más separadas? ${oculto('En el gas', 1)}</p>
            <p>¿Cambia la masa? ${oculto('No: cambia el espacio', 3)}</p>
          </div>
          <div>
            <p>Al hervir, ¿sigue siendo ${fx('H2O')}? ${oculto('Sí: no es reacción', 2)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Las partículas no cambian: solo se separan. Misma masa en más espacio: el gas es mucho menos denso.</p>', 4)}`
    },
    {
      titulo: 'Los cambios de estado',
      html: `
        <h2>Los cambios de estado</h2>
        ${figura(C.cambiosEstado({ sublimacion: 1 }), 'm9-d-cambios')}
        <p>De sólido a gas, sin pasar por líquido: ¿cómo se llama? ${oculto('Sublimación', 1)}</p>
        ${ocultoBloque('<p class="d-destacado">Calentando: fusión, evaporación y sublimación. Enfriando, al revés: condensación y solidificación.</p>', 2)}`
    },
    {
      titulo: 'La curva de calentamiento',
      html: `
        <h2>La curva de calentamiento del agua</h2>
        <div class="d-dos m9-d-figtexto m9-d-curva">
          ${figura(C.curvaCalor({ curvas: [{ c: { t0: -20, tf: 0, te: 100, t1: 120 } }], y: [-20, 120, 20], marcas: { tf: true, te: true }, rotulos: 3, etiqueta: 'Curva de calentamiento del agua: sube el hielo de −20 a 0 °C, un tramo plano en 0 °C, sube el agua líquida hasta 100 °C, un tramo plano largo en 100 °C y después sube el vapor.' }))}
          <div>
            <p>¿Qué pasa en el tramo plano de 0 °C? ${oculto('Se derrite el hielo', 1)}</p>
            <p>¿Y en el de 100 °C? ${oculto('Hierve', 2)}</p>
            <p>Con más fuego, ¿sube mientras hierve? ${oculto('No: sigue en 100 °C', 4)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">En un tramo plano cambia el estado y la temperatura no sube: el calor se gasta en separar las partículas. Tercera apuesta.</p>', 5)}`
    },
    {
      titulo: '¿Siempre hierve a 100 °C?',
      html: `
        <h2>¿Siempre hierve a 100 °C?</h2>
        <p>Al nivel del mar, el agua hierve a 100 °C. En Bogotá, a 2600 m de altura, hierve a unos 92 °C.</p>
        <div class="d-dos m9-d-preguntas">
          <p>¿Por qué en Bogotá hierve antes? ${oculto('Hay menos aire encima: menos presión', 1)}</p>
          <p>¿Un huevo se cocina más rápido o más lento allá? ${oculto('Más lento: el agua no pasa de 92 °C', 2)}</p>
        </div>
        ${ocultoBloque('<p class="d-destacado">La temperatura a la que hierve depende de la presión del aire encima: con menos presión, hierve a menos temperatura; con más, a más.</p>', 3)}`
    },
    turno('La curva de calentamiento', ['En <b>La curva de calentamiento</b>: los retos 1 a 3.', 'Después, preguntas reales del ICFES, con cronómetro.'])
  ];

  const PARTES = [
    { id: 'p1', nombre: 'Parte 1 · la escala', corto: 'Parte 1 · la escala del pH', desde: 0, hasta: 8, minutos: '13 min' },
    { id: 'p2', nombre: 'Parte 2 · potencias de 10', corto: 'Parte 2 · las potencias de 10', desde: 9, hasta: 13, minutos: '6 min' },
    { id: 'p3', nombre: 'Parte 3 · diluir y neutralizar', corto: 'Parte 3 · diluir y neutralizar', desde: 14, hasta: 17, minutos: '6 min' },
    { id: 'p4', nombre: 'Parte 4 · estados', corto: 'Parte 4 · los estados de la materia', desde: 18, hasta: 22, minutos: '6 min' }
  ];

  MA.Clase9 = { DIAPOSITIVAS, PARTES };
})();
