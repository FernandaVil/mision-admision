/* =====================================================================
   Clase 9 · ideas clave (diapositivas del módulo 8)
   ---------------------------------------------------------------------
   Cuatro bloques cortos:
     parte 1 (diapositivas 1-7)    -> recordar sin mirar (un diagrama de
                                      fuerzas y el mol), tres apuestas y
                                      cómo se lee una ecuación, antes de
                                      los retos 1 a 3 de la mesa
     parte 2 (diapositivas 8-12)   -> la masa se conserva y cómo se
                                      balancea, antes de los retos 4 a 6
     parte 3 (diapositivas 13-16)  -> la receta y qué se acaba primero,
                                      antes de los retos 7 y 8
     parte 4 (diapositivas 17-20)  -> la masa molar y, con gramos,
                                      primero a moles, antes de los
                                      retos 9 y 10
   Dos ejemplos de la casa resuelven las apuestas: la sal de frutas en
   la balanza (la masa se conserva, si se cuenta el gas) y los sánduches
   (se acaba primero el que alcanza para menos recetas, no el que hay
   menos). La tercera, con gramos, se resuelve pasando a moles.
   Las palabras, siempre con el mismo sentido: átomo (N, O, Mg),
   molécula (N₂, O₂, H₂O), partícula (cualquiera de las dos, sin decir
   cuál) y sustancia (lo que se pesa). Donde se puede confundir, con
   apellido: «gas oxígeno, O₂». Mg y MgO no son moléculas: en el
   magnesio, el número de adelante cuenta átomos o unidades.
   Química a nivel ICFES: leer, contar, comprobar y cuentas cortas con
   números redondos. Fuera: rendimiento, pureza, gases y la cadena larga
   de gramos a gramos.
   Pocas palabras por diapositiva: las respuestas tapadas no se parten
   en dos renglones, así que van cortas, y lo demás se dice en clase.
   Los ejemplos de aquí no se repiten en la mesa ni en la práctica: si
   ya los vio, respondería de memoria.
   Las diapositivas le hablan de usted al estudiante.
   Respuestas tapadas: lo que se pregunta en clase no se ve hasta
   revelarlo (MA.f.oculto, con «Revelar» o con la flecha).
   ===================================================================== */
