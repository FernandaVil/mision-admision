/* =====================================================================
   Solo para el tutor · guion de la clase 9 (módulo 8, la reacción química)
   ---------------------------------------------------------------------
   Lo carga únicamente la página del tutor (tutor-q7m2.html), igual que
   js/tutor.js. Mismo formato de pasos que las clases anteriores, más
   «estudiar»: la química explicada desde cero, para leer antes de la
   clase, porque el tutor tampoco la recuerda.
   Es la segunda de tres clases de química, a nivel ICFES: leer una
   ecuación, contar átomos, comprobar si cuadra y cuentas cortas. Abre
   con un diagrama de fuerzas y una cuenta del mol, de cabeza.
   Él resuelve a su manera y casi siempre le sale: el guion no le cambia
   el camino, le da un chequeo para cada cosa.
   Las preguntas del ICFES se citan solo por número y página: el
   repositorio es público, así que sus enunciados, figuras y datos no se
   copian. Se muestran desde el cuadernillo en PDF.
   ===================================================================== */
(function () {
  'use strict';
  const MA = window.MA;

  MA.GuiaClase9 = {
    id: 'c9',
    nombre: 'Clase 9',
    titulo: 'Guion de la clase 9',
    entrada: 'Unos 80 minutos por videollamada, sin pausa: 4 minutos para recordar sin mirar (un diagrama de fuerzas y una cuenta del mol), 20 de teoría en cuatro bloques cortos, 22 de mesa de reacciones, 22 de práctica con preguntas del ICFES, y la revisión y el cierre. No hace falta que recuerdes química: abajo está «Química desde cero, parte 2», para leer antes. En cada bloque va la transferencia gradual: tú modelas en la diapositiva, él hace con guía en la mesa y después solo, en papel.',
    diapositivas: () => MA.Clase8.DIAPOSITIVAS,
    claveCheck: 'guia.check.c9',
    estudiar: {
      titulo: 'Química desde cero, parte 2: la reacción química',
      entrada: 'Diez temas cortos: qué es cada cosa, por qué, un ejemplo de la casa y lo que te puede preguntar. Unos 30 minutos de lectura. El tema 2 fija cuatro palabras que se usan toda la clase, y el 7 repasa el mol de la clase 8 con una precisión que hoy importa; si quieres más, el tema 7 de «Química desde cero» sigue en el guion de la clase 8, arriba, en «Clase 8».',
      temas: [
        ['1. Qué es una reacción química', [
          'En una <b>reacción química</b>, unas sustancias se convierten en otras distintas. Los átomos de los reactivos se separan de sus parejas y se vuelven a juntar de otra manera: los átomos no cambian, cambian las parejas.',
          'Ejemplos de la casa: el gas de la estufa que se quema, un clavo que se oxida, la sal de frutas que burbujea, el agua oxigenada que hace espuma en una herida. Se nota porque sale un gas (burbujas), cambia el color, sale calor o luz, o aparece un sólido.',
          'No es reacción lo que solo cambia de forma o de estado: el hielo que se derrite sigue siendo agua, y el azúcar disuelto sigue siendo azúcar. Eso era la clase 8, las mezclas.'
        ]],
        ['2. Cuatro palabras: átomo, molécula, partícula y sustancia', [
          'Se usan toda la clase, y conviene decirlas siempre con el mismo sentido. <b>Átomo:</b> una unidad de un elemento, la más pequeña: N, O, Mg. En los dibujos de la plataforma, cada bolita con su letra. <b>Molécula:</b> dos o más átomos unidos: N₂, O₂, H₂O, CO₂.',
          '<b>Partícula:</b> la palabra comodín, para cualquier cosa diminuta (un átomo, una molécula o un ion, que es un átomo con carga) cuando no hace falta decir cuál. <b>Sustancia:</b> la materia que se ve, se mide y se pesa: el agua del vaso, el gas de la pipeta.',
          'Por qué el oxígeno se llama igual siendo átomo (O) y molécula (O₂): en la naturaleza, el oxígeno, el nitrógeno y el hidrógeno casi nunca andan solos, sino en pareja. El gas del aire es O₂, y a eso se le dice «oxígeno» a secas. Cuando se pueda confundir, se le pone el apellido: «un átomo de nitrógeno» (N) frente a «una molécula de nitrógeno» o «gas nitrógeno» (N₂). Con los gramos importa: un mol de N pesa 14 g, y uno de N₂, 28 g (tema 7).',
          'Los metales no forman moléculas. En 2Mg + O₂ → 2MgO, el Mg son átomos sueltos de magnesio, y el MgO no es una molécula sino una <b>unidad</b> de óxido de magnesio: es un compuesto iónico, una red de magnesios y oxígenos ordenados de a uno, como la sal de cocina. Por eso no se dice «moléculas de magnesio» ni «moléculas de MgO». Lo mismo con el hierro, el calcio y sus óxidos. Para las cuentas da igual: el número de adelante se usa igual.'
        ]],
        ['3. Cómo se lee una ecuación', [
          'Una <b>ecuación química</b> es la receta escrita de una reacción. La del gas de la estufa, el metano: CH₄ + 2O₂ → CO₂ + 2H₂O.',
          'A la izquierda de la flecha van los <b>reactivos</b>: lo que se gasta (metano y oxígeno). A la derecha, los <b>productos</b>: lo que se forma (dióxido de carbono y agua). La flecha se lee «se convierte en» o «produce», y el + se lee «con» o «y».',
          'A veces cada fórmula trae una letra entre paréntesis: (s) sólido, (l) líquido, (g) gas, (ac) disuelto en agua. Solo dice el estado; no cambia nada de las cuentas.',
          'Las fórmulas casi siempre vienen en el enunciado. No hace falta saber nombrarlas: basta con leer qué letras tienen y cuántas.',
          'Para leerla en voz alta hay dos maneras, según lo que se esté haciendo. <b>Con gramos y cuentas</b>, los números de adelante se leen en moles: 2Mg + O₂ → 2MgO es «2 moles de magnesio reaccionan con 1 mol de gas oxígeno y forman 2 moles de óxido de magnesio». <b>Al balancear</b>, que es contar partículas, se dice qué es cada una: «2 átomos de magnesio con 1 molécula de oxígeno (2 átomos de O) forman 2 unidades de óxido de magnesio». En el metano todo son moléculas: «una molécula de metano con dos de oxígeno forman una de dióxido de carbono y dos de agua».'
        ]],
        ['4. El número de adelante y el de abajo', [
          'En 2H₂O hay dos números distintos. El <b>de abajo</b> (el subíndice) dice cuántos átomos de ese elemento hay dentro de una molécula, y va con la letra que tiene a la izquierda: H₂O tiene 2 hidrógenos y 1 oxígeno. Cuando no hay número, es 1.',
          'El <b>de adelante</b> (el coeficiente) dice cuántas moléculas hay, y multiplica todo lo de la molécula: 2H₂O son dos moléculas de agua, con 2 · 2 = 4 hidrógenos y 2 · 1 = 2 oxígenos. Con un metal no hay moléculas, pero la cuenta es la misma: 2Mg son dos átomos de magnesio, y 2MgO, dos unidades de óxido de magnesio.',
          'Para contar átomos: el de adelante por el de abajo. En 3CO₂ hay 3 carbonos y 3 · 2 = 6 oxígenos. El error típico es sumar (3 + 2 = 5).',
          'La trampa del ICFES (pregunta 4 del cuadernillo 2019): 2H₂ no es H₄. 2H₂ son dos moléculas de hidrógeno, cada una con 2 átomos; H₄ sería una sola molécula de 4 átomos, que no es el gas hidrógeno. Lo mismo con 2O₂ y O₄.',
          'En la plataforma, el número de adelante va grande y en azul, y el de abajo pequeño y en ámbar (se ve naranja), siempre.'
        ]],
        ['5. La masa se conserva', [
          'En una reacción no se crean ni se destruyen átomos: solo se reacomodan. Cada átomo conserva su peso, así que si a los dos lados están los mismos átomos, en otras parejas, pesan lo mismo: <b>la masa de los reactivos es igual a la masa de los productos</b>. Es la ley de la conservación de la masa (de Lavoisier).',
          'Con números, en otra reacción, la del carbón (C + O₂ → CO₂): si 12 g de carbón arden con 32 g de gas oxígeno y no sobra nada, se forman 44 g de dióxido de carbono. Lo que entra es lo que sale. Son justo 1 mol de cada uno, pero no hace falta saberlo: basta con sumar.',
          'La trampa: cuando sale un gas, parece que se pierde masa. La masa total nunca baja; lo que pasa es que la balanza solo pesa lo que tiene encima. En la sal de frutas en un vaso abierto, el dióxido de carbono se escapa al aire y deja de pesarse, como cuando uno se pesa con la mochila puesta y se la quita: la balanza marca menos, pero nadie adelgazó. En una botella <b>rígida y bien cerrada</b>, marcaría lo mismo, porque el gas no tiene por dónde salir. Rígida, para que no se infle: un globo que crece aparta aire, y el aire lo empuja hacia arriba, como el agua a un flotador; la balanza marcaría un poco menos. Con la leña pasa igual: las cenizas pesan mucho menos, porque casi todo se fue en gases por la chimenea.',
          'Si pregunta cómo pesa un gas que «flota» dentro de la botella: sus moléculas rebotan en todas las paredes. Los golpes contra los lados se cancelan entre sí y, por la gravedad, golpean un poquito más fuerte el fondo que la tapa. Esa diferencia empuja la botella hacia abajo, y es justo el peso del gas.',
          'Al revés, a veces parece que se gana masa: un clavo oxidado pesa más que el clavo nuevo, porque tomó oxígeno del aire.',
          'Si una opción dice que «la masa se perdió» o «se destruyó», casi seguro es falsa. La pregunta 10 del cuadernillo 2023 incluso regala la definición en el enunciado: los átomos de cada tipo tienen que ser los mismos a los dos lados.'
        ]],
        ['6. Balancear por tanteo', [
          'Una ecuación está <b>balanceada</b> cuando de cada elemento hay los mismos átomos a la izquierda y a la derecha. Es la conservación de la masa, escrita.',
          'Se cuentan los átomos de cada elemento a cada lado y, si no cuadra, se cambian <b>solo los números de adelante</b>. El de abajo no se toca nunca: cambiaría la sustancia. Si en H₂ + O₂ → H₂O falta un oxígeno a la derecha, no se arregla escribiendo H₂O₂, porque eso es agua oxigenada.',
          'El tanteo, paso a paso, con H₂ + O₂ → H₂O: el hidrógeno está 2 y 2; el oxígeno, 2 y 1. Se arregla el oxígeno con un 2 delante del agua: H₂ + O₂ → 2H₂O. Ahora el oxígeno cuadra, pero el hidrógeno quedó 2 y 4: arreglar uno desarregló el otro. Se pone un 2 delante del H₂: 2H₂ + O₂ → 2H₂O. Hidrógeno 4 y 4, oxígeno 2 y 2: lista.',
          'Trucos: un elemento a la vez, y después de cada cambio se vuelve a contar todo. Conviene empezar por el elemento que aparece en menos sustancias y dejar el oxígeno para el final. Si un elemento va de 2 en 2 a un lado y de 3 en 3 al otro, se busca un número que esté en la tabla del 2 y en la del 3, el 6: así sale el clavo oxidado, 4Fe + 3O₂ → 2Fe₂O₃. Al final se usan los números más pequeños posibles: si todos son pares, se dividen entre 2.',
          'Lo que no tiene que cuadrar es el número de moléculas: en 2H₂ + O₂ → 2H₂O entran 3 moléculas y salen 2. Cuadran los átomos.'
        ]],
        ['7. El mol y la masa molar (repaso de la clase 8)', [
          'El <b>mol</b> es una unidad para contar, como la docena: una docena son 12 cosas, y un mol son 6,022 · 10²³ (el número de Avogadro). Sirve para cualquier cosa: un mol de átomos, de moléculas o de partículas. Como con la docena, hay que decir de qué: no es lo mismo una docena de huevos que una docena de cubetas.',
          'La <b>masa molar</b> (g/mol) es lo que pesa un mol entero, el paquete completo de 6,022 · 10²³. <b>No</b> es lo que pesa un átomo ni una molécula, que es una cantidad diminuta. «El O₂ tiene 32 g/mol» quiere decir que un mol de moléculas de O₂ pesa 32 g.',
          'Por eso importa la fórmula: un mol de átomos de nitrógeno, N, pesa 14 g, y un mol de moléculas de N₂ pesa 28 g, porque cada molécula tiene dos átomos. Con el oxígeno, O pesa 16 g/mol y O₂, 32 g/mol; con el hidrógeno, H pesa 1 g/mol y H₂, 2 g/mol. Cuando un enunciado dice «un mol de oxígeno pesa 32 g», habla del gas, O₂.',
          'Moles = gramos ÷ masa molar: 64 g de O₂ ÷ 32 g/mol = 2 mol. Es la cuenta de la clase 8.'
        ]],
        ['8. La receta: proporciones en moles', [
          'Los números de adelante son una <b>receta</b>: N₂ + 3H₂ → 2NH₃ (el amoníaco de los abonos) dice que 1 molécula de nitrógeno con 3 de hidrógeno forman 2 de amoníaco.',
          'La misma receta vale en docenas: una docena de N₂ con tres docenas de H₂ forman dos docenas de NH₃, porque todo se multiplicó por 12. Y vale en moles por la misma razón, porque un mol es otro número fijo: 1 mol de N₂ con 3 mol de H₂ forman 2 mol de NH₃. Se usa el mol porque las moléculas son tan pequeñas que solo se cuentan pesando. Y se escala como una receta de cocina: el doble de todo. Con 2 mol de N₂ hacen falta 6 de H₂ y salen 4 de NH₃.',
          'Es pura regla de tres, y él seguramente la hace de cabeza. Está bien: lo que hay que vigilar es que la haga en moles, no en gramos.',
          '<b>La receta no cuenta gramos.</b> 2H₂ + O₂ → 2H₂O no quiere decir 2 g de hidrógeno con 1 g de oxígeno, sino 2 mol con 1 mol. Como un mol de O₂ pesa 32 g y uno de H₂, 2 g, en gramos son 4 g de hidrógeno con 32 g de oxígeno. Con gramos, primero se pasa a moles: gramos ÷ masa molar, como en la clase 8.',
          'Los moles tampoco se conservan: en esa misma reacción entran 3 mol y salen 2. Se conservan los átomos y la masa.'
        ]],
        ['9. Qué se acaba primero: el reactivo límite', [
          'Si los reactivos no están justo en la proporción de la receta, uno se acaba primero y el otro sobra. El que se acaba primero es el <b>reactivo límite</b>: decide cuánto producto sale. El que sobra es el <b>reactivo en exceso</b>.',
          'La idea de los sánduches: la receta es 2 tajadas de pan y 1 de queso. Con 10 de pan y 6 de queso, el pan alcanza para 5 sánduches y el queso para 6. Salen 5 sánduches y sobra 1 tajada de queso. El pan se acabó primero, <b>aunque había más pan que queso</b>.',
          'La regla: para cada reactivo, <b>¿para cuántas recetas alcanza?</b> Es lo que hay dividido entre su número de adelante. El que alcanza para menos recetas es el límite. Con N₂ + 3H₂ → 2NH₃, 4 moléculas de N₂ y 6 de H₂: el N₂ alcanza para 4 recetas y el H₂ para 6 ÷ 3 = 2. El límite es el H₂, aunque haya más moléculas de H₂. Se hacen 2 recetas: salen 4 NH₃ y sobran 2 N₂.',
          'Con gramos, primero a moles. Es la trampa de la pregunta 24 del cuadernillo 2019: el límite no es el que tiene menos gramos. Con 16 g de hidrógeno y 16 g de oxígeno, el hidrógeno son 8 mol (alcanza para 4 recetas) y el oxígeno 0,5 mol (alcanza para media receta): se acaba primero el oxígeno, con los mismos gramos, porque cada molécula de O₂ pesa 16 veces más que una de H₂: en los mismos gramos hay 16 veces menos moléculas.',
          'Su manera también vale: preguntarse cuánto necesita cada reactivo. 8 mol de H₂ necesitarían 4 mol de O₂, y solo hay 0,5: el oxígeno no alcanza. Es la misma cuenta, al revés. Lo que no vale es comparar gramos.',
          'Lo que sobra: lo que hay menos lo que se usa. En la pregunta 24 del cuadernillo, la opción correcta dice qué parte del otro reactivo queda sin reaccionar: sale con esta resta.'
        ]],
        ['10. La velocidad de una reacción', [
          'No entra en las cuentas, pero sale en el ICFES (pregunta 29 del cuadernillo 2019). Una reacción va más rápido con más temperatura, con los reactivos más concentrados, con los sólidos en trocitos más pequeños y con un catalizador, que es una sustancia que la acelera sin gastarse.',
          'La pregunta es de leer gráficas, como «leer un experimento» de la clase 8: si al cambiar algo la velocidad cambia, depende de eso; si la línea queda plana, no depende.',
          'Si pregunta por el rendimiento: es lo que de verdad sale dividido entre lo que la receta dice que debería salir, por 100. No entra en la clase.'
        ]]
      ]
    },
    antes: [
      'Hay que publicar el módulo 8 antes de la clase. Confirma que en su plataforma aparece como disponible.',
      'Lee «Química desde cero, parte 2», abajo. Con eso basta: no hace falta nada más.',
      'Prueba antes la mesa de reacciones: el reto 4 (balancear paso a paso), el reto 5 (balancear solo, con − y + y el botón «Contar») y el reto 8 (las recetas que se arman y reaccionan).',
      'Calentamiento de unos 10 minutos, antes de la llamada: una ronda de «Despejar y reemplazar» (módulo 1, rondas de práctica). Hoy hay multiplicaciones, divisiones y proporciones.',
      'Que tenga papel, lápiz y la calculadora del examen.',
      'Ten abiertos los cuadernillos: el de 2019 en las páginas 6, 15 y 18 (preguntas 4, 24 y 29) y el de 2023 en la página 5 (pregunta 10).',
      'Ten a mano un cronómetro: el del celular basta.'
    ],
    objetivos: [
      'Leer una ecuación química: cuáles son los reactivos y los productos, y cuántas moléculas y cuántos átomos hay de cada cosa.',
      'Distinguir el número de adelante del de abajo: 2H₂ son dos moléculas de H₂, no H₄.',
      'Explicar por qué la masa se conserva, también cuando sale un gas, y usarlo para calcular una masa.',
      'Revisar si una ecuación está balanceada y balancear una sencilla por tanteo, cambiando solo los números de adelante.',
      'Usar los números de adelante como receta: cuánto se necesita y cuánto sale, en moles.',
      'Decir cuál reactivo se acaba primero y cuánto sobra, también con gramos, pasándolos primero a moles.'
    ],
    enfoque: [
      'No tienes que saber química de antes: todo lo que dices está en las diapositivas y en «Química desde cero, parte 2». Si pregunta algo que no está, la respuesta honesta es «eso no entra en el examen; lo miramos después».',
      '<b>Su manera vale si pasa el chequeo.</b> Él piensa las cosas a su modo y casi siempre le sale. No le pidas que use tu método: pídele que diga su camino en voz alta y que después lo compruebe. Hoy cada cosa tiene su chequeo: contar los átomos de cada lado, sumar las masas de cada lado, o ver que lo que se usa no pase de lo que hay. Cuando se equivoque, no le expliques el método otra vez: busquen juntos el renglón donde su camino se rompe.',
      'Dónde suele romperse el camino propio en este tema: sumar el número de adelante con el de abajo (3CO₂ con 5 oxígenos), cambiar el de abajo para balancear, hacer la regla de tres con gramos en lugar de moles, y creer que se acaba primero el que hay menos, o el que tiene menos gramos.',
      'Es química de contar: átomos, moléculas y recetas. Las cuentas son multiplicaciones, divisiones y alguna resta.',
      'Dos ejemplos de la casa recorren la clase: la sal de frutas (la masa se conserva, si se cuenta el gas) y los sánduches (qué se acaba primero). Úsalos cada vez que dude.',
      'Recordar sin mirar: la clase abre con un diagrama de fuerzas y una cuenta del mol, en el papel y sin repaso antes.',
      'Predecir antes de actuar: la mesa no cambia hasta que responde. Al balancear solo, el conteo aparece únicamente al pulsar «Contar»; si se pone a probar números al azar, para y pregúntale qué elemento no cuadra.',
      'La guía se retira: la mesa tiene mucha guía, el papel ninguna y la práctica tipo examen va con calculadora y sin herramienta.',
      'Cuida el reloj: a los 46 minutos empieza la práctica, pase lo que pase.'
    ],
    minimo: [
      ['Reactivos y productos', 'A la izquierda de la flecha, lo que se gasta; a la derecha, lo que se forma.'],
      ['Adelante y abajo', 'El de adelante cuenta moléculas (en un metal, átomos o unidades) y multiplica todo; el de abajo cuenta átomos dentro de cada una. 2H₂ no es H₄.'],
      ['La masa se conserva', 'Los átomos solo cambian de pareja: de cada elemento hay lo mismo a los dos lados. Si la balanza marca menos, es porque un gas se escapó y dejó de pesarse. Para balancear se cambian solo los de adelante.'],
      ['La receta', 'Los números de adelante son una receta en moléculas o en moles, nunca en gramos. Vale en moles como vale en docenas. Se escala como una receta de cocina.'],
      ['La masa molar', 'Lo que pesa un mol entero, no un átomo. Depende de la fórmula: N, 14 g/mol; N₂, 28 g/mol.'],
      ['El reactivo límite', '¿Para cuántas recetas alcanza cada uno? El que alcanza para menos se acaba primero. Con gramos, primero a moles.']
    ],
    guion: [
      {
        tiempo: '0–4 min', titulo: 'Recordar sin mirar: las flechas y el mol', comparte: 'Tú, con la presentación en pantalla completa', ruta: 'index.html#m8-ideas-p1', boton: 'Abrir la parte 1',
        pasos: [
          { t: 'accion', x: 'Comparte tu pantalla, abre el módulo 8, «Ideas clave», parte 1, y pulsa «Pantalla completa».' },
          { t: 'diapo', n: 1 },
          { t: 'tu', x: 'Hoy seguimos con química: las reacciones. Pero antes, dos cosas de cabeza.' },
          { t: 'diapo', n: 2 },
          { t: 'pregunta', x: 'En el papel y sin mirar nada: las flechas del paracaidista, con su nombre, y cuántos moles son 64 gramos de gas oxígeno. Me dice cuando termine.', r: 'Dale 2 minutos. No le recuerdes nada antes: lo que salga solo es lo que de verdad se le quedó.' },
          { t: 'diapo', n: 3 },
          { t: 'pregunta', x: '¿Quién lo toca? ¿Cuál flecha es más larga?', r: 'Solo el aire: el peso hacia abajo y la resistencia del aire hacia arriba, del mismo largo, porque baja a velocidad constante. Es la caja de la clase 8, ahora vertical. Si dibuja el peso más largo «porque baja»: si las flechas se anulan, sigue como venía.' },
          { t: 'pregunta', x: '¿Y los 64 gramos de oxígeno?', r: '64 ÷ 32 = 2 mol. Si multiplica, pregúntale: ¿2048 paquetes en 64 gramos?' },
          { t: 'ojo', x: 'Anota qué falló. El mol vuelve en la parte 4.' }
        ]
      },
      {
        tiempo: '4–9 min', titulo: 'Modelo: tres apuestas y cómo se lee una ecuación', comparte: 'Tú', ruta: 'index.html#m8-ideas-p1', boton: 'Abrir la parte 1',
        pasos: [
          { t: 'diapo', n: 4 },
          { t: 'pregunta', x: 'Escriba las tres apuestas en el papel, con su respuesta. No las corrijo todavía.', r: 'Lo normal: que la balanza marca lo mismo, que se acaba primero el queso porque hay menos, y que con los mismos gramos se acaban al tiempo. No corrijas ni des pistas: vuelven al final.' },
          { t: 'diapo', n: 5 },
          { t: 'tu', x: 'Una ecuación química es la receta de una reacción. Las moléculas se rompen y los átomos se juntan de otra manera.' },
          { t: 'pregunta', x: '¿Qué se gasta? ¿Qué se forma?', r: 'Se gastan el metano y el oxígeno; se forman dióxido de carbono y agua. Los reactivos van a la izquierda y los productos a la derecha. La flecha se lee «se convierte en». En voz alta, contando partículas: «una molécula de metano con dos de oxígeno se convierten en una de dióxido de carbono y dos de agua».' },
          { t: 'diapo', n: 6 },
          { t: 'pregunta', x: 'En 2O₂, ¿cuántas moléculas hay? ¿Cuántos átomos de oxígeno? ¿Es lo mismo que O₄?', r: 'Dos moléculas y 4 átomos. No: O₄ sería una sola molécula, otra sustancia. Es la trampa de la pregunta 4 del cuadernillo 2019, que va a resolver solo al final.' },
          { t: 'pregunta', x: 'En 2H₂O, ¿cuántos átomos de hidrógeno hay?', r: '2 · 2 = 4. Si dice 4 pensando «2 + 2», pregúntale por 3H₂O: ¿5 o 6?' },
          { t: 'ojo', x: 'El color ayuda: azul y grande el de adelante, ámbar (naranja) y pequeño el de abajo. Así está en toda la plataforma.' },
          { t: 'diapo', n: 7 },
          { t: 'tu', x: 'Ahora usted: comparta la pantalla y abra «La mesa de reacciones».' },
          { t: 'accion', x: 'Sal de la pantalla completa (Esc) y deja de compartir.' }
        ]
      },
      {
        tiempo: '9–14 min', titulo: 'Guiado: la mesa de reacciones, retos 1 a 3', comparte: 'Él', ruta: 'index.html#m8-reacciones', boton: 'Abrir la mesa',
        pasos: [
          { t: 'el', x: 'Reto 1: del dibujo a la fórmula. Elige cómo se escribe y cuenta los átomos.' },
          { t: 'ojo', x: 'Si escribe 5 oxígenos (3 + 2), la mesa le dice que sumó. Deja que la mesa lo diga.' },
          { t: 'el', x: 'Reto 2: el recipiente está tapado. Cuenta con la fórmula y después lo destapa para comprobar contando las bolitas.' },
          { t: 'el', x: 'Reto 3: la ecuación del propano. Cuáles son los reactivos, los oxígenos de cada lado y si está balanceada.' },
          { t: 'ojo', x: 'A la derecha hay oxígeno en dos sustancias: 3 · 2 del CO₂ más 4 · 1 del agua. El error más común es contar solo una.' },
          { t: 'accion', x: 'Al terminar el reto 3 aparece «Seguir con las ideas clave, parte 2»: ahí vuelves a compartir tú.' }
        ]
      },
      {
        tiempo: '14–20 min', titulo: 'Modelo: la masa se conserva y cómo se balancea', comparte: 'Tú', ruta: 'index.html#m8-ideas-p2', boton: 'Abrir la parte 2',
        pasos: [
          { t: 'accion', x: 'Vuelve a compartir: «Ideas clave», parte 2, en pantalla completa.' },
          { t: 'diapo', n: 8 },
          { t: 'pregunta', x: 'Al terminar, ¿la balanza marca más, menos o lo mismo? ¿Se perdió masa? ¿Y en una botella rígida bien tapada?', r: 'Menos: 248 g. Pero la masa no se perdió: los 2 g que faltan son el gas, que se escapó del vaso y dejó de pesarse. Es como pesarse con la mochila puesta y quitársela: la balanza marca menos, pero nadie adelgazó. En una botella rígida bien tapada, marcaría lo mismo. Primera apuesta resuelta.' },
          { t: 'ojo', x: 'Rígida, porque un globo que se infla aparta aire y el aire lo empuja hacia arriba, como el agua a un flotador: marcaría un poco menos. Si pregunta cómo pesa un gas que «flota» adentro: las moléculas rebotan en todas las paredes; los golpes de los lados se cancelan y, por la gravedad, golpean un poquito más fuerte el fondo que la tapa. Esa diferencia es justo el peso del gas.' },
          { t: 'diapo', n: 9 },
          { t: 'tu', x: 'Aquí hay dos reacciones distintas: a la izquierda, el gas de la estufa, para contar átomos; a la derecha, el carbón, para pesar.' },
          { t: 'ojo', x: 'Antes de contar, el código de colores: el número grande en azul, adelante, dice cuántas moléculas hay; el pequeño en ámbar (naranja), abajo, cuántos átomos de esa letra tiene cada molécula. Se multiplica uno por el otro.' },
          { t: 'pregunta', x: 'Cuente los átomos de cada lado.', r: 'Carbono, 1 y 1. Hidrógeno: 4 en el CH₄, y 2 · 2 = 4 en las dos moléculas de agua. Oxígeno: a la izquierda, 2 · 2 = 4, en las dos moléculas de O₂. A la derecha el oxígeno está en dos sustancias, así que se suma: 2 átomos en el CO₂ más 2 repartidos en las dos moléculas de agua, uno en cada una: 2 + 2 = 4. Los mismos átomos, en otras parejas.' },
          { t: 'pregunta', x: 'Ahora la otra reacción, la del carbón: 12 gramos de carbón con 32 de gas oxígeno, sin que sobre nada. ¿Cuánto dióxido de carbono?', r: '44 g. Lo que entra es lo que sale: cada átomo conserva su peso, y a los dos lados están los mismos átomos. Si intenta usar los números del metano: no tienen nada que ver, es otra ecuación (C + O₂ → CO₂). Si pregunta de dónde salen el 12 y el 32: son 1 mol de C y 1 mol de O₂, pero aquí basta con sumar.' },
          { t: 'diapo', n: 10 },
          { t: 'pregunta', x: '¿Qué no cuadra? ¿Se arregla escribiendo H₂O₂?', r: 'El oxígeno: 2 y 1. No: H₂O₂ es agua oxigenada, otra sustancia. El de abajo no se toca.' },
          { t: 'diapo', n: 11 },
          { t: 'tu', x: 'Balancear por tanteo es probar con los números de adelante, pero con orden: un elemento a la vez.' },
          { t: 'pregunta', x: '¿Dónde pongo un número para arreglar el oxígeno?', r: 'Un 2 delante del H₂O.' },
          { t: 'pregunta', x: '¿Y qué le pasó al hidrógeno?', r: 'Se desarregló: 2 y 4. Con un 2 delante del H₂ queda 2H₂ + O₂ → 2H₂O. Arreglar uno puede desarreglar otro: por eso se vuelve a contar todo.' },
          { t: 'ojo', x: 'Que las moléculas no cuadren (entran 3, salen 2) no es un error. Si pregunta: lo que cuadra son los átomos.' },
          { t: 'diapo', n: 12 },
          { t: 'accion', x: 'Deja de compartir: él abre la mesa.' }
        ]
      },
      {
        tiempo: '20–28 min', titulo: 'Guiado: la mesa de reacciones, retos 4 a 6', comparte: 'Él', ruta: 'index.html#m8-reacciones', boton: 'Abrir la mesa',
        pasos: [
          { t: 'el', x: 'Reto 4: el magnesio, paso a paso. Qué no cuadra, cómo se arregla, qué se desarregló y el número que falta.' },
          { t: 'ojo', x: 'Al final, que la lea contando lo que es cada cosa: «2 átomos de magnesio con 1 molécula de oxígeno forman 2 unidades de óxido de magnesio». El magnesio es un metal: ni el Mg ni el MgO son moléculas. Si dice «moléculas de magnesio», corrígelo de pasada, sin detenerte.' },
          { t: 'el', x: 'Reto 5: el agua oxigenada, solo. Con − y +, y después «Contar».' },
          { t: 'ojo', x: 'Si se pone a probar números al azar, para y pregúntale: ¿qué elemento no cuadra? ¿En qué sustancias está? Después de dos intentos aparece «Ver una pista».' },
          { t: 'el', x: 'Reto 6: el clavo oxidado. Es el más difícil: el oxígeno va de 2 en 2 a un lado y de 3 en 3 al otro.' },
          { t: 'pregunta', x: 'Si se atasca: ¿qué número está en la tabla del 2 y en la del 3?', r: 'El 6: 3O₂ y 2Fe₂O₃ tienen 6 oxígenos cada uno. Después el hierro: 4Fe. Si a los 28 minutos no lo termina, el reto 6 va de tarea.' },
          { t: 'accion', x: 'Al terminar el reto 6 aparece «Seguir con las ideas clave, parte 3»: ahí compartes tú.' }
        ]
      },
      {
        tiempo: '28–33 min', titulo: 'Modelo: la receta y qué se acaba primero', comparte: 'Tú', ruta: 'index.html#m8-ideas-p3', boton: 'Abrir la parte 3',
        pasos: [
          { t: 'accion', x: '«Ideas clave», parte 3, en pantalla completa.' },
          { t: 'diapo', n: 13 },
          { t: 'tu', x: 'La receta vale en moléculas, en docenas y en moles: un mol es un número fijo, como la docena, solo que enorme.' },
          { t: 'pregunta', x: 'Con 2 mol de nitrógeno, ¿cuánto hidrógeno se necesita? ¿Cuánto amoníaco sale?', r: '6 mol y 4 mol: el doble de la receta. Seguramente lo hace de cabeza, y está bien. Lo que importa: la receta cuenta moléculas o moles, nunca gramos.' },
          { t: 'diapo', n: 14 },
          { t: 'pregunta', x: '¿Para cuántos sánduches alcanza el pan? ¿Y el queso? ¿Qué se acaba primero?', r: 'El pan alcanza para 5 y el queso para 6: se acaba primero el pan, aunque haya más pan. Sobra 1 tajada de queso. Segunda apuesta resuelta.' },
          { t: 'diapo', n: 15 },
          { t: 'pregunta', x: '¿Para cuántas recetas alcanza el nitrógeno? ¿Y el hidrógeno?', r: 'N₂: 4; H₂: 6 ÷ 3 = 2. Se acaba primero el hidrógeno, aunque haya más moléculas de hidrógeno. Salen 4 NH₃ y sobran 2 N₂.' },
          { t: 'tu', x: 'El que se acaba primero se llama reactivo límite: decide cuánto sale. El que sobra es el reactivo en exceso.' },
          { t: 'diapo', n: 16 },
          { t: 'accion', x: 'Deja de compartir: él abre la mesa.' }
        ]
      },
      {
        tiempo: '33–38 min', titulo: 'Guiado: la mesa de reacciones, retos 7 y 8', comparte: 'Él', ruta: 'index.html#m8-reacciones', boton: 'Abrir la mesa',
        pasos: [
          { t: 'el', x: 'Reto 7: la receta de la lluvia ácida, con paquetes de un mol.' },
          { t: 'ojo', x: 'Al final del reto 7, la mesa dice que entran 9 mol y salen 6. Si le extraña: los moles no tienen que cuadrar; los átomos y la masa, sí.' },
          { t: 'el', x: 'Reto 8: para cuántas recetas alcanza cada uno, cuál se acaba primero y cuánto dióxido de carbono sale.' },
          { t: 'accion', x: 'Al terminar el reto 8 aparece «Seguir con las ideas clave, parte 4»: ahí compartes tú.' }
        ]
      },
      {
        tiempo: '38–42 min', titulo: 'Modelo: la masa molar y, con gramos, primero a moles', comparte: 'Tú', ruta: 'index.html#m8-ideas-p4', boton: 'Abrir la parte 4',
        pasos: [
          { t: 'accion', x: '«Ideas clave», parte 4, en pantalla completa.' },
          { t: 'diapo', n: 17 },
          { t: 'tu', x: 'Un repaso del mol de la clase pasada, con una precisión: de qué es el mol.' },
          { t: 'pregunta', x: 'Un mol de átomos de hidrógeno pesa 1 gramo. ¿Y uno de H₂? ¿Y uno de O₂?', r: '2 g y 32 g: cada molécula tiene dos átomos. Así salen las masas molares de la diapositiva siguiente.' },
          { t: 'pregunta', x: '¿Una sola molécula de O₂ pesa 32 gramos?', r: 'No: 32 g pesa el mol entero, 6,022 · 10²³ moléculas; una sola pesa casi nada. Por eso hay que decir de qué fórmula se habla: N, 14 g/mol; N₂, 28 g/mol.' },
          { t: 'diapo', n: 18 },
          { t: 'pregunta', x: 'Dieciséis gramos de cada uno: ¿cuántos moles son? ¿Para cuántas recetas alcanza cada uno?', r: 'Hidrógeno: 8 mol, para 4 recetas. Oxígeno: 0,5 mol, para media receta. Se acaba primero el oxígeno, con los mismos gramos: cada molécula de O₂ pesa 16 veces más que una de H₂, así que en 16 g hay 16 veces menos moléculas. Tercera apuesta resuelta.' },
          { t: 'diapo', n: 19 },
          { t: 'tu', x: 'Estos son los pasos. Pero si lo piensa de otra manera, también vale: lo que nunca vale es comparar gramos.' },
          { t: 'diapo', n: 20 },
          { t: 'accion', x: 'Deja de compartir: él abre la mesa.' }
        ]
      },
      {
        tiempo: '42–46 min', titulo: 'Guiado: la mesa de reacciones, retos 9 y 10', comparte: 'Él', ruta: 'index.html#m8-reacciones', boton: 'Abrir la mesa',
        pasos: [
          { t: 'el', x: 'Reto 9: hierro y azufre. Primero los gramos a moles; después cuál se acaba y cuánto sobra.' },
          { t: 'el', x: 'Reto 10: el magnesio. Qué parte del oxígeno queda sin reaccionar.' },
          { t: 'ojo', x: 'Con gramos, la ecuación se lee en moles: «2 moles de magnesio reaccionan con 1 mol de gas oxígeno y forman 2 moles de óxido de magnesio». Los 32 g son de un mol de O₂, el gas, no de un átomo de O.' },
          { t: 'ojo', x: 'Si en el reto 10 dice que no sobra nada porque hay 2 mol de cada uno: la receta pide el doble de magnesio. ¿Para cuántas recetas alcanza el magnesio?' }
        ]
      },
      {
        tiempo: '46–68 min', titulo: 'Independiente: dos ejercicios y tres preguntas reales', comparte: 'Él, y tú con los cuadernillos', ruta: 'index.html#m8-practica', boton: 'Abrir la práctica',
        pasos: [
          { t: 'tu', x: 'Ahora como en el examen: solo, con calculadora y con cronómetro, unos 2 minutos por pregunta.' },
          { t: 'el', x: 'Ejercicios 9 (el metanol) y 11 (el calcio), en la plataforma.' },
          { t: 'ojo', x: 'Los dos traen «porque»: que cace la razón falsa. En el 11, una opción llega a la conclusión correcta por una razón falsa.' },
          { t: 'accion', x: 'Comparte tu pantalla con los cuadernillos, una pregunta a la vez. Anota lo que responde, sin decirle si está bien.' },
          { t: 'accion', x: 'Cuadernillo 2019, pregunta 4, página 6 (la formación del agua). Entrena: el número de adelante frente al de abajo. Los reactivos se escriben como están en la ecuación, sin juntar el de adelante con el de abajo. Clave: C.' },
          { t: 'accion', x: 'Cuadernillo 2023, pregunta 10, página 5 (la ecuación de Camilo). Entrena: contar los átomos de cada elemento a cada lado; el enunciado regala la regla. Trampa: las opciones que cuadran un elemento y no el otro. Clave: B.' },
          { t: 'accion', x: 'Cuadernillo 2019, pregunta 24, página 15 (el reactivo límite). Entrena: pasar los gramos a moles con las masas molares de la tabla y compararlos con la receta. Trampas: «el que tiene menos gramos» y la receta leída sin mirar cuánto hay. Clave: A.' },
          { t: 'ojo', x: 'En la 24, si se pierde, no le des la cuenta: pregúntale cuántos moles hay de cada uno y para cuántas recetas alcanza cada uno. Las divisiones dan números redondos.' },
          { t: 'accion', x: 'Si sobra tiempo: cuadernillo 2019, pregunta 29, página 18 (la velocidad de formación de W). Entrena: leer dos gráficas; la que queda plana dice que no depende de ese reactivo. Clave: C.' },
          { t: 'ojo', x: 'Tú no intervienes. Si una pregunta se lleva más de 3 minutos, que la marque y siga: así también es el examen.' }
        ]
      },
      {
        tiempo: '68–75 min', titulo: 'Revisión: nombrar la trampa y el chequeo', comparte: 'Los dos',
        pasos: [
          { t: 'pregunta', x: 'En cada una que falló: ¿qué trampa tenía?', r: 'Que la nombre: juntar el de adelante con el de abajo, cambiar el de abajo, comparar gramos en lugar de moles, o creer que se acaba primero el que hay menos. Importa más que la respuesta correcta.' },
          { t: 'pregunta', x: '¿Cómo lo comprobó?', r: 'Que diga el chequeo que usó: los átomos de cada lado, la masa que entra y la que sale, o lo que se usa contra lo que hay. Si lo hizo a su manera y le dio bien, que cuente su manera: vale si pasa el chequeo.' }
        ]
      },
      {
        tiempo: '75–80 min', titulo: 'Cierre: las tres apuestas', comparte: 'Los dos', ruta: 'index.html#m8-ideas-p1', boton: 'Abrir la parte 1',
        pasos: [
          { t: 'accion', x: 'Vuelve a la diapositiva 4.' },
          { t: 'pregunta', x: 'Mire lo que escribió al principio. ¿Cuál apuesta cambió, y por qué?', r: 'Marca menos, porque el gas se fue (la masa se conserva); se acaba primero el pan, porque alcanza para menos sánduches; y el oxígeno, porque con los mismos gramos tiene muchas menos moléculas. Este es su avance visible de hoy.' },
          { t: 'pregunta', x: 'Sin mirar: ¿qué cuenta el número de adelante? ¿Y cómo se sabe qué se acaba primero?', r: 'Cuenta moléculas y multiplica todo; se ve para cuántas recetas alcanza cada uno, en moles. Si lo dice solo, quedó.' },
          { t: 'tu', x: 'De tarea, unos 40 minutos: los ejercicios del módulo 8 que no hicimos. La próxima clase es el pH, y vamos a repasar sin mirar lo de hoy.' },
          { t: 'pregunta', x: '¿Qué fue lo más útil de hoy? ¿Qué le costó más?', r: 'Anótalo para preparar la clase 10, que abre recordando sin mirar lo de las clases 8 y 9.' }
        ]
      }
    ],
    ajustes: [
      ['Si vas atrasado', 'A los 46 minutos empieza la práctica, pase lo que pase. Si a los 28 no terminó el reto 6, el 6 va de tarea; si a los 38 no terminó el 8, el 7 pasa a la tarea. Lo que no se salta: las diapositivas 6 (adelante y abajo), 10 (solo los de adelante), 14 (los sánduches) y 18 (con gramos, primero a moles). Si vas muy justo en la parte 4, la 17 (la masa molar) se dice en una frase: 32 g pesa un mol de O₂, no una molécula. Si la práctica se queda corta, las preguntas del ICFES van primero: los ejercicios 9 y 11 pueden ir de tarea.'],
      ['Si suma el de adelante con el de abajo', 'Que dibuje las moléculas: 3CO₂ son tres dibujos de O–C–O. ¿Cuántas bolitas O hay? El de adelante dice cuántos dibujos; el de abajo, cuántas bolitas de esa letra tiene cada uno.'],
      ['Si cambia el de abajo para balancear', 'Pregúntale si H₂O₂ sigue siendo agua. El de abajo cambia la sustancia; el de adelante solo dice cuántas moléculas hay.'],
      ['Si prueba números al azar en la mesa', 'Para y pregúntale: ¿qué elemento no cuadra? ¿En qué sustancias está? ¿Qué número de adelante lo cambia? Un elemento a la vez.'],
      ['Si hace la receta con gramos', 'Pregúntale si 1 g de O₂ tiene las mismas moléculas que 1 g de H₂. La receta cuenta moléculas, como la docena: primero los gramos a moles.'],
      ['Si dice que se acaba primero el que hay menos', 'Vuelve a los sánduches: había más pan que queso, y el pan se acabó primero. Decide para cuántas recetas alcanza cada uno.'],
      ['Si lo resuelve a su manera y le da distinto', 'No le corrijas el método: pídele que compruebe con el chequeo de esa parte (los átomos de cada lado, la masa de cada lado, o que lo que se usa no pase de lo que hay). El chequeo le muestra dónde se rompió.'],
      ['Si pregunta qué es el rendimiento', 'Lo que de verdad sale, dividido entre lo que la receta dice que debería salir, por 100. No entra en la clase.'],
      ['Si te sobra tiempo', 'La pregunta 29 del cuadernillo 2019 (página 18), sobre la velocidad de una reacción. O los ejercicios 13 (cuál ecuación del butano está balanceada) y 12 (las pastillas efervescentes), con calculadora y sin herramientas.']
    ]
  };
})();
