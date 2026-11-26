/* =====================================================================
   Solo para el tutor · guion de la clase 8 (módulo 7, soluciones y el mol)
   ---------------------------------------------------------------------
   Lo carga únicamente la página del tutor (tutor-q7m2.html), igual que
   js/tutor.js. Mismo formato de pasos que las clases anteriores, más
   «estudiar»: la química explicada desde cero, para leer antes de la
   clase, porque el tutor tampoco la recuerda.
   Es la primera de tres clases de química, a nivel ICFES: conceptos,
   tablas, gráficas y cuentas cortas. Abre con un diagrama de fuerzas de
   cabeza, porque ya no quedan clases de física.
   Las preguntas del ICFES se citan solo por número y página: el
   repositorio es público, así que sus enunciados y figuras no se copian.
   Se muestran desde el cuadernillo en PDF.
   ===================================================================== */
(function () {
  'use strict';
  const MA = window.MA;

  MA.GuiaClase8 = {
    id: 'c8',
    nombre: 'Clase 8',
    titulo: 'Guion de la clase 8',
    entrada: 'Unos 80 minutos por videollamada, sin pausa: 3 minutos para un diagrama de fuerzas de cabeza, 23 de teoría en cuatro bloques cortos, 21 de mesa de mezclas, 22 de práctica con cinco preguntas del ICFES, y la revisión y el cierre. Es la primera clase de química, y no hace falta que la recuerdes del colegio: abajo está «Química desde cero», para leer antes. En cada bloque va la transferencia gradual: tú modelas en la diapositiva, él hace con guía en la mesa y después solo, en papel.',
    diapositivas: () => MA.Clase7.DIAPOSITIVAS,
    claveCheck: 'guia.check.c8',
    estudiar: {
      titulo: 'Química desde cero: para leer antes de la clase',
      entrada: 'Siete temas cortos, en el orden de la clase: qué es cada cosa, por qué, un ejemplo de la casa y lo que te puede preguntar. Unos 25 minutos de lectura. Con esto basta: la clase no pide nada más.',
      temas: [
        ['1. Átomos, moléculas y sustancias', [
          'Todo está hecho de partículas diminutas. Un <b>átomo</b> es la pieza más pequeña de un elemento: hidrógeno (H), oxígeno (O), carbono (C), hierro (Fe)… Hay un poco más de cien elementos, y son los de la tabla periódica.',
          'Los átomos se pegan entre sí y forman <b>moléculas</b>. La del agua, H₂O, tiene dos átomos de hidrógeno y uno de oxígeno: el número pequeño de abajo dice cuántos átomos de cada uno hay en la molécula.',
          'Una <b>sustancia pura</b> tiene una sola clase de partícula: todas sus moléculas son iguales. El agua destilada es pura aunque cada molécula tenga dos clases de átomos, porque todas las moléculas son la misma. Por eso su composición es fija: el agua siempre es H₂O.',
          'Una <b>mezcla</b> tiene dos o más sustancias, en la cantidad que sea: el agua de panela puede tener más o menos panela. Eso es lo que el ICFES llama «composición variable».',
          'En los dibujos de partículas (cajas con bolitas): si todas las partículas son iguales, es pura, aunque cada una tenga bolitas de colores distintos; si hay dos o más clases de partículas sueltas, es mezcla. Esa es la trampa de la diapositiva 5.'
        ]],
        ['2. Mezclas homogéneas y heterogéneas', [
          '<b>Homogénea:</b> uniforme, de una sola fase; no se distinguen las partes, ni con lupa. El agua de panela, el aire, la gasolina y las aleaciones de metales.',
          '<b>Heterogénea:</b> se ven las partes, o se separa en capas (fases). Agua con aceite, arena en agua, el sancocho.',
          'Una <b>solución</b> es una mezcla homogénea. Es la palabra que más se usa en la clase.',
          'La trampa: que algo se vea como una sola cosa no quiere decir que sea puro. El agua de mar es transparente y de una sola fase, pero al evaporarse deja sal: era una mezcla homogénea. Y si un líquido se separa en dos capas, es heterogéneo.'
        ]],
        ['3. Soluto, solvente y concentración', [
          'En una solución, el <b>soluto</b> es lo que se disuelve (casi siempre lo que hay menos: la panela, la sal, el azúcar, el gas de la gaseosa) y el <b>solvente</b> es donde se disuelve (casi siempre el agua).',
          '<b>Solución = soluto + solvente.</b> Las masas se suman: 50 g de panela en 450 g de agua dan 500 g de agua de panela.',
          'La <b>concentración</b> dice qué tan «cargada» está: qué parte de la solución es soluto. En porcentaje: % = soluto ÷ solución · 100. Con la panela, 50 ÷ 500 = 0,1, o sea 10 %.',
          '<b>% m/m</b> (masa en masa) es con gramos: gramos de soluto en cada 100 g de solución. <b>% v/v</b> (volumen en volumen) es con mililitros: el alcohol antiséptico al 70 % tiene 70 mL de alcohol en cada 100 mL. Se calculan igual.',
          'El error que más vas a ver: dividir entre el agua (50 ÷ 450) en lugar de toda la solución (50 ÷ 500). Si el enunciado dice «en 200 mL de solución», los 200 ya son todo; si dice «en 200 mL de agua», falta sumarle el soluto. En el ICFES aparece como «tantos mL por cada tantos mL de solución»: es la misma división.',
          'Para saber cuánto soluto hay, se hace al revés: el 12 % de 750 mL es 0,12 · 750 = 90 mL.',
          'Si pregunta por qué el alcohol y el agua no siempre suman exacto: es verdad, porque al mezclarse las moléculas se acomodan unas entre otras y el volumen queda un poco menor. En el examen se suman y no importa.'
        ]],
        ['4. Servir y diluir', [
          '<b>Servir no cambia la concentración.</b> Un pocillo servido de la olla es un pedazo de la misma mezcla: tiene menos panela y menos agua, en la misma proporción. Es igual de dulce. La olla tiene más panela, pero no está más concentrada.',
          '«Más cantidad no es más concentración» es la trampa favorita del ICFES: la pregunta 33 del cuadernillo 2019 la pone en dos de sus cuatro opciones.',
          '<b>Diluir es agregar solvente.</b> El soluto no cambia, porque el agua no trae ni se lleva panela: cambia la solución, y la concentración baja. Si la solución se duplica, la concentración queda a la mitad: 20 g en 200 g son el 10 %; con 200 g más de agua, 20 g en 400 g son el 5 %.',
          'Al revés, si se evapora agua, la concentración sube: así se hace el arequipe, o se espesa una salsa.'
        ]],
        ['5. Solubilidad', [
          'No cabe todo: hay un tope. La <b>solubilidad</b> es lo máximo que se disuelve en una cantidad de agua, a una temperatura. Las tablas casi siempre la dan «en 100 g de agua».',
          'Cuando se llega al tope, la solución está <b>saturada</b>, y lo que sobra se queda en el fondo, por mucho que se revuelva. Revolver solo hace que se disuelva más rápido, no que quepa más.',
          '<b>Proporción con el agua:</b> con el doble de agua cabe el doble; con la mitad, la mitad. Es la idea de la pregunta 2 del cuadernillo 2019.',
          '<b>Temperatura:</b> en casi todos los sólidos, en caliente cabe más (por eso el azúcar se disuelve mejor en el tinto caliente). Si una solución saturada en caliente se enfría, lo que ya no cabe sale en forma de cristales. A la sal de cocina casi no le importa la temperatura. Con los gases es al revés: una gaseosa caliente pierde el gas más rápido. No entra, pero sirve si pregunta.',
          '<b>Leer la gráfica:</b> abajo, la temperatura; al lado, cuánto cabe en 100 g de agua. Se busca la temperatura, se sube hasta la curva y se lee al lado. En la diapositiva 14, a 20 °C se disuelve más sal que nitrato, y a 60 °C, muchísimo más nitrato: lo que vale para una temperatura no vale para otra.'
        ]],
        ['6. Leer un experimento', [
          'Muchas preguntas del ICFES no piden química, sino leer el experimento: ¿qué cambia el estudiante?, ¿qué mide?, ¿qué deja igual?',
          'Lo que cambia es la causa; lo que mide, el efecto. En la gráfica, lo que cambia va abajo (el eje horizontal) y lo que mide, al lado (el vertical). El experimento estudia «el efecto de lo que cambia sobre lo que mide».',
          'La trampa: las opciones que lo dicen al revés, o que nombran algo que se dejó igual. Es la pregunta 31 del cuadernillo 2019, y la misma idea sirve en física y en biología.'
        ]],
        ['7. El mol', [
          'Los átomos son tan pequeños que no se cuentan uno por uno: se cuentan por paquetes, como los huevos por docenas. Ese paquete se llama <b>mol</b>. Un mol son 6,02 · 10²³ partículas (el número de Avogadro). No hace falta usarlo: basta con saber que es un número fijo.',
          '<b>Contar pesando:</b> en la ferretería no cuentan los clavos, los pesan. Si cada clavo pesa 5 g, un kilo tiene 1000 ÷ 5 = 200 clavos. Con los átomos es igual.',
          'La <b>masa molar</b> es lo que pesa un mol de una sustancia, en g/mol. El agua: 18 g/mol. En el examen casi siempre la dan; si no, se suma con la tabla periódica lo que pesa cada átomo: H₂O es 1 + 1 + 16 = 18.',
          '<b>Moles = gramos ÷ masa molar:</b> 54 g de agua ÷ 18 g/mol = 3 mol. Al revés, <b>gramos = moles · masa molar:</b> 2 mol de CO₂ · 44 g/mol = 88 g.',
          'Es la conversión del módulo 1: el factor unitario es 1 mol = 18 g, y los gramos se cancelan. Si da un número enorme (54 · 18 = 972 mol en 54 gramos), se multiplicó cuando había que dividir.',
          'Para qué sirve: en la clase 9, las ecuaciones químicas cuentan en moles («2 de hidrógeno con 1 de oxígeno»), y el mol es el puente entre lo que se pesa y lo que reacciona.'
        ]]
      ]
    },
    antes: [
      'Hay que publicar el módulo 7 antes de la clase. Confirma que en su plataforma aparece como disponible.',
      'Lee «Química desde cero», abajo. Con eso basta: no hace falta nada más.',
      'Prueba antes la mesa de mezclas: el reto 2 (se sirve un vaso al lado de la jarra, con el mismo color), el reto 5 (el azúcar que no cabe se va al fondo) y el reto 8 (la balanza con los paquetes de un mol).',
      'Calentamiento de unos 10 minutos, antes de la llamada: una ronda de «Prefijos: kilo, centi y mili» (módulo 1, rondas de práctica). Hoy hay gramos, kilos, mililitros y litros, y el mol es un factor unitario más.',
      'Que tenga papel, lápiz y la calculadora del examen.',
      'Ten abierto el cuadernillo de 2019 en las páginas de las cinco preguntas: 8, 17, 20, 5 y 19 (las preguntas 8, 27, 33, 2 y 31, en ese orden).',
      'Ten a mano un cronómetro: el del celular basta.'
    ],
    objetivos: [
      'Decir si algo es una sustancia pura o una mezcla, y si la mezcla es homogénea o heterogénea, también en un dibujo de partículas.',
      'Calcular la concentración de una solución en % m/m y en % v/v, dividiendo entre toda la solución, y sacar cuánto soluto hay en una cantidad dada.',
      'Explicar por qué servir no cambia la concentración y diluir sí, y calcular la concentración después de agregar agua.',
      'Leer una tabla o una gráfica de solubilidad: cuánto cabe, cuánto sobra y qué pasa con el doble de agua o con otra temperatura.',
      'Decir qué cambia, qué se mide y qué se deja igual en un experimento.',
      'Pasar de gramos a moles y de moles a gramos, con la masa molar dada.'
    ],
    enfoque: [
      'No tienes que saber química de antes: todo lo que dices está en las diapositivas y en «Química desde cero». Si pregunta algo que no está, la respuesta honesta es «eso no entra en el examen; lo miramos después».',
      'Es química de proporciones: porcentajes, una división y regla de tres. Los despejes aparecen poco: al sacar cuánto soluto hay (0,12 · 750) y al pasar de moles a gramos.',
      'Un solo ejemplo recorre la clase: el agua de panela. Úsalo cada vez que dude: ¿el pocillo es más dulce que la olla?',
      'La palabra clave es «toda la solución». Cada vez que divida, pregúntale: ¿eso es el agua o todo?',
      'Más cantidad no es más concentración: es la trampa del ICFES. Si dice que la olla está más concentrada porque tiene más, pregúntale cuál está más dulce.',
      'Recordar sin mirar: la clase abre con un diagrama de fuerzas de cabeza, sin repaso antes. La física ya no tiene clases propias, y así no se le olvida.',
      'Predecir antes de actuar: la mesa no cambia hasta que responde. Que diga su predicción en voz alta antes de tocar.',
      'La guía se retira: la mesa tiene mucha guía, el papel no tiene ninguna y la práctica tipo examen va con calculadora y sin herramienta.',
      'Cuida el reloj: a los 47 minutos empieza la práctica, pase lo que pase.'
    ],
    minimo: [
      ['Pura o mezcla', 'Una sola clase de partícula es una sustancia pura; dos o más, una mezcla. Si se ve uniforme, es homogénea (una solución); si se ven las partes, heterogénea.'],
      ['Concentración', '% = soluto ÷ solución · 100, y la solución es soluto + solvente. % m/m con gramos y % v/v con mililitros.'],
      ['Servir y diluir', 'Servir no cambia la concentración. Diluir no cambia el soluto: la solución crece y la concentración baja.'],
      ['Solubilidad', 'Lo máximo que cabe en 100 g de agua, a una temperatura. Con el doble de agua cabe el doble; lo que sobra se va al fondo. En caliente suele caber más.'],
      ['El mol', 'Un paquete de partículas. Moles = gramos ÷ masa molar; gramos = moles · masa molar.']
    ],
    guion: [
      {
        tiempo: '0–3 min', titulo: 'Recordar sin mirar: un diagrama de fuerzas de cabeza', comparte: 'Tú, con la presentación en pantalla completa', ruta: 'index.html#m7-ideas-p1', boton: 'Abrir la parte 1',
        pasos: [
          { t: 'accion', x: 'Comparte tu pantalla, abre el módulo 7, «Ideas clave», parte 1, y pulsa «Pantalla completa».' },
          { t: 'diapo', n: 1 },
          { t: 'tu', x: 'Hoy empezamos química. Pero antes, dos minutos de física, para que no se nos olvide.' },
          { t: 'diapo', n: 2 },
          { t: 'pregunta', x: 'En el papel y sin mirar nada: las flechas de la caja, con su nombre. Me dice cuando termine.', r: 'Dale 2 minutos. No le recuerdes nada antes: lo que salga solo es lo que de verdad se le quedó.' },
          { t: 'diapo', n: 3 },
          { t: 'pregunta', x: '¿Quién toca la caja? ¿Cuál flecha es más larga, el empuje o la fricción?', r: 'El piso y el empleado: peso, normal, empuje y fricción. El empuje y la fricción son iguales, porque va a velocidad constante. Si dice que gana el empuje «porque se mueve», es la idea de la clase 6: si las flechas se anulan, sigue como venía.' },
          { t: 'ojo', x: 'Anota qué falló. Si le salió el empuje más largo, vuelve a ponerle una situación así en la clase 9.' }
        ]
      },
      {
        tiempo: '3–10 min', titulo: 'Modelo: sustancias, mezclas, soluto y solvente', comparte: 'Tú', ruta: 'index.html#m7-ideas-p1', boton: 'Abrir la parte 1',
        pasos: [
          { t: 'diapo', n: 4 },
          { t: 'pregunta', x: 'Escriba las tres apuestas en el papel, con su respuesta. No las corrijo todavía.', r: 'Lo normal: que el pocillo queda menos dulce, que con agua cambian las dos cosas y que revolviendo cabe todo. No corrijas ni des pistas: vuelven al final.' },
          { t: 'diapo', n: 5 },
          { t: 'tu', x: 'Cada bolita es un átomo, la pieza más pequeña de un elemento. Los átomos se pegan y forman moléculas: la del agua tiene un oxígeno, el grande, y dos hidrógenos.' },
          { t: 'pregunta', x: '¿Cuál de las tres cajas es una mezcla? ¿Y la B, que tiene átomos distintos?', r: 'La C, porque tiene dos clases de partículas. La B es pura: todas sus partículas son iguales, aunque cada una tenga átomos distintos. Esa es la trampa de los dibujos de partículas.' },
          { t: 'diapo', n: 6 },
          { t: 'pregunta', x: 'El agua de mar es transparente, pero al secarse al sol deja sal. ¿Qué es?', r: 'Una mezcla homogénea: tenía sal disuelta. Que se vea como una sola cosa no quiere decir que sea pura.' },
          { t: 'diapo', n: 7 },
          { t: 'pregunta', x: 'En el agua de panela, ¿cuál es el soluto? ¿Y en una gaseosa?', r: 'La panela; en la gaseosa, el gas y el azúcar. El solvente casi siempre es el agua.' },
          { t: 'tu', x: 'La solución es soluto más solvente: las masas se suman. Eso lo vamos a usar todo el tiempo.' }
        ]
      },
      {
        tiempo: '10–16 min', titulo: 'Modelo: la concentración', comparte: 'Tú', ruta: 'index.html#m7-ideas-p2', boton: 'Abrir la parte 2',
        pasos: [
          { t: 'diapo', n: 8 },
          { t: 'pregunta', x: 'Son 50 g de panela en 450 g de agua. ¿Cuánto pesa la solución? ¿Qué porcentaje es panela?', r: '500 g y 10 %. Si divide 50 ÷ 450, pregúntale si la olla tiene solo agua. Ese es el error de toda la clase.' },
          { t: 'diapo', n: 9 },
          { t: 'pregunta', x: 'El alcohol dice «70 %». ¿Qué quiere decir? ¿Y cuánto alcohol tiene la botella de vino?', r: '70 mL de alcohol en cada 100 mL. En el vino, 0,12 · 750 = 90 mL: para sacar el 12 %, se multiplica por 0,12.' },
          { t: 'ojo', x: 'El % m/m es con gramos y el % v/v, con mililitros. Se calculan igual: no le des más vueltas.' },
          { t: 'diapo', n: 10 },
          { t: 'pregunta', x: '¿Qué concentración tiene el pocillo? ¿Cuánta panela trae?', r: 'El 10 %, la misma de la olla, y trae 0,10 · 200 = 20 g. Primera apuesta resuelta. Si dice que la olla está más concentrada «porque tiene más», pregúntale cuál está más dulce.' },
          { t: 'diapo', n: 11 },
          { t: 'pregunta', x: 'Se le agregan 200 g de agua. ¿Cambia la panela? ¿Cuánto pesa la solución? ¿Qué concentración queda?', r: 'No: siguen 20 g; la solución pesa 400 g, y 20 ÷ 400 · 100 = 5 %. El doble de solución, la mitad de concentración. Segunda apuesta resuelta.' },
          { t: 'diapo', n: 12 },
          { t: 'tu', x: 'Ahora usted: comparta la pantalla y abra «La mesa de mezclas».' },
          { t: 'accion', x: 'Sal de la pantalla completa (Esc) y deja de compartir.' }
        ]
      },
      {
        tiempo: '16–26 min', titulo: 'Guiado: la mesa de mezclas, retos 1 a 4', comparte: 'Él', ruta: 'index.html#m7-mezclas', boton: 'Abrir la mesa',
        pasos: [
          { t: 'el', x: 'Reto 1: echa el azúcar y calcula la solución y el porcentaje. Primero en el papel; después lo escribe en la mesa.' },
          { t: 'ojo', x: 'Si escribe 25 % (30 ÷ 120), la mesa le dice que dividió entre el agua. Deja que la mesa lo diga.' },
          { t: 'el', x: 'Reto 2: predice la concentración del vaso antes de servirlo. Después, cuánto azúcar trae.' },
          { t: 'pregunta', x: 'El vaso y la jarra tienen el mismo color. ¿Por qué?', r: 'Porque tienen la misma concentración: el vaso es un pedazo de la misma mezcla. El color dice qué tan cargada está, no cuánto hay.' },
          { t: 'el', x: 'Reto 3: diluir. Primero qué pasa con el azúcar; después la solución y la concentración nueva.' },
          { t: 'el', x: 'Reto 4: por volumen, «tantos mL por cada tantos mL», y comparar dos limpiadores.' },
          { t: 'pregunta', x: '¿Por qué no se puede comparar 45 mL con 20 %?', r: 'Porque 45 mL no es un porcentaje: es cuánto hay en 300 mL. Se comparan porcentajes con porcentajes. Es la idea de la pregunta 33 del cuadernillo, que va a resolver solo al final.' },
          { t: 'accion', x: 'Al terminar el reto 4 aparece «Seguir con las ideas clave, parte 3»: ahí vuelves a compartir tú.' }
        ]
      },
      {
        tiempo: '26–31 min', titulo: 'Modelo: la solubilidad y cómo leer un experimento', comparte: 'Tú', ruta: 'index.html#m7-ideas-p3', boton: 'Abrir la parte 3',
        pasos: [
          { t: 'accion', x: 'Vuelve a compartir: «Ideas clave», parte 3, en pantalla completa.' },
          { t: 'diapo', n: 13 },
          { t: 'pregunta', x: 'Son 50 g de sal en 100 g de agua, a 20 °C. ¿Cuánta se disuelve? ¿Y con 200 g de agua?', r: 'Se disuelven 36 g, y 14 g quedan en el fondo: está saturada. Con 200 g de agua caben 72 g: el doble de agua, el doble de sal. Tercera apuesta resuelta: no cabe todo.' },
          { t: 'diapo', n: 14 },
          { t: 'pregunta', x: '¿Qué dice cada eje? A 60 °C, ¿cuánto nitrato cabe? ¿Y en 50 g de agua?', r: 'Abajo, la temperatura, y al lado, los gramos que caben en 100 g de agua; lo dicen los rótulos de la gráfica. A 60 °C caben 110 g, y en 50 g de agua, 55 g. Que siga la línea con el dedo: desde 60 sube hasta la curva y va hacia el lado.' },
          { t: 'pregunta', x: 'A 20 °C, ¿cuál se disuelve más?', r: 'La sal: 36 g contra 30 g. Desde unos 25 °C gana el nitrato. Lo que vale para una temperatura no vale para otra.' },
          { t: 'diapo', n: 15 },
          { t: 'pregunta', x: '¿Qué cambia el estudiante? ¿Qué mide? ¿Qué deja igual?', r: 'Cambia la temperatura, mide cuánto azúcar se disuelve y deja igual la cantidad de agua. Estudia el efecto de la temperatura sobre la solubilidad. Esta idea sirve en muchas preguntas del ICFES, no solo de química.' },
          { t: 'diapo', n: 16 },
          { t: 'accion', x: 'Deja de compartir: ahora comparte él, con la mesa.' }
        ]
      },
      {
        tiempo: '31–37 min', titulo: 'Guiado: la mesa de mezclas, retos 5 a 7', comparte: 'Él', ruta: 'index.html#m7-mezclas', boton: 'Abrir la mesa',
        pasos: [
          { t: 'el', x: 'Reto 5: 250 g de azúcar en 100 g de agua. Predice, mira lo que se va al fondo y lo calcula.' },
          { t: 'el', x: 'Reto 6: con la mitad del agua cabe la mitad. Primero el tope; después la predicción.' },
          { t: 'ojo', x: 'Si en el reto 6 compara con 200 g, pregúntale: ¿200 g es el tope para cuánta agua?' },
          { t: 'el', x: 'Reto 7: calentar y enfriar. Que lea la tabla antes de cada predicción.' },
          { t: 'accion', x: 'Al terminar el reto 7 aparece «Seguir con las ideas clave, parte 4»: ahí compartes tú.' }
        ]
      },
      {
        tiempo: '37–42 min', titulo: 'Modelo: el mol', comparte: 'Tú', ruta: 'index.html#m7-ideas-p4', boton: 'Abrir la parte 4',
        pasos: [
          { t: 'accion', x: '«Ideas clave», parte 4, en pantalla completa.' },
          { t: 'diapo', n: 17 },
          { t: 'pregunta', x: 'Si cada clavo pesa 5 g, ¿cuántos hay en un kilo?', r: '1000 ÷ 5 = 200. Se cuenta pesando: se reparte el peso total entre lo que pesa uno.' },
          { t: 'tu', x: 'Con los átomos pasa lo mismo: son tan pequeños que se cuentan por paquetes, como la docena. El paquete se llama mol.' },
          { t: 'diapo', n: 18 },
          { t: 'pregunta', x: '¿Cuántos moles hay en 54 g de agua? ¿Cuánto pesan 2 mol de dióxido de carbono?', r: '54 ÷ 18 = 3 mol, y 2 · 44 = 88 g. Si multiplica 54 · 18, pregúntale: ¿972 paquetes en 54 gramos?' },
          { t: 'tu', x: 'Es la conversión del módulo 1: el factor 1 mol = 18 g, y los gramos se cancelan.' },
          { t: 'diapo', n: 19 },
          { t: 'accion', x: 'Deja de compartir: él abre la mesa.' }
        ]
      },
      {
        tiempo: '42–47 min', titulo: 'Guiado: la mesa de mezclas, retos 8 y 9', comparte: 'Él', ruta: 'index.html#m7-mezclas', boton: 'Abrir la mesa',
        pasos: [
          { t: 'el', x: 'Reto 8: los clavos de hierro. Primero qué cuenta va, después cuántos moles. Al responder aparecen los paquetes en la balanza.' },
          { t: 'el', x: 'Reto 9: al revés, de moles a gramos: se multiplica.' },
          { t: 'ojo', x: 'Si duda entre multiplicar y dividir, que piense en los paquetes: ¿busca cuántos paquetes hay (divide) o cuánto pesan (multiplica)?' }
        ]
      },
      {
        tiempo: '47–69 min', titulo: 'Independiente: dos ejercicios y cinco preguntas reales', comparte: 'Él, y tú con el cuadernillo', ruta: 'index.html#m7-practica', boton: 'Abrir la práctica',
        pasos: [
          { t: 'tu', x: 'Ahora como en el examen: solo, con calculadora y con cronómetro, unos 2 minutos por pregunta.' },
          { t: 'el', x: 'Ejercicios 9 (las soluciones P y R) y 12 (cuánta sal hay que pesar), en la plataforma.' },
          { t: 'ojo', x: 'En el 9, cada opción trae «porque»: que cace la razón falsa. Una de las opciones llega a la respuesta correcta por una razón falsa.' },
          { t: 'accion', x: 'Comparte tu pantalla con el cuadernillo de 2019, una pregunta a la vez. Anota lo que responde, sin decirle si está bien.' },
          { t: 'accion', x: 'Pregunta 8, página 8 (las sustancias 1 y 2). Entrena: homogénea o heterogénea. La que se ve de una sola fase y deja un sólido al evaporarse tenía algo disuelto; la que se separa en dos fases es heterogénea. Clave: A.' },
          { t: 'accion', x: 'Pregunta 27, página 17 (el acero y el diagrama). Entrena: seguir un diagrama pregunta por pregunta. Uniforme y con composición variable: mezcla homogénea. Clave: A.' },
          { t: 'accion', x: 'Pregunta 33, página 20 (los dos ácidos). Entrena: comparar en porcentaje. El que viene en «mL por cada mL» se pasa a porcentaje y se compara con el otro. Trampa: «más volumen, más concentración», en dos opciones. Clave: B.' },
          { t: 'accion', x: 'Pregunta 2, página 5 (el sólido M y la tabla). Entrena: con el doble de agua se disuelve el doble, a la misma temperatura; se busca en la tabla la mitad de lo que piden. Trampas: doblar o partir la temperatura. Clave: C.' },
          { t: 'accion', x: 'Pregunta 31, página 19 (la conductividad de una sal). Entrena: qué cambia y qué se mide. Cambia la concentración y se mide la conductividad, con la temperatura fija. Trampa: la opción que lo dice al revés. Clave: D.' },
          { t: 'ojo', x: 'Tú no intervienes. Si una pregunta se lleva más de 3 minutos, que la marque y siga: así también es el examen.' }
        ]
      },
      {
        tiempo: '69–75 min', titulo: 'Revisión: nombrar la trampa', comparte: 'Los dos',
        pasos: [
          { t: 'pregunta', x: 'En cada una que falló: ¿qué trampa tenía?', r: 'Que la nombre: dividir entre el agua, «más cantidad es más concentración», el tope de otra cantidad de agua, o lo que cambia y lo que se mide al revés. Importa más que la respuesta correcta.' },
          { t: 'pregunta', x: 'De las que le salieron bien, ¿cuál opción tachó primero, y por qué?', r: 'Que cuente el descarte en voz alta. Eso es lo que tiene que repetir solo en el examen.' }
        ]
      },
      {
        tiempo: '75–80 min', titulo: 'Cierre: las tres apuestas', comparte: 'Los dos', ruta: 'index.html#m7-ideas-p1', boton: 'Abrir la parte 1',
        pasos: [
          { t: 'accion', x: 'Vuelve a la diapositiva 4.' },
          { t: 'pregunta', x: 'Mire lo que escribió al principio. ¿Cuál apuesta cambió, y por qué?', r: 'Igual de dulce; cambia lo dulce, no el azúcar; no cabe todo. Que lo explique con la olla y el pocillo: este es su avance visible de hoy.' },
          { t: 'pregunta', x: 'Sin mirar: ¿cómo se calcula la concentración? ¿Y los moles?', r: 'Soluto entre toda la solución, por 100; gramos entre masa molar. Si lo dice solo, quedó.' },
          { t: 'tu', x: 'De tarea, unos 40 minutos: los ejercicios del módulo 7 que no hicimos. La próxima clase es la reacción química, y usa el mol de hoy.' },
          { t: 'pregunta', x: '¿Qué fue lo más útil de hoy? ¿Qué le costó más?', r: 'Anótalo para preparar la clase 9, que abre con un diagrama de fuerzas de cabeza y con el mol, sin mirar.' }
        ]
      }
    ],
    ajustes: [
      ['Si vas atrasado', 'A los 47 minutos empieza la práctica, pase lo que pase. Si a los 26 no terminó el reto 4, el 3 pasa a la tarea; si a los 37 no terminó el 7, el 7 va de tarea. Lo que no se salta: las diapositivas 8 (dividir entre toda la solución), 10 (servir no cambia), 13 (saturada y el doble de agua) y 18 (moles = gramos ÷ masa molar). Si la práctica se queda corta, las preguntas del ICFES van primero: el 9 y el 12 pueden ir de tarea.'],
      ['Si divide entre el agua', 'Pregúntale: ¿la olla tiene solo agua? La solución es todo lo que hay en la olla. Que escriba primero el renglón «solución = soluto + solvente».'],
      ['Si dice que la olla está más concentrada porque tiene más', 'Pregúntale cuál está más dulce, la olla o el pocillo. La cantidad dice cuánto hay; la concentración, qué tan cargada está.'],
      ['Si confunde el soluto con el solvente', 'El soluto es lo que se disuelve; el solvente, donde se disuelve. Casi siempre el solvente es el agua.'],
      ['Si multiplica cuando hay que dividir, o al revés', 'Que piense en los paquetes: si busca cuántos paquetes hay, divide; si busca cuánto pesan, multiplica. Y que mire el tamaño: 972 moles en 54 gramos no tiene sentido.'],
      ['Si pregunta qué es un mol de verdad', 'Un número fijo de partículas: 6,02 · 10²³, el número de Avogadro. Como la docena es 12, el mol es ese número. En el examen no hace falta usarlo.'],
      ['Si pregunta de dónde sale la masa molar', 'De la tabla periódica: se suma lo que pesa cada átomo. El agua, H₂O: 1 + 1 + 16 = 18 g/mol. En el examen casi siempre la dan.'],
      ['Si pregunta algo que no está en la clase', '«Eso no entra en el examen; lo miramos después.» La nomenclatura, la configuración electrónica y los gases quedan fuera a propósito.'],
      ['Si te sobra tiempo', 'Los ejercicios 13 (la sal que se enfría, con el doble de agua) o 15 (mezclar dos soluciones), con calculadora y sin herramientas.']
    ]
  };
})();