(function () {
  'use strict';
  const MA = window.MA;
  const { icono } = MA;
  const { n, op, mt, q, oculto, ocultoBloque } = MA.f;
  const C = MA.M8;
  const { P, fx, term, ecHtml } = C;
  const por = op('·'), igual = op('='), mas = op('+'), menos = op('−'), entre = op('÷');

  const figura = (svg, clase = '') => `<div class="d-svg m5-d-fig m8-d-fig ${clase}">${svg}</div>`;
  const minuscula = t => t.charAt(0).toLowerCase() + t.slice(1);
  const turno = (titulo, items) => ({
    titulo: 'Su turno: ' + minuscula(titulo),
    clase: 'd-turno',
    html: `
      <div class="d-icono">${icono('matraz')}</div>
      <h2>Su turno: ${minuscula(titulo)}</h2>
      <ul class="d-lista">${items.map(t => `<li>${t}</li>`).join('')}</ul>`
  });
  const METANO = 'CH4 + 2O2 -> CO2 + 2H2O';
  const CARBON = 'C + O2 -> CO2';
  const AGUA = 'H2 + O2 -> H2O';
  const AMONIACO = 'N2 + 3H2 -> 2NH3';

  const DIAPOSITIVAS = [
    // ---------------- Parte 1 · leer una ecuación ----------------
    {
      titulo: 'Portada',
      html: `
        <div class="d-portada">
          <p class="d-kicker">Módulo 8 · clase 9</p>
          <h2>Estequiometría II: la reacción química</h2>
          <p class="d-sub">En este módulo va a poder:</p>
          <ul class="d-lista">
            <li>Leer una ecuación química: qué reacciona, qué se forma y cuántos átomos hay.</li>
            <li>Revisar si una ecuación está balanceada, y balancear las sencillas.</li>
            <li>Usar la receta de la reacción para saber cuánto se necesita y qué se acaba primero.</li>
          </ul>
        </div>`
    },
    {
      titulo: 'Dos cosas de cabeza',
      html: `
        <h2>Antes de empezar: dos cosas de cabeza</h2>
        <p>En el papel, sin mirar nada de las clases anteriores.</p>
        <div class="d-tarjetas m8-d-tarjetas">
          <div class="d-tarjeta"><span class="d-num">Física</span>Un paracaidista baja con el paracaídas abierto, a velocidad constante. Las flechas que actúan sobre él, con su nombre.</div>
          <div class="d-tarjeta"><span class="d-num">Química</span>Un mol de gas oxígeno, ${fx('O2')}, pesa ${q(32, 'g')}. ¿Cuántos moles de ${fx('O2')} hay en ${q(64, 'g')}?</div>
        </div>
        <p class="d-nota">Para las flechas, la pregunta de siempre: ¿quién lo toca?</p>`
    },
    {
      titulo: 'Compare con su papel',
      html: `
        <h2>Compare con su papel</h2>
        <div class="d-dos m8-d-figtexto">
          ${figura(C.paracaidista(3), 'm8-d-alta')}
          <div>
            <p>¿Quién lo toca? ${oculto('El aire', 1)}</p>
            <p>¿Cuál flecha es más larga? ${oculto('Ninguna: iguales', 2)}</p>
            <p>¿Y los ${q(64, 'g')} de ${fx('O2')}? ${oculto(mt(n(64), entre, n(32), igual, q(2, 'mol')), 4)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Baja a velocidad constante: las flechas empatan. Que baje no quiere decir que el peso gane.</p>', 3)}`
    },
    {
      titulo: 'Tres apuestas',
      html: `
        <h2>Tres apuestas</h2>
        <p>Escríbalas en el papel. Todavía no se corrigen: vuelven al final de la clase.</p>
        <div class="m5-apuestas">
          <div class="d-tarjeta"><span class="d-num">Apuesta 1</span>Un vaso con agua está sobre una balanza. Se le echa una pastilla de sal de frutas y burbujea. Cuando termina, ¿la balanza marca más, menos o lo mismo?</div>
          <div class="d-tarjeta"><span class="d-num">Apuesta 2</span>Un sánduche lleva 2 tajadas de pan y 1 de queso. Hay 10 tajadas de pan y 6 de queso. ¿Qué se acaba primero?</div>
          <div class="d-tarjeta"><span class="d-num">Apuesta 3</span>Para formar agua se juntan 16 g de gas hidrógeno y 16 g de gas oxígeno. ¿Cuál se acaba primero: el hidrógeno, el oxígeno, o se acaban al tiempo?</div>
        </div>`
    },
    {
      titulo: 'La ecuación química',
      html: `
        <h2>La ecuación química</h2>
        <p>El gas de la estufa se quema así: ${ecHtml(METANO)}</p>
        ${figura(C.figEcuacion(METANO, 'Una molécula de metano y dos de oxígeno se convierten en una de dióxido de carbono y dos de agua.', { rotulos: 3 }), 'm8-d-ecuacion')}
        <div class="d-dos m8-d-preguntas">
          <p>¿Qué se gasta? ${oculto('Metano y oxígeno', 1)}</p>
          <p>¿Qué se forma? ${oculto(`${fx('CO2')} y agua`, 2)}</p>
        </div>
        ${ocultoBloque('<p class="d-destacado">A la izquierda, los <b>reactivos</b>: lo que se gasta. A la derecha, los <b>productos</b>: lo que se forma.</p>', 3)}`
    },
    {
      titulo: 'El número de adelante y el de abajo',
      html: `
        <h2>El número de adelante y el de abajo</h2>
        <div class="d-dos m8-d-figtexto">
          ${figura(C.dosFormas(1, 3), 'm8-d-alta')}
          <div>
            <p>En ${term('O2', 2)}, ¿cuántas moléculas? ${oculto('2', 1)}</p>
            <p>¿Cuántos átomos de oxígeno? ${oculto(mt(n(2), por, n(2), igual, n(4)), 2)}</p>
            <p>¿Es lo mismo que ${fx('O4')}? ${oculto('No: otra sustancia', 3)}</p>
            <p>En ${term('H2O', 2)}, ¿cuántos átomos de H? ${oculto(mt(n(2), por, n(2), igual, n(4)), 4)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado"><b class="m8-azul">Adelante:</b> cuántas moléculas; multiplica todo. <b class="m8-ambar">Abajo:</b> cuántos átomos de la letra de su izquierda; sin número, 1.</p>', 5)}`
    },
    turno('La mesa de reacciones', ['En <b>La mesa de reacciones</b>: los retos 1 a 3.', 'Primero la cuenta en el papel; después se escribe en la mesa.']),
    // ---------------- Parte 2 · la masa se conserva y balancear ----------------
    {
      titulo: '¿Se pierde masa?',
      html: `
        <h2>¿Se pierde masa?</h2>
        <div class="d-dos m8-d-figtexto">
          ${figura(C.salDeFrutas(1), 'm8-d-alta')}
          <div>
            <p>Al terminar, ¿marca más, menos o lo mismo? ${oculto('Menos', 1)}</p>
            <p>¿Se perdió masa? ${oculto('No: el gas se fue al aire', 2)}</p>
            <p>¿Y en una botella rígida bien tapada? ${oculto('Lo mismo', 3)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">La masa total nunca baja: el gas se escapa y deja de pesarse. Primera apuesta.</p>', 4)}`
    },
    {
      titulo: 'Los átomos cambian de pareja',
      html: `
        <h2>Los átomos solo cambian de pareja</h2>
        <div class="d-dos m8-d-figtexto m8-d-dosreac">
          <div>
            <h3 class="m8-d-sub">Reacción 1: el gas de la estufa</h3>
            <p>${ecHtml(METANO)}</p>
            <div class="d-tabla-envoltura">
              <table class="d-tabla m8-d-conteo">
                <thead><tr><th scope="col">Átomos</th><th scope="col">Izquierda</th><th scope="col">Derecha</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Carbono</th><td>${oculto('1', 1)}</td><td>${oculto('1', 1)}</td></tr>
                  <tr><th scope="row">Hidrógeno</th><td>${oculto('4', 2)}</td><td>${oculto(mt(n(2), por, n(2), igual, n(4)), 2)}</td></tr>
                  <tr><th scope="row">Oxígeno</th><td>${oculto(mt(n(2), por, n(2), igual, n(4)), 3)}</td><td>${oculto(mt(n(2), mas, n(2), igual, n(4)), 3)}</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h3 class="m8-d-sub">Reacción 2: el carbón que arde</h3>
            <p>${ecHtml(CARBON)}</p>
            <p>Arden ${q(12, 'g')} de carbón con ${q(32, 'g')} de gas oxígeno, sin que sobre nada. ¿Cuánto ${fx('CO2')} se forma?</p>
            <p>${oculto(mt(n(12), mas, n(32), igual, q(44, 'g')), 4)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Los mismos átomos a los dos lados: por eso, lo que entra es lo que sale.</p>', 5)}`
    },
    {
      titulo: 'Solo los de adelante',
      html: `
        <h2>Para balancear: solo los de adelante</h2>
        <p>El hidrógeno arde y forma agua. Sin balancear: ${ecHtml(AGUA)}</p>
        <div class="d-dos m8-d-figtexto">
          ${figura(C.figEcuacion(AGUA, 'Una molécula de hidrógeno y una de oxígeno a la izquierda; una de agua a la derecha.'))}
          <div>
            <p>¿Qué no cuadra? ${oculto('El oxígeno: 2 y 1', 1)}</p>
            <p>¿Se arregla con ${fx('H2O2')}? ${oculto('No: es agua oxigenada', 2)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Para balancear se cambian solo los números de adelante. El de abajo no se toca: cambiaría la sustancia.</p>', 3)}`
    },
    {
      titulo: 'Balancear por tanteo',
      html: `
        <h2>Balancear por tanteo</h2>
        <div class="d-tabla-envoltura">
          <table class="d-tabla m8-d-tanteo">
            <thead><tr><th scope="col">Paso</th><th scope="col">Ecuación</th><th scope="col">Hidrógeno</th><th scope="col">Oxígeno</th></tr></thead>
            <tbody>
              <tr><th scope="row">Contar</th><td>${ecHtml(AGUA)}</td><td>2 y 2</td><td class="m8-no">2 y 1</td></tr>
              <tr><th scope="row">Arreglar el oxígeno</th><td>${oculto(ecHtml('H2 + O2 -> 2H2O'), 1)}</td><td class="m8-no">${oculto('2 y 4', 2)}</td><td>${oculto('2 y 2', 1)}</td></tr>
              <tr><th scope="row">Arreglar el hidrógeno</th><td>${oculto(ecHtml('2H2 + O2 -> 2H2O'), 3)}</td><td>${oculto('4 y 4', 4)}</td><td>${oculto('2 y 2', 4)}</td></tr>
            </tbody>
          </table>
        </div>
        ${ocultoBloque('<p class="d-destacado">Un elemento a la vez, y después de cada cambio se vuelve a contar todo: arreglar uno puede desarreglar otro. Cuadran los átomos, no las moléculas: entran 3 y salen 2.</p>', 5)}`
    },
    turno('A balancear', ['En <b>La mesa de reacciones</b>: los retos 4 a 6.', 'Antes de tocar un número: ¿qué elemento no cuadra?']),
    // ---------------- Parte 3 · la receta ----------------
    {
      titulo: 'La receta de la reacción',
      html: `
        <h2>La receta de la reacción</h2>
        <p>El amoníaco de los abonos: ${ecHtml(AMONIACO)}</p>
        <div class="d-dos m8-d-figtexto">
          ${figura(C.figEcuacion(AMONIACO, 'Una molécula de nitrógeno y tres de hidrógeno forman dos de amoníaco.'))}
          <div>
            <p>En moléculas, en docenas o en moles: 1 de ${fx('N2')} con 3 de ${fx('H2')} dan 2 de ${fx('NH3')}.</p>
            <p>Con ${q(2, 'mol')} de ${fx('N2')}, ¿cuánto ${fx('H2')}? ${oculto(q(6, 'mol'), 1)}</p>
            <p>¿Y cuánto ${fx('NH3')} sale? ${oculto(q(4, 'mol'), 2)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Se escala como una receta de cocina: el doble de todo. Cuenta moléculas o moles, nunca gramos.</p>', 3)}`
    },
    {
      titulo: '¿Qué se acaba primero?',
      html: `
        <h2>¿Qué se acaba primero?</h2>
        <p>Un sánduche lleva 2 tajadas de pan y 1 de queso.</p>
        <div class="d-dos m8-d-figtexto">
          ${figura(C.sanduches(4))}
          <div>
            <p>¿Para cuántos alcanza el pan? ${oculto('5', 1)}</p>
            <p>¿Y el queso? ${oculto('6', 2)}</p>
            <p>¿Qué se acaba primero? ${oculto('El pan', 3)}</p>
            <p>¿Qué sobra? ${oculto('1 de queso', 4)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Se acaba primero el que alcanza para menos recetas, no el que hay menos. Segunda apuesta.</p>', 5)}`
    },
    {
      titulo: 'Lo mismo, con moléculas',
      html: `
        <h2>Lo mismo, con moléculas</h2>
        <p>${ecHtml(AMONIACO)}, con 4 moléculas de ${fx('N2')} y 6 de ${fx('H2')}.</p>
        ${figura(C.recetasAntesDespues({ ec: AMONIACO, hay: { N2: 4, H2: 6 } }, 3, 'Antes: 4 moléculas de nitrógeno y 6 de hidrógeno. Después: dos recetas, cada una con 2 moléculas de amoníaco, y sobran 2 de nitrógeno.'), 'm8-d-ancha')}
        <div class="d-dos m8-d-preguntas">
          <p>¿Para cuántas recetas alcanza? ${oculto(`${fx('N2')}: 4`, 1)} ${oculto(`${fx('H2')}: 2`, 2)}</p>
          <p>¿Qué sale y qué sobra? ${oculto(`4 ${fx('NH3')}; sobran 2 ${fx('N2')}`, 3)}</p>
        </div>
        ${ocultoBloque('<p class="d-destacado">El que se acaba primero es el <b>reactivo límite</b>: decide cuánto sale.</p>', 4)}`
    },
    turno('Las recetas', ['En <b>La mesa de reacciones</b>: los retos 7 y 8.', 'Para cada reactivo, la misma pregunta: ¿para cuántas recetas alcanza?']),
    // ---------------- Parte 4 · la masa molar y con gramos ----------------
    {
      titulo: 'La masa molar',
      html: `
        <h2>La masa molar: lo que pesa un mol</h2>
        <p class="d-nota">Un mol es un número fijo de partículas, como la docena es 12: 6,022 · 10²³.</p>
        <div class="d-tabla-envoltura">
          <table class="d-tabla m8-d-gramos">
            <thead><tr><th scope="col"><span class="sr-solo">Elemento</span></th><th scope="col">Un mol de átomos</th><th scope="col">Un mol de moléculas</th></tr></thead>
            <tbody>
              <tr><th scope="row">Nitrógeno</th><td>${fx('N')}: ${q(14, 'g')}</td><td>${fx('N2')}: ${q(28, 'g')}</td></tr>
              <tr><th scope="row">Hidrógeno</th><td>${fx('H')}: ${q(1, 'g')}</td><td>${fx('H2')}: ${oculto(mt(n(2), por, n(1), igual, q(2, 'g')), 1)}</td></tr>
              <tr><th scope="row">Oxígeno</th><td>${fx('O')}: ${q(16, 'g')}</td><td>${fx('O2')}: ${oculto(mt(n(2), por, n(16), igual, q(32, 'g')), 2)}</td></tr>
            </tbody>
          </table>
        </div>
        <p>¿Una sola molécula de ${fx('O2')} pesa ${q(32, 'g')}? ${oculto('No: eso pesa el mol entero', 3)}</p>
        ${ocultoBloque('<p class="d-destacado">La masa molar es lo que pesa el mol entero, no un átomo ni una molécula. Por eso se dice de qué fórmula.</p>', 4)}`
    },
    {
      titulo: 'Con gramos, primero a moles',
      html: `
        <h2>Con gramos, primero a moles</h2>
        <p>La tercera apuesta: ${ecHtml('2H2 + O2 -> 2H2O')}, con ${q(16, 'g')} de ${fx('H2')} y ${q(16, 'g')} de ${fx('O2')}.</p>
        <div class="d-tabla-envoltura">
          <table class="d-tabla m8-d-gramos">
            <thead><tr><th scope="col"><span class="sr-solo">Sustancia</span></th><th scope="col">Gramos</th><th scope="col">Masa molar</th><th scope="col">Moles</th><th scope="col">Alcanza para</th></tr></thead>
            <tbody>
              <tr><th scope="row">Hidrógeno, ${fx('H2')}</th><td>16 g</td><td>2 g/mol</td><td>${oculto(mt(n(16), entre, n(2), igual, n(8)), 1)}</td><td>${oculto(mt(n(8), entre, n(2), igual, n(4)) + ' recetas', 3)}</td></tr>
              <tr><th scope="row">Oxígeno, ${fx('O2')}</th><td>16 g</td><td>32 g/mol</td><td>${oculto(mt(n(16), entre, n(32), igual, n('0,5')), 2)}</td><td>${oculto(mt(n('0,5'), entre, n(1), igual, n('0,5')) + ' recetas', 3)}</td></tr>
            </tbody>
          </table>
        </div>
        <p>¿Cuál se acaba primero? ${oculto('El oxígeno, con los mismos gramos', 4)}</p>
        ${ocultoBloque('<p class="d-destacado">La receta cuenta moles, no gramos: cada molécula de O₂ pesa 16 veces más que una de H₂, así que en los mismos gramos hay 16 veces menos moléculas. Tercera apuesta.</p>', 5)}`
    },
    {
      titulo: 'Los pasos con gramos',
      html: `
        <h2>¿Qué se acaba primero? Los pasos</h2>
        <ol class="m8-d-pasos">
          <li><span>Gramos a moles:</span>${mt(P.moles, igual, P.gramos, entre, P.masaMolar)}</li>
          <li><span>Moles a recetas:</span>${mt(P.recetas, igual, P.moles, entre, P.adelante)}</li>
          <li>El que alcanza para menos recetas es el reactivo límite.</li>
          <li><span>Lo que sobra:</span>${mt(P.hay, menos, P.usa)}</li>
        </ol>
        <p class="d-nota">También vale ver cuánto necesita cada uno y si alcanza. Lo que nunca vale es comparar gramos.</p>`
    },
    turno('Con gramos', ['En <b>La mesa de reacciones</b>: los retos 9 y 10.', 'Después, la práctica, con cronómetro.'])
  ];

  const PARTES = [
    { id: 'p1', nombre: 'Parte 1 · leer', corto: 'Parte 1 · leer una ecuación', desde: 0, hasta: 6, minutos: '9 min' },
    { id: 'p2', nombre: 'Parte 2 · balancear', corto: 'Parte 2 · la masa se conserva', desde: 7, hasta: 11, minutos: '6 min' },
    { id: 'p3', nombre: 'Parte 3 · la receta', corto: 'Parte 3 · la receta', desde: 12, hasta: 15, minutos: '5 min' },
    { id: 'p4', nombre: 'Parte 4 · con gramos', corto: 'Parte 4 · la masa molar y los gramos', desde: 16, hasta: 19, minutos: '4 min' }
  ];

  MA.Clase8 = { DIAPOSITIVAS, PARTES };
})();
