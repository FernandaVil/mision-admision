/* =====================================================================
   Clase 8 · ideas clave (diapositivas del módulo 7)
   ---------------------------------------------------------------------
   Cuatro bloques cortos:
     parte 1 (diapositivas 1-7)    -> un diagrama de fuerzas de cabeza,
                                      tres apuestas, sustancias puras y
                                      mezclas, soluto y solvente
     parte 2 (diapositivas 8-12)   -> la concentración, antes de los
                                      retos 1 a 4 de la mesa
     parte 3 (diapositivas 13-16)  -> la solubilidad y cómo leer un
                                      experimento, antes de los retos 5 a 7
     parte 4 (diapositivas 17-19)  -> el mol, antes de los retos 8 y 9
   La física sigue viva sin clases propias: la parte 1 abre con un
   diagrama de cabeza, porque recordar sin mirar en días distintos es lo
   que le fija lo aprendido.
   Química a nivel ICFES: conceptos, leer tablas y gráficas, y cuentas
   cortas con números redondos. Un solo ejemplo de la casa recorre las
   diapositivas (el agua de panela) y resuelve las tres apuestas.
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
  const { n, op, fr, mt, q, oculto, ocultoBloque } = MA.f;
  const C = MA.M7;
  const { P } = C;
  const por = op('·'), igual = op('='), mas = op('+'), entre = op('÷');

  const figura = (svg, clase = '') => `<div class="d-svg m5-d-fig m7-d-fig ${clase}">${svg}</div>`;
  const formulaConc = mt(P.pct, igual, fr(P.soluto, P.solucion), por, n(100));

  const DIAPOSITIVAS = [
    // ---------------- Parte 1 · mezclas ----------------
    {
      titulo: 'Portada',
      html: `
        <div class="d-portada">
          <p class="d-kicker">Módulo 7 · clase 8</p>
          <h2>Estequiometría I: soluciones y el mol</h2>
          <p class="d-sub">En este módulo va a poder:</p>
          <ul class="d-lista">
            <li>Distinguir una sustancia pura de una mezcla.</li>
            <li>Calcular qué tan concentrada está una solución y leer cuánto se puede disolver.</li>
            <li>Pasar de gramos a moles, y de moles a gramos.</li>
          </ul>
        </div>`
    },
    {
      titulo: 'Un diagrama de cabeza',
      html: `
        <h2>Antes de empezar: un diagrama de cabeza</h2>
        <p>En el papel, sin mirar nada de las clases de física. Solo las flechas, con el nombre de cada una.</p>
        <div class="d-tarjeta m7-d-situacion">El empleado del depósito empuja una caja por el piso, y la caja avanza a velocidad constante. El piso tiene fricción.</div>
        <p class="d-nota">La pregunta de siempre: ¿quién la toca?</p>`
    },
    {
      titulo: 'Compare con su papel',
      html: `
        <h2>Compare con su papel</h2>
        <div class="d-dos">
          ${figura(C.empujon(3))}
          <div>
            <p>¿Quién toca la caja? ${oculto('El piso y el empleado', 1)}</p>
            <p>¿Cuál flecha es más larga, el empuje o la fricción? ${oculto('Iguales: avanza a velocidad constante, así que las flechas se anulan', 2)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Que se mueva no quiere decir que el empuje gane. Con velocidad constante, las flechas empatan.</p>', 4)}`
    },
    {
      titulo: 'Tres apuestas',
      html: `
        <h2>Tres apuestas</h2>
        <p>Escríbalas en el papel. Todavía no se corrigen: vuelven al final de la clase.</p>
        <div class="m5-apuestas">
          <div class="d-tarjeta"><span class="d-num">Apuesta 1</span>De una olla llena de agua de panela se sirve un pocillo. ¿El pocillo queda más dulce, menos dulce o igual de dulce que la olla?</div>
          <div class="d-tarjeta"><span class="d-num">Apuesta 2</span>A un vaso de limonada se le echa más agua. ¿Qué cambia: el azúcar que tiene, lo dulce que está, o las dos cosas?</div>
          <div class="d-tarjeta"><span class="d-num">Apuesta 3</span>En un vaso de agua se echa azúcar, cucharada tras cucharada, revolviendo bien. ¿Se puede disolver todo el azúcar que se quiera?</div>
        </div>`
    },
    {
      titulo: 'Sustancia pura o mezcla',
      html: `
        <h2>Sustancia pura o mezcla</h2>
        ${figura(C.particulas(), 'm7-d-ancha')}
        <p>Cada bolita es un átomo. ¿Cuál caja es una mezcla? ${oculto('La C: tiene dos clases de partículas', 1)}</p>
        <p>¿Y la B, con átomos distintos? ${oculto('Pura: todas sus partículas son iguales', 2)}</p>
        ${ocultoBloque('<p class="d-destacado"><b>Pura:</b> una sola clase de partícula. <b>Mezcla:</b> dos o más, en la cantidad que sea.</p>', 3)}`
    },
    {
      titulo: 'Homogénea o heterogénea',
      html: `
        <h2>Dos clases de mezcla</h2>
        <div class="d-dos m7-d-clases">
          <div class="d-tarjeta"><b>Homogénea:</b> uniforme, de una sola fase. Agua de panela, aire.</div>
          <div class="d-tarjeta"><b>Heterogénea:</b> se ven las partes. Agua con aceite, sancocho.</div>
        </div>
        <p>El agua de mar, al secarse, deja sal. ¿Qué es? ${oculto('Una mezcla homogénea', 1)}</p>
        ${ocultoBloque('<p class="d-destacado">Una <b>solución</b> es una mezcla homogénea, aunque se vea como una sola cosa.</p>', 2)}`
    },
    {
      titulo: 'Soluto y solvente',
      html: `
        <h2>Soluto y solvente</h2>
        <div class="d-dos">
          ${figura(C.figVasos([{ x: 40, base: 196, ancho: 150, alto: 170, cap: 600, soluto: 50, solvente: 450, nombre: 'Agua de panela' }], 'Un vaso con agua de panela: la panela disuelta tiñe el agua.'))}
          <div>
            <p><b>Soluto:</b> lo que se disuelve. <b>Solvente:</b> donde se disuelve; casi siempre, el agua.</p>
            <p>En el agua de panela, ¿cuál es el soluto? ${oculto('La panela', 1)}</p>
            <p>¿Y en una gaseosa? ${oculto('El gas y el azúcar', 2)}</p>
          </div>
        </div>
        ${ocultoBloque(`<p class="d-destacado">${mt(P.solucion, igual, P.soluto, mas, P.solvente)}: las masas se suman.</p>`, 3)}`
    },
    // ---------------- Parte 2 · concentración ----------------
    {
      titulo: 'La concentración',
      html: `
        <h2>¿Qué tan cargada está? La concentración</h2>
        <div class="d-dos">
          <div>
            <p>Dice qué parte de la solución es soluto:</p>
            <div class="d-pasos d-formula">${formulaConc}</div>
          </div>
          <div>
            <p>Una olla: ${q(50, 'g')} de panela en ${q(450, 'g')} de agua.</p>
            <p>¿Cuánto pesa la solución? ${oculto(q(500, 'g'), 1)}</p>
            <p>¿Qué porcentaje es panela? ${oculto(mt(n(50), entre, n(500), por, n(100), igual, q(10, '%')), 2)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Se divide entre toda la solución, no entre el agua: 50 ÷ 450 da otro número.</p>', 3)}`
    },
    {
      titulo: 'Por masa o por volumen',
      html: `
        <h2>Por masa o por volumen</h2>
        <div class="d-tabla-envoltura">
          <table class="d-tabla m7-d-tabla">
            <tbody>
              <tr><th scope="row">% m/m</th><td>gramos de soluto en cada 100 g de solución</td></tr>
              <tr><th scope="row">% v/v</th><td>mililitros de soluto en cada 100 mL de solución</td></tr>
            </tbody>
          </table>
        </div>
        <p>El alcohol antiséptico dice «70 %». ¿Qué quiere decir? ${oculto('70 mL de alcohol en cada 100 mL', 1)}</p>
        <p>Un vino dice «12 % vol.». ¿Cuánto alcohol hay en una botella de ${q(750, 'mL')}? ${oculto(mt(n('0,12'), por, n(750), igual, q(90, 'mL')), 2)}</p>
        <p class="d-nota">En el examen también aparece como «tantos mL por cada tantos mL de solución»: es la misma división.</p>`
    },
    {
      titulo: 'Servir no cambia la concentración',
      html: `
        <h2>Servir no cambia la concentración</h2>
        <div class="d-dos">
          ${figura(C.figVasos([
            { x: 30, base: 196, ancho: 150, alto: 170, cap: 600, soluto: 50, solvente: 450, nombre: 'Olla' },
            { x: 230, base: 196, ancho: 84, alto: 100, cap: 260, soluto: 20, solvente: 180, nombre: 'Pocillo', paso: 1 }
          ], 'La olla de agua de panela y el pocillo servido de ella, con el mismo color.'))}
          <div>
            <p>De la olla al ${q(10, '%')} se sirve un pocillo de ${q(200, 'g')}.</p>
            <p>¿Qué concentración tiene el pocillo? ${oculto('10 %, la misma de la olla', 1)}</p>
            <p>¿Cuánta panela trae? ${oculto(mt(n('0,10'), por, n(200), igual, q(20, 'g')), 2)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Más cantidad no es más concentración: la olla tiene más panela, pero el pocillo es igual de dulce. Primera apuesta.</p>', 3)}`
    },
    {
      titulo: 'Diluir: agregar agua',
      html: `
        <h2>Diluir: agregar agua</h2>
        <div class="d-dos">
          ${figura(C.figVasos([
            { x: 30, base: 196, ancho: 110, alto: 170, cap: 420, soluto: 20, solvente: 180, nombre: 'Antes' },
            { x: 200, base: 196, ancho: 110, alto: 170, cap: 420, soluto: 20, solvente: 380, nombre: 'Después', paso: 3 }
          ], 'El pocillo antes y después de agregarle agua: después hay más líquido y el color es más claro.'))}
          <div>
            <p>Al pocillo se le agregan ${q(200, 'g')} de agua.</p>
            <p>¿Cambia la panela? ${oculto('No: siguen 20 g', 1)}</p>
            <p>¿Cuánto pesa la solución? ${oculto(q(400, 'g'), 2)}</p>
            <p>¿Concentración? ${oculto(mt(n(20), entre, n(400), por, n(100), igual, q(5, '%')), 3)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Al diluir, el soluto no cambia: el doble de solución, la mitad de concentración.</p>', 4)}`
    },
    {
      titulo: 'Su turno: concentración',
      clase: 'd-turno',
      html: `
        <div class="d-icono">${icono('matraz')}</div>
        <h2>Su turno: la mesa de mezclas</h2>
        <ul class="d-lista">
          <li>En <b>La mesa de mezclas</b>: los retos 1 a 4.</li>
          <li>Primero la cuenta en el papel; después se comprueba en la mesa.</li>
        </ul>`
    },
    // ---------------- Parte 3 · solubilidad ----------------
    {
      titulo: 'Solubilidad: ¿cabe todo?',
      html: `
        <h2>Solubilidad: ¿cabe todo?</h2>
        <div class="d-dos">
          <div>
            <p>La <b>solubilidad</b> es lo máximo que se disuelve en una cantidad de agua, a una temperatura.</p>
            <p>Sal de cocina, a ${q(20, '°C')}: caben ${q(36, 'g')} en ${q(100, 'g')} de agua.</p>
          </div>
          <div>
            <p>Si se echan ${q(50, 'g')} de sal en ${q(100, 'g')} de agua, ¿cuánta se disuelve? ${oculto(q(36, 'g'), 1)}</p>
            <p>¿Y el resto? ${oculto('14 g, al fondo', 2)}</p>
            <p>¿Y con ${q(200, 'g')} de agua? ${oculto('72 g: el doble', 3)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">No cabe todo: la solución queda <b>saturada</b> y lo que sobra se va al fondo. Tercera apuesta.</p>', 4)}`
    },
    {
      titulo: 'Leer una gráfica de solubilidad',
      html: `
        <h2>Leer una gráfica de solubilidad</h2>
        <div class="d-dos m7-d-grafica">
          ${figura(C.curva(), 'm7-d-curva')}
          <div>
            <p>A ${q(60, '°C')}, ¿cuánto nitrato cabe en ${q(100, 'g')} de agua? ${oculto(q(110, 'g'), 1)}</p>
            <p>¿Y en ${q(50, 'g')} de agua? ${oculto('55 g: la mitad', 2)}</p>
            <p>A ${q(20, '°C')}, ¿cuál cabe más? ${oculto('La sal: 36 g contra 30 g', 3)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">En casi todos los sólidos, en caliente cabe más.</p>', 4)}`
    },
    {
      titulo: 'Leer un experimento',
      html: `
        <h2>Leer un experimento</h2>
        <div class="d-dos">
          <p class="d-tarjeta">Un estudiante disuelve azúcar en ${q(100, 'g')} de agua, a distintas temperaturas, y anota cuánto se disuelve en cada una.</p>
          <div>
            <p>¿Qué cambia? ${oculto('La temperatura', 1)}</p>
            <p>¿Qué mide? ${oculto('Cuánto azúcar se disuelve', 2)}</p>
            <p>¿Qué deja igual? ${oculto('La cantidad de agua', 3)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Estudia el efecto de lo que cambia sobre lo que mide. En la gráfica, lo que cambia va abajo. Ojo con las opciones al revés.</p>', 4)}`
    },
    {
      titulo: 'Su turno: solubilidad',
      clase: 'd-turno',
      html: `
        <div class="d-icono">${icono('matraz')}</div>
        <h2>Su turno: ¿cabe todo?</h2>
        <ul class="d-lista">
          <li>En <b>La mesa de mezclas</b>: los retos 5 a 7, con la tabla del azúcar.</li>
          <li>Antes de cada acción, la predicción.</li>
        </ul>`
    },
    // ---------------- Parte 4 · el mol ----------------
    {
      titulo: 'Contar pesando',
      html: `
        <h2>Contar pesando</h2>
        <p>En la ferretería no cuentan los clavos: los pesan.</p>
        <p>Si cada clavo pesa ${q(5, 'g')}, ¿cuántos hay en un paquete de ${q(1, 'kg')}? ${oculto(mt(n(1000), entre, n(5), igual, n(200)) + ' clavos', 1)}</p>
        ${ocultoBloque('<p>Los átomos son tan pequeños que tampoco se cuentan uno por uno: se cuentan por paquetes, como la docena. Ese paquete se llama <b>mol</b>.</p>', 2)}
        <p class="d-nota">Un mol son 6,02 · 10²³ partículas: un número enorme, que casi nunca hace falta usar.</p>`
    },
    {
      titulo: 'La masa molar',
      html: `
        <h2>La masa molar: lo que pesa un paquete</h2>
        <div class="d-dos">
          <div>
            <p>La da el enunciado: agua, ${q(18, 'g/mol')}; dióxido de carbono, ${q(44, 'g/mol')}.</p>
            <div class="d-pasos d-formula">${mt(P.moles, igual, fr(P.gramos, P.masaMolar))}</div>
          </div>
          <div>
            <p>¿Cuántos moles hay en ${q(54, 'g')} de agua? ${oculto(mt(n(54), entre, n(18), igual, q(3, 'mol')), 1)}</p>
            ${ocultoBloque(figura(C.figPaquetes(3, 18, 'Tres paquetes de 18 g: cada uno es un mol de agua.'), 'm7-d-paquetes'), 1)}
            <p>¿Cuánto pesan ${q(2, 'mol')} de dióxido de carbono? ${oculto(mt(n(2), por, n(44), igual, q(88, 'g')), 2)}</p>
          </div>
        </div>
        ${ocultoBloque('<p class="d-destacado">Es la conversión del módulo 1, con el factor 1 mol = 18 g.</p>', 3)}`
    },
    {
      titulo: 'Su turno: el mol',
      clase: 'd-turno',
      html: `
        <div class="d-icono">${icono('matraz')}</div>
        <h2>Su turno: contar pesando</h2>
        <ul class="d-lista">
          <li>En <b>La mesa de mezclas</b>: los retos 8 y 9.</li>
          <li>Después, la práctica, con cronómetro.</li>
        </ul>`
    }
  ];

  const PARTES = [
    { id: 'p1', nombre: 'Parte 1 · mezclas', corto: 'Parte 1 · sustancias y mezclas', desde: 0, hasta: 6, minutos: '10 min' },
    { id: 'p2', nombre: 'Parte 2 · concentración', corto: 'Parte 2 · la concentración', desde: 7, hasta: 11, minutos: '6 min' },
    { id: 'p3', nombre: 'Parte 3 · solubilidad', corto: 'Parte 3 · la solubilidad', desde: 12, hasta: 15, minutos: '5 min' },
    { id: 'p4', nombre: 'Parte 4 · el mol', corto: 'Parte 4 · el mol', desde: 16, hasta: 18, minutos: '5 min' }
  ];

  MA.Clase7 = { DIAPOSITIVAS, PARTES };
})();
