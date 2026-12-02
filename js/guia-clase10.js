/* =====================================================================
   Solo para el tutor · guion de la clase 10 (módulo 9, el pH y los
   estados de la materia)
   ---------------------------------------------------------------------
   Lo carga únicamente la página del tutor (tutor-q7m2.html), igual que
   js/tutor.js. Mismo formato de pasos que las clases anteriores, con
   «estudiar» (la química explicada desde cero, para leer antes de la
   clase) y casi palabra por palabra, como el de la clase 9.
   Es la última clase de química y, si no hay otra, la última antes del
   examen. Él cree que lo de química es fácil, deja de atender y después
   no recuerda los nombres (en la clase 9, los reactivos y los
   productos): por eso el guion le hace decir las cosas, le vuelve a
   preguntar sin avisar («Pregunta de regreso») y abre con tres apuestas
   en las que la intuición falla.
   Las preguntas del ICFES se citan solo por número y página: el
   repositorio es público, así que sus enunciados, figuras y datos no se
   copian. Se muestran desde el cuadernillo en PDF.
   ===================================================================== */
(function () {
  'use strict';
  const MA = window.MA;

  MA.GuiaClase10 = {
    id: 'c10',
    nombre: 'Clase 10',
    titulo: 'Guion de la clase 10',
    entrada: 'Unos 80 minutos por videollamada, sin pausa: 5 minutos para recordar sin mirar (unas flechas, una reacción y una concentración), unos 25 de teoría en cuatro bloques cortos, 23 de mesas, 20 de preguntas reales del ICFES con cronómetro, y la revisión y el cierre. No hace falta que recuerdes química: abajo está «Química desde cero, parte 3», para leer antes. El guion va casi palabra por palabra: lo que está en «Tú dices» y en «Pregúntale» se puede leer tal cual, y en «Espera» está lo que debería responder y qué decirle si no. Las respuestas de cada diapositiva están tapadas: se destapan con la flecha → después de que él responda.',
    diapositivas: () => MA.Clase9.DIAPOSITIVAS,
    claveCheck: 'guia.check.c10',
    estudiar: {
      titulo: 'Química desde cero, parte 3: el pH y los estados de la materia',
      entrada: 'Dieciséis temas cortos: qué es cada cosa, por qué, un ejemplo de la casa y lo que te puede preguntar. Unos 35 minutos de lectura. Los temas 1 a 10 son el pH; del 11 al 15, los estados de la materia; el 16 explica cómo se resuelve cada pregunta del ICFES de hoy.',
      temas: [
        ['1. Qué es un ácido y qué es una base', [
          'Un <b>ácido</b> es una sustancia que, disuelta en agua, suelta <b>H⁺</b>: átomos de hidrógeno que perdieron su electrón (se les dice «iones hidrógeno» o «protones»). Ejemplos de la casa: el limón (ácido cítrico), el vinagre (ácido acético), la gaseosa (ácido fosfórico y carbónico), el jugo del estómago (ácido clorhídrico, HCl) y el ácido muriático para limpiar baldosas, que es el mismo HCl.',
          'Una <b>base</b> (también se dice <b>álcali</b> o sustancia <b>alcalina</b>) es una sustancia que, disuelta en agua, suelta <b>OH⁻</b> (iones hidróxido). Ejemplos: el jabón, el bicarbonato, la leche de magnesia, el amoníaco de los limpiadores, el límpido (blanqueador) y la soda cáustica de los destapacañerías (NaOH).',
          'Lo que se nota: los ácidos son agrios (el limón) y atacan algunos metales soltando gas hidrógeno; las bases son amargas y se sienten jabonosas al tacto. En un laboratorio nada se prueba ni se toca: para saber si algo es ácido o básico se usan indicadores o un pHmetro.',
          'Una sustancia es <b>neutra</b> cuando no es ni ácida ni básica: el agua pura, el agua con sal o con azúcar.'
        ]],
        ['2. La escala del pH', [
          'El <b>pH</b> es un número, casi siempre de 0 a 14, que dice qué tan ácida o básica es una solución. <b>Menor que 7: ácida. 7: neutra. Mayor que 7: básica.</b> Cuanto más lejos de 7, más fuerte: pH 1 es un ácido fuerte y pH 6, uno muy suave; pH 13 es una base fuerte y pH 8, una muy suave.',
          'Valores de la casa, más o menos: jugo del estómago 1 a 2; limón 2; vinagre y gaseosa 3; tomate 4; café 5; leche 6,5; agua pura 7; sangre 7,4; agua de mar 8; bicarbonato disuelto 8,5; jabón 10; leche de magnesia 10,5; amoníaco 11,5; límpido 12,5; destapacañerías 13 a 14.',
          'La trampa más común: creer que «más pH es más ácido». Es al revés: el pH más bajo es el más ácido. El porqué está en el tema 4.'
        ]],
        ['3. Los indicadores', [
          'Un <b>indicador</b> es una sustancia que cambia de color según el pH. Da un <b>rango</b>, no el número exacto; para el número se usa un <b>pHmetro</b>, un aparato con una punta que se mete en la solución.',
          '<b>Papel tornasol:</b> se pone rojo con un ácido y azul con una base. Solo dice si es ácido o básico. <b>Fenolftaleína:</b> incolora con ácidos y neutros, y rosada o fucsia con bases (desde pH 8,2 más o menos); es el clásico del colegio. <b>Jugo de repollo morado:</b> un indicador casero; rojo o rosado en ácido, morado en neutro, verde o amarillo en base.',
          'En el examen suelen dar una <b>tabla de indicadores</b>: cada indicador, con el color que toma por debajo de cierto pH, en el medio y por encima. Se lee como un filtro: cada indicador dice «el pH es mayor que tanto» o «menor que tanto». Con dos indicadores se recorta más: si uno dice «mayor que 6,2» y el otro «menor que 8,2», el pH está entre 6,2 y 8,2. Es el reto 2 de la mesa de pH.'
        ]],
        ['4. Qué mide el pH: el H⁺ y las potencias de 10', [
          'El pH mide <b>cuánto H⁺ hay</b>. Esa cantidad se escribe <b>[H⁺]</b> (los corchetes se leen «concentración de») y va en <b>mol por litro</b>, mol/L. En los exámenes se abrevia <b>M</b> («molar»): 0,01 M quiere decir 0,01 mol por litro. Es la concentración de la clase 8, pero contada en moles por litro en lugar de porcentaje.',
          'Las cantidades de H⁺ son muy pequeñas, y por eso se escriben con potencias de 10 negativas. Repaso: 10⁻¹ = 0,1; 10⁻² = 0,01; 10⁻³ = 0,001. El exponente dice <b>en qué lugar después de la coma va el 1</b>: 10⁻³ es 0,001, con el 1 en el tercer lugar. Ojo: no es «el número de ceros» (0,001 tiene tres ceros contando el de antes de la coma, pero lo que se cuenta son los lugares después de la coma).',
          'La regla: <b>el pH es el exponente, sin el menos.</b> Si [H⁺] = 10⁻³ mol/L, el pH es 3. Si [H⁺] = 0,0001 = 10⁻⁴, el pH es 4. Al revés: pH 5 es [H⁺] = 10⁻⁵ = 0,00001 mol/L.',
          'Por eso el pH más bajo es el más ácido: pH 2 es 0,01 y pH 5 es 0,00001. El 0,01 es mucho más grande: tiene más H⁺.',
          'El agua pura tiene [H⁺] = 10⁻⁷ mol/L: pH 7. Hasta el agua pura tiene un poquito de H⁺, y la misma cantidad de OH⁻; por eso es neutra.'
        ]],
        ['5. Cada punto de pH es 10 veces', [
          'De pH 3 a pH 2, el H⁺ pasa de 0,001 a 0,01: <b>10 veces más</b>. Cada punto de pH multiplica o divide por 10. Dos puntos son 10 · 10 = 100 veces; tres puntos, 1000 veces.',
          'Ejemplo: una gaseosa de pH 3 y un café de pH 5. No es «un poquito más ácida»: la gaseosa tiene 100 veces más H⁺ que el café. Es la segunda apuesta de la clase.',
          'Errores típicos: restar los pH y decir «2 veces» (2 puntos no son 2 veces), sumar «10 + 10 = 20», o dividir 5 ÷ 3. La escala no va de uno en uno: va de 10 en 10. Se llama escala logarítmica, pero no hace falta el nombre.'
        ]],
        ['6. El pH con la calculadora', [
          'La fórmula es <b>pH = −log [H⁺]</b>. El «log» (logaritmo en base 10) es justamente «a qué exponente hay que elevar el 10». Si [H⁺] es 1 · 10⁻ⁿ, el pH es n y no hace falta calculadora. Si el número de adelante no es 1, por ejemplo [H⁺] = 2 · 10⁻³, sí.',
          'En una calculadora científica Casio (fx-82 o fx-570, las más comunes): <b>(−) log ( 2 ×10ˣ (−) 3 ) =</b>. Da 2,69…, o sea, pH ≈ 2,7. La tecla «×10ˣ» puede decir «EXP» o «EE» en otras marcas; la «(−)» es la del signo menos de un número, no la de restar. Si la calculadora no abre el paréntesis sola, se abre a mano.',
          '<b>El chequeo:</b> antes de calcular, se estima. 2 · 10⁻³ = 0,002 está entre 0,001 (pH 3) y 0,01 (pH 2): el pH tiene que quedar entre 2 y 3. Si da 3,3 o −2,7, algo se tecleó mal.',
          'Al revés (si dan el pH y piden [H⁺] con decimales, por ejemplo pH 4,5): [H⁺] = 10⁻⁴·⁵, con SHIFT log (que es 10ˣ) y (−) 4,5. Da 3,2 · 10⁻⁵. No entra en la clase; es por si pregunta.'
        ]],
        ['7. Diluir', [
          '<b>Diluir</b> es agregar agua. El H⁺ que había sigue ahí, pero repartido en más agua: cada litro tiene menos. Si el volumen crece 10 veces, cada litro tiene 10 veces menos H⁺: de 10⁻² pasa a 10⁻³, y el pH sube de 2 a 3. <b>Diluir 10 veces un ácido sube su pH en 1; 100 veces, en 2.</b> (Vale exacto para ácidos fuertes; para el examen alcanza).',
          'Con una base pasa lo mismo al revés: el OH⁻ se reparte, y el pH baja 1 por cada 10 veces. <b>Los dos se acercan a 7.</b>',
          '<b>Con agua nunca se cruza el 7.</b> El agua pura tiene pH 7: por mucha agua que se le eche, un ácido se acerca a 7 y se queda casi en 7, pero nunca pasa a básico. Es la primera apuesta: el limón con muchísima agua queda casi neutro, nunca básico.'
        ]],
        ['8. Las bases: el OH⁻, el pOH y la regla del 14', [
          'Como el pH cuenta el H⁺, el <b>pOH</b> cuenta el OH⁻: es el exponente de [OH⁻], sin el menos. [OH⁻] = 10⁻³ da pOH 3.',
          'En cualquier solución de agua, <b>pH + pOH = 14</b>. Por qué: en el agua, el H⁺ y el OH⁻ siempre se reparten de modo que [H⁺] · [OH⁻] = 10⁻¹⁴, y al multiplicar potencias se suman los exponentes: 7 + 7 = 14 en el agua pura, 11 + 3 = 14 en una base.',
          'Cómo se usa: si el enunciado da el OH⁻ (casi siempre de una base: NaOH, KOH), primero el pOH y después pH = 14 − pOH. [OH⁻] = 0,01 M → pOH 2 → pH 12.',
          'Errores típicos: dar el pOH como si fuera el pH (decir 2 en lugar de 12), o sumar 14 + 2 = 16.'
        ]],
        ['9. Neutralizar', [
          'Cuando un ácido se encuentra con una base, reaccionan: <b>ácido + base → sal + agua</b>. Por ejemplo: HCl + NaOH → NaCl + H₂O. El corazón de la reacción es el H⁺ del ácido con el OH⁻ de la base, que se juntan y forman H₂O. Lo demás (aquí el Na y el Cl) queda como <b>sal</b>.',
          'En química, «sal» no es solo la de cocina (NaCl): es cualquier compuesto que queda de juntar la parte metálica de la base con la parte no metálica del ácido. MgCl₂ y K₂SO₄ también son sales.',
          'Reactivos y productos, como en la clase 9: a la izquierda de la flecha, el ácido y la base (lo que reacciona); a la derecha, la sal y el agua (lo que se produce). Hoy se le vuelve a preguntar a propósito.',
          'Qué pasa con el pH: la base gasta el ácido, así que el pH sube hacia 7. Con la cantidad justa, queda en 7; con base de más, pasa de 7. <b>Diferencia con diluir:</b> diluir con agua nunca cruza el 7; neutralizar con una base sí puede, si se echa de más.',
          'Ejemplos de la casa: la leche de magnesia, Mg(OH)₂, contra la acidez del estómago (HCl); la cal en un suelo ácido; el bicarbonato. Con paréntesis se cuenta así: en Mg(OH)₂, el 2 de abajo multiplica todo lo del paréntesis: 1 Mg, 2 O y 2 H.'
        ]],
        ['10. Ácidos fuertes y débiles (por si pregunta)', [
          'Un ácido <b>fuerte</b> (HCl, H₂SO₄, HNO₃) suelta todo su H⁺ en el agua. Uno <b>débil</b> (el del vinagre, el del limón) suelta solo una parte. Por eso las cuentas exactas de diluir solo valen para los fuertes. No entra en la clase ni en el nivel del ICFES: si pregunta, con esa frase basta.'
        ]],
        ['11. Los estados de la materia, con partículas', [
          'Todo está hecho de partículas que se mueven. Lo que cambia de un estado a otro es <b>qué tan juntas están y cuánto se mueven</b>, no las partículas mismas. <b>Sólido:</b> pegadas y en orden; solo vibran en su sitio; tiene forma y volumen fijos. <b>Líquido:</b> juntas pero desordenadas; se deslizan unas sobre otras; toma la forma del recipiente y va al fondo. <b>Gas:</b> muy separadas, moviéndose rápido en todas direcciones; llenan todo el recipiente.',
          'Al cambiar de estado, <b>las partículas no cambian</b>: el vapor sigue siendo H₂O, igual que el hielo. Por eso un cambio de estado es un <b>cambio físico</b>, no una reacción química (en una reacción, las moléculas sí cambian: se rompen y los átomos cambian de pareja).',
          '<b>La masa no cambia</b>, porque son las mismas partículas. Lo que cambia es el espacio que ocupan: el gas ocupa muchísimo más, así que es <b>mucho menos denso</b> (densidad = masa ÷ volumen). Un litro de agua líquida hecho vapor ocuparía unos 1700 litros.',
          'Trampas del ICFES: «el gas pesa menos porque perdió masa» (falso: la masa es la misma), «las partículas se hacen más grandes» (falso: se separan) y dibujos en los que el gas aparece con partículas distintas o partidas (falso: son las mismas moléculas, enteras).'
        ]],
        ['12. Los nombres de los cambios de estado', [
          'Calentando: <b>fusión</b> (sólido → líquido: el hielo que se derrite), <b>evaporación</b> (líquido → gas; cuando pasa en todo el líquido y burbujea, se llama <b>ebullición</b>) y <b>sublimación</b> (sólido → gas sin pasar por líquido: el hielo seco, que es CO₂ sólido, y las bolitas de naftalina).',
          'Enfriando, al revés: <b>condensación</b> (gas → líquido: el vapor que moja el espejo del baño) y <b>solidificación</b> (líquido → sólido: el agua en el congelador). De gas a sólido directo se llama <b>deposición</b> o sublimación inversa (la escarcha); no hace falta.',
          'Una sustancia se funde y se solidifica a la misma temperatura (el agua, a 0 °C), y hierve y se condensa a la misma temperatura (el agua, a 100 °C al nivel del mar). Es la misma frontera recorrida en los dos sentidos.'
        ]],
        ['13. La curva de calentamiento', [
          'Si se calienta un sólido con una estufa que da siempre el mismo calor y se anota la temperatura, sale una gráfica con <b>cinco tramos</b>: sube (se calienta el sólido), <b>plano</b> (se funde), sube (se calienta el líquido), <b>plano</b> (hierve) y sube (se calienta el gas).',
          '<b>Por qué hay tramos planos:</b> mientras se funde o hierve, el calor de la estufa no se usa para calentar sino para separar las partículas (romper lo que las mantiene juntas). Por eso la temperatura se queda quieta hasta que todo cambió de estado. Mientras dura el tramo plano, hay de los dos estados juntos: hielo con agua, o agua con vapor.',
          'Es la tercera apuesta: si se sube el fuego mientras el agua hierve, la temperatura sigue en 100 °C; solo hierve más rápido. (Por eso, para cocinar, bajar el fuego cuando ya hierve ahorra gas sin cocinar más lento).',
          '<b>La altura de los tramos planos es la huella de la sustancia:</b> la del primero es la temperatura de fusión, y la del segundo, la de ebullición. Con una tabla de sustancias, se identifica cuál es. Ojo: hay que mirar <b>los dos</b> tramos, porque dos sustancias pueden hervir a la misma temperatura y fundirse a temperaturas distintas (pasa en la pregunta 28 de 2019).',
          'La curva de enfriamiento es la misma, al revés: baja, plano (se condensa), baja, plano (se solidifica), baja.',
          'Una mezcla (agua con sal, por ejemplo) no tiene tramos tan planos: va cambiando poco a poco. No hace falta para la clase.'
        ]],
        ['14. Hervir depende de la presión', [
          'Un líquido hierve cuando sus partículas tienen fuerza para escaparse contra el aire que las empuja desde arriba. <b>Con menos presión del aire, se escapan más fácil: hierve a menos temperatura.</b> Con más presión, a más.',
          'Ejemplos de Colombia: al nivel del mar (Cartagena, Barranquilla) el agua hierve a 100 °C; en Bogotá, a 2600 m, a unos 92 °C; en la cima de un nevado, a unos 83 °C. Por eso en la altura los fríjoles tardan más en ablandarse: el agua no pasa de 92. La <b>olla a presión</b> hace lo contrario: encierra el vapor, sube la presión y el agua hierve a unos 120 °C, así que cocina más rápido.',
          'En la pregunta 21 de 2019, el enunciado regala la regla: «hierve cuando la presión de vapor iguala la presión atmosférica». La temperatura de fusión, en cambio, casi no cambia con la altura.'
        ]],
        ['15. Los gases (una frase)', [
          'Si se calienta un gas sin dejarlo cambiar de presión, se expande: ocupa más volumen (el globo que se infla al sol). Si se aprieta, ocupa menos. En la pregunta 14 de 2023 solo hay que leer dos puntos de la gráfica de volumen contra temperatura. No hace falta ninguna fórmula de gases.'
        ]],
        ['16. Las preguntas del ICFES de hoy, una por una', [
          '<b>2023, pregunta 18 (página 9).</b> Una tabla con el pH de seis sustancias y cuatro gráficas: ¿cuál muestra esos datos? Se revisa cada gráfica contra la tabla, sustancia por sustancia: el eje tiene que llegar hasta 8 (el agua de mar), y el refresco (3,0) tiene que quedar más bajo que el jugo de naranja (3,5). Las otras tienen el eje cortado, los nombres cambiados por números o una línea que sube sin respetar los valores. Clave: D.',
          '<b>2019, pregunta 1 (página 5).</b> Un recipiente con agua líquida se calienta: ¿cuál dibujo muestra el gas y el líquido? El gas tiene que tener las <b>mismas moléculas, enteras</b>, separadas y repartidas por todo el recipiente; el líquido, juntas en el fondo. Se descartan los dibujos con partículas distintas a las del agua o con el gas amontonado como un líquido. Clave: B.',
          '<b>2019, pregunta 11 (página 9).</b> El hielo seco pasa de sólido a gas: ¿por qué baja la densidad? Porque la distancia entre partículas y el volumen aumentan, con la misma masa. Trampas: las opciones que dicen que la masa disminuye (falso: son las mismas partículas) y la que dice que la distancia disminuye (al revés). Clave: B.',
          '<b>2019, pregunta 28 (página 17).</b> Una curva de calentamiento y una tabla de cuatro sustancias: ¿cuál es? Los tramos planos están en 0 °C y en 100 °C: agua. La trampa: el 2-butanol también hierve a 100 °C, pero se funde a −115; por eso hay que mirar los dos tramos. Clave: B.',
          '<b>2019, pregunta 21 (página 14).</b> Una olla de agua a 25 km de altura, donde hay muy poco aire: ¿cómo hierve? A menos de 100 °C, porque la presión es menor. El enunciado regala la regla. Trampas: la opción con la razón correcta y la dirección al revés («a más de 100») y las exageradas («nunca hierve», «se congela»). Clave: A.',
          '<b>Si sobra tiempo: 2023, pregunta 14 (página 7).</b> Gráfica del volumen de un gas contra la temperatura: de −153 °C a −33 °C, ¿qué pasa con el volumen? Se leen los dos puntos en la gráfica: aumenta de 10 L a 20 L. Clave: D. <b>Y 2019, pregunta 26 (página 16):</b> un experimento mal planteado porque compara densidades a temperaturas distintas; es «leer un experimento» de la clase 8. Clave: A.'
        ]]
      ]
    },
    antes: [
      'Hay que publicar el módulo 9 antes de la clase. Confirma que en su plataforma aparece como disponible.',
      'Lee «Química desde cero, parte 3», abajo. Con eso basta: no hace falta nada más.',
      'Prueba antes las dos mesas: en la mesa de pH, el reto 2 (dos indicadores), el 5 (diluir) y el 8 (neutralizar); en la curva de calentamiento, el reto 1 (la curva que se dibuja sola y la tabla de sustancias).',
      'Calentamiento de unos 10 minutos, antes de la llamada: una ronda de «Despejar y reemplazar» (módulo 1, rondas de práctica).',
      'Que tenga papel, lápiz y la calculadora del examen: hoy se usa la tecla log.',
      'Ten abiertos los cuadernillos: el de 2019 en las páginas 5, 9, 14 y 17 (preguntas 1, 11, 21 y 28) y el de 2023 en la página 9 (pregunta 18). Si sobra tiempo: 2023, página 7 (pregunta 14), y 2019, página 16 (pregunta 26).',
      'Ten a mano un cronómetro: el del celular basta.'
    ],
    objetivos: [
      'Decir si una sustancia es ácida, neutra o básica por su pH, y cuál es más fuerte.',
      'Leer una tabla de indicadores y recortar el rango del pH con dos de ellos.',
      'Pasar de [H⁺] a pH y al revés con potencias de 10, y decir cuántas veces más ácida es una sustancia que otra.',
      'Predecir qué pasa con el pH al diluir y al neutralizar, y sacar el pH de una base con la regla del 14.',
      'Explicar los cambios de estado con partículas: las mismas, más o menos separadas, con la misma masa.',
      'Leer una curva de calentamiento: los tramos planos, qué sustancia es y por qué el agua hierve a menos de 100 °C en la altura.'
    ],
    enfoque: [
      'No tienes que saber química de antes: todo lo que dices está en las diapositivas y en «Química desde cero, parte 3». Si pregunta algo que no está, la respuesta honesta es «eso no entra en el examen; lo miramos después».',
      '<b>Lo fácil se olvida.</b> Él siente que la química es fácil, deja de atender y después no recuerda los nombres: en la clase 9 entendió los reactivos y los productos, y al rato decía «no sé». No es que no entienda: lo escucha, le parece obvio y no lo guarda. No se arregla explicando más, sino haciéndolo producir. Hoy hay tres herramientas: (1) <b>él lo dice primero</b>: antes de cada definición, predice; después, la repite con sus palabras; (2) <b>preguntas de regreso</b>: unos 10 minutos después de cada idea, sin avisar (en el guion dicen «Pregunta de regreso»); y (3) <b>apuestas donde la intuición falla</b>, para que lo «fácil» deje de serlo en los primeros minutos. Al empezar, díselo de frente, como a un adulto (está en el primer bloque).',
      '<b>Su manera vale si pasa el chequeo.</b> Como en la clase 9: no le cambies el camino, pídele que lo diga en voz alta y que lo compruebe. Hoy los chequeos son: un ácido diluido sigue por debajo de 7; con la calculadora, el pH queda entre los dos enteros que se estimaron antes; en una neutralización, los átomos cuadran; un gas tiene la misma masa que el líquido del que salió.',
      'Hoy hay dos temas. El pH está en el correo de la convocatoria, y los estados de la materia salen en los cuadernillos del ICFES tanto como la estequiometría (se responden leyendo un dibujo o una gráfica). Del pH, además del nivel ICFES, entran la regla del 14 y la tecla log: un examen de admisión con calculadora puede pedirlas.',
      'Recordar sin mirar: la clase abre con unas flechas, una reacción y una concentración, en el papel y sin repaso antes.',
      'Predecir antes de actuar: las mesas no cambian hasta que responde.',
      'La guía se retira: las mesas tienen mucha guía, el papel ninguna y las preguntas del ICFES van con calculadora, cronómetro y sin ayuda.',
      'Cuida el reloj: a los 54 minutos empiezan las preguntas del ICFES, pase lo que pase.'
    ],
    minimo: [
      ['La escala', 'Menor que 7, ácido; 7, neutro; mayor que 7, básico. Más lejos de 7, más fuerte.'],
      ['Indicadores', 'Dan un rango, no el número. Tornasol: rojo en ácido, azul en base. Con dos indicadores, se recorta el rango.'],
      ['pH y potencias de 10', 'pH 3 es [H⁺] = 10⁻³ = 0,001 mol/L (M). Menos pH, más H⁺. Cada punto, 10 veces.'],
      ['Diluir', 'Diluir 10 veces: el pH se acerca 1 punto a 7. Con agua nunca cruza el 7.'],
      ['Bases y regla del 14', 'Con [OH⁻]: primero el pOH; pH = 14 − pOH.'],
      ['Neutralizar', 'Ácido + base → sal + agua. Reactivos a la izquierda, productos a la derecha. El pH va hacia 7.'],
      ['Estados', 'Las partículas no cambian, solo se separan: misma masa, más volumen, menos densidad. Cambio físico, no reacción.'],
      ['Curva de calentamiento', 'Tramo plano: cambia el estado y la temperatura no sube. Su altura identifica la sustancia. Menos presión, hierve antes.']
    ],
    guion: [
      {
        tiempo: '0–5 min', titulo: 'Recordar sin mirar: flechas, una reacción y una concentración', comparte: 'Tú, con la presentación en pantalla completa', ruta: 'index.html#m9-ideas-p1', boton: 'Abrir la parte 1',
        pasos: [
          { t: 'accion', x: 'Comparte tu pantalla, abre el módulo 9, «Ideas clave», parte 1, y pulsa «Pantalla completa». Las respuestas están tapadas: se destapan una por una con la flecha →, después de que él responda.' },
          { t: 'diapo', n: 1 },
          { t: 'tu', x: 'Hoy es la última clase de química. Vamos a ver el pH, que es uno de los temas del examen, y los estados de la materia, que salen mucho en las preguntas del ICFES. Al final de la clase va a poder hacer las tres cosas de esta lista.' },
          { t: 'tu', x: 'Antes, le cuento algo que le voy a hacer hoy. La clase pasada usted entendió todo, pero al rato le pregunté cuáles eran los reactivos y me dijo «no sé». Eso no es porque no entienda: es que cuando algo parece fácil, uno lo escucha y no lo guarda. Entonces hoy, lo que le parezca fácil se lo voy a volver a preguntar más tarde, sin avisar. No es para pillarlo: es porque lo que uno saca de la cabeza varias veces es lo que se queda para el examen.' },
          { t: 'tu', x: 'Empecemos por ahí: tres cosas de cabeza.' },
          { t: 'diapo', n: 2 },
          { t: 'pregunta', x: 'En el papel y sin mirar nada: dibuje las flechas de la lámpara, con su nombre; diga cuáles son los reactivos y los productos de la reacción y cuántos hidrógenos hay a cada lado; y calcule la concentración del azúcar. Tiene tres minutos. Me avisa cuando termine.', r: 'Pon el cronómetro en 3 minutos y quédate callado. No le recuerdes nada antes: lo que salga solo es lo que de verdad se le quedó.' },
          { t: 'diapo', n: 3 },
          { t: 'pregunta', x: 'Listo. ¿Quién toca la lámpara?', r: 'El cable. Destapa. Si dice «la gravedad» o «el techo», dile: «La gravedad la jala desde lejos: esa flecha es el peso. Y el techo no la toca: la toca el cable, que está pegado al techo».' },
          { t: 'pregunta', x: '¿Cuál flecha es más larga, el peso o la del cable?', r: 'Ninguna: son iguales. Destapa. Si dice que el peso, dile: «Está quieta. Si no se mueve, las flechas empatan, como el paracaidista de la clase pasada».' },
          { t: 'accion', x: 'Destapa: aparecen las flechas. La del cable se llama tensión.' },
          { t: 'pregunta', x: '¿Y el azúcar? ¿Qué concentración le dio?', r: '10 %: 25 entre 250, por 100. Destapa. Si le dio 11,1 %, dividió entre 225, el agua sola. Dile: «La concentración se divide entre toda la solución: azúcar más agua, 25 + 225 = 250».' },
          { t: 'accion', x: 'Destapa el recuadro de abajo.' },
          { t: 'diapo', n: 4 },
          { t: 'pregunta', x: 'Ahora la reacción. ¿Cuáles son los reactivos?', r: 'El zinc (Zn) y el ácido clorhídrico (HCl). Destapa. Si dice «no sé» o se confunde de lado, no se lo digas todavía. Pregúntale: «¿Qué hay a la izquierda de la flecha?». Y después: «¿Eso es lo que entra o lo que sale?». Que la palabra la diga él.' },
          { t: 'pregunta', x: '¿Y los productos?', r: 'ZnCl₂ y H₂. Destapa.' },
          { t: 'pregunta', x: '¿Cuántos átomos de hidrógeno hay a la izquierda? ¿Y a la derecha?', r: 'Izquierda: 2 · 1 = 2 (el 2 de adelante por el 1 implícito del HCl). Derecha: el H₂, 2. Destapa los dos. Si dice 3 a la izquierda, sumó el 2 con el 1: dile «Dibuje las dos moléculas de HCl: ¿cuántas bolitas H hay?».' },
          { t: 'tu', x: 'Reactivos: lo que reacciona, a la izquierda de la flecha. Productos: lo que se produce, a la derecha. Fíjese en las palabras: reactivo, de reaccionar; producto, de producir. Aquí un ácido, el HCl, ataca un metal, el zinc, y suelta gas hidrógeno. Hoy vamos a ver mucho de ácidos.' },
          { t: 'pregunta', x: 'Dígamelo usted, con sus palabras: ¿qué es un reactivo y qué es un producto?', r: 'Que lo diga él, aunque sea con otras palabras: «lo que entra y lo que sale», «lo que reacciona y lo que se forma». Si no le sale, no se lo digas: vuelve a la flecha y pregúntale qué hay de cada lado.' },
          { t: 'ojo', x: 'Anota si se acordó de los reactivos y los productos. Se los vas a volver a preguntar en las preguntas de regreso.' }
        ]
      },
      {
        tiempo: '5–13 min', titulo: 'Modelo: tres apuestas, la escala del pH y los indicadores', comparte: 'Tú', ruta: 'index.html#m9-ideas-p1', boton: 'Abrir la parte 1',
        pasos: [
          { t: 'diapo', n: 5 },
          { t: 'tu', x: 'Tres apuestas. Léalas y escriba en el papel qué cree que pasa en cada una. Lo primero que le diga la intuición: no lo piense mucho. No se las voy a corregir ahora; las vamos resolviendo en la clase y al final miramos cuáles acertó.' },
          { t: 'pregunta', x: '¿Ya? Léame lo que escribió en cada una.', r: 'Lo normal: que con mucha agua el limón sí puede volverse básico, que la gaseosa es «un poco» o «el doble» de ácida, y que con más fuego el agua se calienta más. No corrijas ni des pistas. Solo di: «Listo, quedan anotadas».' },
          { t: 'diapo', n: 6 },
          { t: 'tu', x: 'El pH es un número que dice qué tan ácida o qué tan básica es una sustancia disuelta en agua. Va casi siempre de 0 a 14. En la barra, el ámbar es un lado y el azul es el otro.' },
          { t: 'pregunta', x: 'Usted ya ha oído de esto. Por debajo de 7, ¿qué cree que es: ácido o básico?', r: 'Ácido. Destapa. Si no sabe, dile: «El limón es ácido, y tiene pH 2».' },
          { t: 'pregunta', x: '¿Y justo en 7?', r: 'Neutro: ni ácido ni básico, como el agua pura. Destapa.' },
          { t: 'pregunta', x: '¿Y por encima de 7?', r: 'Básico, que también se dice alcalino. Destapa: aparecen los nombres en la barra.' },
          { t: 'pregunta', x: '¿Qué es más ácido: algo de pH 1 o algo de pH 5?', r: 'pH 1. Destapa. Si dice pH 5 «porque es más grande», dile: «Ácido es el lado de abajo. ¿Cuál está más lejos de 7, hacia el 0?».' },
          { t: 'tu', x: 'Cuanto más lejos de 7, más fuerte. Un ácido fuerte está cerca de 0; una base fuerte, cerca de 14. Algo de pH 6 o de pH 8 es casi neutro.' },
          { t: 'accion', x: 'Destapa el recuadro de abajo.' },
          { t: 'diapo', n: 7 },
          { t: 'tu', x: 'Así quedan algunas cosas de la casa. El limón, 2; el vinagre, 3; el agua pura, 7; la sangre, 7,4; el jabón, 10; el límpido, 12,5.' },
          { t: 'pregunta', x: '¿El vinagre es ácido, neutro o básico?', r: 'Ácido. Destapa.' },
          { t: 'pregunta', x: '¿Y la sangre, de 7,4?', r: 'Básica, apenas: está muy cerca de 7. Destapa. Si dice neutra, dile: «Está cerquita, pero por encima de 7: es básica, aunque muy poco».' },
          { t: 'pregunta', x: '¿Y el límpido?', r: 'Básico, y fuerte: está lejos de 7. Destapa.' },
          { t: 'tu', x: 'Los ácidos son agrios, como el limón. Las bases son amargas y se sienten jabonosas, como el jabón. Pero en un laboratorio nada se prueba ni se toca: para saber si algo es ácido o básico se usan los indicadores.' },
          { t: 'accion', x: 'Destapa el recuadro de abajo.' },
          { t: 'diapo', n: 8 },
          { t: 'tu', x: 'Un indicador es una sustancia que cambia de color según el pH. El más conocido es el papel tornasol: se pone rojo con un ácido y azul con una base. Y hay uno casero: el jugo de repollo morado, que se pone rojo en un ácido, morado en un neutro y verde o amarillo en una base.' },
          { t: 'pregunta', x: 'Un líquido pone azul el papel tornasol. ¿Qué es?', r: 'Básico. Destapa.' },
          { t: 'pregunta', x: '¿El tornasol le dice el pH exacto, si es 8 o si es 12?', r: 'No: solo si es ácido o básico. Destapa.' },
          { t: 'tu', x: 'Un indicador da un rango, no el número. Para el número exacto se usa un pHmetro, un aparato que se mete en el líquido. En el examen suelen dar una tabla de indicadores: cada color quiere decir un rango de pH. Eso lo va a leer ahora en la mesa.' },
          { t: 'accion', x: 'Destapa el recuadro de abajo.' },
          { t: 'diapo', n: 9 },
          { t: 'tu', x: 'Su turno. Comparta su pantalla y abra la mesa de pH: los retos 1 y 2. Antes de cada clic me dice en voz alta qué va a responder y por qué.' },
          { t: 'accion', x: 'Sal de la pantalla completa (Esc) y deja de compartir.' }
        ]
      },
      {
        tiempo: '13–19 min', titulo: 'Guiado: la mesa de pH, retos 1 y 2', comparte: 'Él', ruta: 'index.html#m9-ph', boton: 'Abrir la mesa',
        pasos: [
          { t: 'el', x: 'Reto 1: tres cosas de la casa, ácido, neutro o básico, y cuál es la base más fuerte.' },
          { t: 'ojo', x: 'Si en el agua de mar dice «neutra porque está cerca de 7» o «ácida porque es salada», dile: «¿Está por encima o por debajo de 7? Salado no quiere decir ácido».' },
          { t: 'el', x: 'Reto 2: leer la tabla de dos indicadores y recortar el rango.' },
          { t: 'ojo', x: 'Si se pierde con la tabla, dile: «Lea solo la fila del rojo de metilo. ¿Con qué número va el amarillo: con el “menor que” o con el “mayor que”?». Y después lo mismo con la fenolftaleína. Cada indicador dice «mayor que» o «menor que»; juntos, el pH tiene que cumplir los dos.' },
          { t: 'accion', x: 'Al terminar el reto 2 aparece «Seguir con las ideas clave, parte 2»: ahí compartes tú.' }
        ]
      },
      {
        tiempo: '19–25 min', titulo: 'Modelo: el pH y las potencias de 10', comparte: 'Tú', ruta: 'index.html#m9-ideas-p2', boton: 'Abrir la parte 2',
        pasos: [
          { t: 'accion', x: '«Ideas clave», parte 2, en pantalla completa.' },
          { t: 'pregunta', x: 'Pregunta de regreso, sin mirar: en la reacción del zinc, ¿cuáles eran los reactivos? ¿Y qué quiere decir reactivo?', r: 'El zinc y el HCl; lo que reacciona, a la izquierda. Si no se acuerda, no se lo digas: «¿Qué hay a la izquierda de la flecha? ¿Eso entra o sale?». Que lo diga él.' },
          { t: 'diapo', n: 10 },
          { t: 'tu', x: 'Ahora, qué mide el pH. Un ácido, cuando se disuelve en agua, suelta H más: hidrógenos que perdieron su electrón. Eso es lo que lo hace ácido. Y el pH dice cuánto H más hay en cada litro. Esa cantidad se escribe H más entre corchetes, y va en moles por litro: es la concentración de la clase 8, pero en moles.' },
          { t: 'tu', x: 'Las cantidades son muy pequeñas. Con pH 1 hay 0,1 moles de H más por litro. Eso, con potencias de 10, es 10 a la menos 1.' },
          { t: 'pregunta', x: 'Con pH 2 hay 0,01. ¿Cómo se escribe como potencia de 10?', r: '10 a la menos 2. Destapa. Si no lo ve, dile: «¿En qué lugar después de la coma está el 1?».' },
          { t: 'pregunta', x: '¿Y con pH 3, 0,001?', r: '10 a la menos 3. Destapa.' },
          { t: 'pregunta', x: '¿Y el agua pura, de pH 7?', r: '10 a la menos 7. Destapa.' },
          { t: 'tu', x: 'Ve la regla: el pH es el exponente, sin el menos. pH 3 es 10 a la menos 3 moles de H más por litro. Y cuando un examen escribe una M mayúscula, quiere decir moles por litro.' },
          { t: 'ojo', x: 'Si cuenta los ceros (en 0,001 hay tres ceros si se cuenta el de antes de la coma), dile: «No cuente ceros: cuente en qué lugar después de la coma está el 1».' },
          { t: 'accion', x: 'Destapa el recuadro de abajo.' },
          { t: 'diapo', n: 11 },
          { t: 'pregunta', x: 'Con pH 2 hay 0,01 y con pH 3 hay 0,001. ¿Cuál tiene más H más?', r: 'El de pH 2. Destapa. Si dice el de pH 3 porque «3 es más que 2», dile: «Compare los números de la izquierda: ¿qué es más, 0,01 o 0,001? Piense en plata: un centavo o un milésimo».' },
          { t: 'pregunta', x: '¿Cuántas veces más?', r: '10 veces. Destapa.' },
          { t: 'pregunta', x: '¿Y pH 2 contra pH 4?', r: '10 · 10 = 100 veces. Destapa. Si dice 20 o 2, dile: «Cada punto es por 10. Dos puntos: por 10, y otra vez por 10».' },
          { t: 'tu', x: 'Por eso el pH más bajo es el más ácido: menos pH, más H más. Y la escala no va de uno en uno: va de 10 en 10. Dos puntos son 100 veces; tres, mil.' },
          { t: 'accion', x: 'Destapa el recuadro de abajo.' },
          { t: 'diapo', n: 12 },
          { t: 'tu', x: 'Ahora sí, la segunda apuesta: la gaseosa de pH 3 y el café de pH 5.' },
          { t: 'pregunta', x: '¿Cuántos puntos de diferencia hay?', r: '2. Destapa.' },
          { t: 'pregunta', x: 'Entonces, ¿cuántas veces más ácida es la gaseosa?', r: '100 veces. Destapa. Pregúntale qué había apostado.' },
          { t: 'tu', x: 'No es un poquito más: es 100 veces más H más. Segunda apuesta resuelta.' },
          { t: 'diapo', n: 13 },
          { t: 'tu', x: 'Esta es por si en el examen el número no es tan redondo. Cuando el número de adelante es 1, el pH se lee directo. Cuando no, por ejemplo 2 por 10 a la menos 3, se usa la tecla log de la calculadora.' },
          { t: 'pregunta', x: 'Antes de la calculadora: 2 por 10 a la menos 3 es 0,002. ¿Entre qué pH cree que queda?', r: 'Entre 2 y 3: 0,002 está entre 0,001 (pH 3) y 0,01 (pH 2). Destapa. Si no lo ve, dile: «0,002 es un poco más que 0,001. Más H más que pH 3: un poco más ácido que 3».' },
          { t: 'pregunta', x: 'Ahora tecléelo en su calculadora así: menos, log, abre paréntesis, 2, la tecla por 10 a la x, menos, 3, cierra, igual. ¿Cuánto le da?', r: '2,69…, o sea 2,7. Destapa. Si le da negativo, le faltó el menos del principio. Si le da otra cosa, que revise que usó la tecla (−) del signo, no la de restar, y la tecla ×10ˣ (o EXP).' },
          { t: 'tu', x: 'Queda entre 2 y 3, como estimamos. Ese es el chequeo: antes de la calculadora, se piensa entre qué enteros va. Si la calculadora da algo afuera, se tecleó mal.' },
          { t: 'ojo', x: 'Si vas atrasado, esta diapositiva se salta: es la que menos sale en el examen. Queda el ejercicio 14 de la práctica de tarea.' },
          { t: 'diapo', n: 14 },
          { t: 'tu', x: 'Su turno: los retos 3 y 4 de la mesa. Para cada pH, ¿en qué lugar después de la coma va el 1?' },
          { t: 'accion', x: 'Sal de la pantalla completa y deja de compartir: él abre la mesa.' }
        ]
      },
      {
        tiempo: '25–30 min', titulo: 'Guiado: la mesa de pH, retos 3 y 4', comparte: 'Él', ruta: 'index.html#m9-ph', boton: 'Abrir la mesa',
        pasos: [
          { t: 'el', x: 'Reto 3: la lluvia ácida, de 0,0001 a pH, y el maracuyá, de pH a mol por litro.' },
          { t: 'ojo', x: 'En el maracuyá tiene que escribir 0,001. Si escribe 0,0001 o 3, dile: «pH 3: el 1 va en el tercer lugar después de la coma».' },
          { t: 'el', x: 'Reto 4: cuántas veces más H más tiene la lluvia que el lago, y una sustancia de pH 1.' },
          { t: 'ojo', x: 'Si responde 2 o 3 (la resta), dile: «Esos son los puntos. ¿Y cuántas veces es cada punto?».' },
          { t: 'accion', x: 'Al terminar el reto 4 aparece «Seguir con las ideas clave, parte 3».' }
        ]
      },
      {
        tiempo: '30–36 min', titulo: 'Modelo: diluir, las bases y neutralizar', comparte: 'Tú', ruta: 'index.html#m9-ideas-p3', boton: 'Abrir la parte 3',
        pasos: [
          { t: 'accion', x: '«Ideas clave», parte 3, en pantalla completa.' },
          { t: 'pregunta', x: 'Pregunta de regreso, sin mirar: ¿qué pH tiene algo con 0,01 moles de H más por litro? ¿Y es ácido o básico?', r: 'pH 2, ácido. Si duda, no se lo digas: «¿En qué lugar después de la coma va el 1?».' },
          { t: 'diapo', n: 15 },
          { t: 'tu', x: 'Ahora, qué pasa al diluir. Un vaso de jugo de limón, de pH 2. Le echamos agua hasta que el volumen sea 10 veces más. El H más que había sigue ahí, pero repartido en 10 veces más agua: cada litro tiene 10 veces menos.' },
          { t: 'pregunta', x: 'Si cada litro tiene 10 veces menos H más, ¿qué pH queda?', r: 'pH 3. Destapa: aparece el segundo vaso, más claro. Si dice 1, dile: «Menos H más es menos ácido. ¿El pH sube o baja?».' },
          { t: 'pregunta', x: '¿Y diluido 100 veces?', r: 'pH 4: 100 veces son dos veces 10. Destapa.' },
          { t: 'pregunta', x: 'Ahora la primera apuesta. Si le sigo echando agua, muchísima, ¿puede pasar de 7 y volverse básico?', r: 'No: se acerca a 7, pero no lo pasa. Destapa. Si dice que sí, dile: «¿Qué pH tiene el agua pura? Si le echo agua y más agua, ¿a qué se va pareciendo?».' },
          { t: 'tu', x: 'Al diluir, un ácido sube hacia 7, y una base baja hacia 7. Los dos se acercan a 7, que es el pH del agua pura. Por eso, con agua, nunca se cruza: lo más que llega el limón es a casi 7. Primera apuesta resuelta.' },
          { t: 'accion', x: 'Destapa el recuadro de abajo.' },
          { t: 'diapo', n: 16 },
          { t: 'tu', x: 'Ahora las bases. Una base, en agua, suelta O H menos. Y así como el pH es el exponente del H más, el pOH es el exponente del O H menos. Y hay una regla que siempre se cumple en el agua: el pH más el pOH dan 14.' },
          { t: 'pregunta', x: 'Una base tiene 10 a la menos 3 de O H menos. ¿Qué pOH tiene?', r: '3. Destapa.' },
          { t: 'pregunta', x: '¿Y qué pH?', r: '14 − 3 = 11. Destapa. Si dice 3, dile: «Ese es el pOH. El pH es lo que le falta para llegar a 14». Si dice 17, sumó: «Juntos suman 14: ¿cuánto le falta al 3?».' },
          { t: 'tu', x: 'Si el examen le da el O H menos, primero el pOH y después el pH es lo que falta para 14. pH 11: una base, como tiene que ser.' },
          { t: 'accion', x: 'Destapa el recuadro de abajo.' },
          { t: 'diapo', n: 17 },
          { t: 'tu', x: 'Por último, qué pasa cuando se junta un ácido con una base. Reaccionan, y a eso se le dice neutralizar. Esta es la ecuación: ácido clorhídrico con hidróxido de sodio, que es la soda cáustica.' },
          { t: 'pregunta', x: '¿Cuáles son los reactivos aquí? Dígame qué es cada uno: ¿ácido o base?', r: 'HCl, el ácido, y NaOH, la base. Destapa. Si se confunde de lado, pregúntale qué está a la izquierda de la flecha.' },
          { t: 'pregunta', x: '¿Y los productos?', r: 'NaCl, que es una sal (la de cocina), y H₂O, agua. Destapa.' },
          { t: 'pregunta', x: '¿Está balanceada? Cuente.', r: 'Sí: a cada lado hay 2 H, 1 Cl, 1 Na y 1 O. Destapa. Que cuente él, elemento por elemento.' },
          { t: 'pregunta', x: '¿Y qué cree que pasa con el pH cuando se mezclan?', r: 'Va hacia 7. Destapa. Si no sabe, dile: «La base se gasta con el ácido: ¿queda más o menos H más?».' },
          { t: 'tu', x: 'Ácido más base da sal más agua. Siempre sale agua. Con la cantidad justa queda neutro, en 7; si se echa base de más, pasa de 7. Esa es la diferencia con diluir: con agua nunca se cruza el 7; con una base, sí se puede.' },
          { t: 'accion', x: 'Destapa el recuadro de abajo.' },
          { t: 'diapo', n: 18 },
          { t: 'tu', x: 'Su turno: los retos 5 a 8 de la mesa. Antes de cada clic: ¿el pH sube o baja, y hasta dónde?' },
          { t: 'accion', x: 'Sal de la pantalla completa y deja de compartir.' }
        ]
      },
      {
        tiempo: '36–43 min', titulo: 'Guiado: la mesa de pH, retos 5 a 8', comparte: 'Él', ruta: 'index.html#m9-ph', boton: 'Abrir la mesa',
        pasos: [
          { t: 'el', x: 'Reto 5: diluir el ácido muriático dos veces, de pH 1 a pH 2 y a pH 3.' },
          { t: 'ojo', x: 'Si dice que el pH baja «porque hay más líquido», dile: «¿Hay más o menos H más en cada litro?».' },
          { t: 'el', x: 'Reto 6: diluir una base. Baja hacia 7 y no lo cruza.' },
          { t: 'el', x: 'Reto 7: el destapacañerías, del O H menos al pOH y al pH.' },
          { t: 'el', x: 'Reto 8: la leche de magnesia contra la acidez del estómago. Reactivos, productos, contar hidrógenos con paréntesis, y qué pasa con el pH.' },
          { t: 'ojo', x: 'En el reto 8, el paréntesis es nuevo. Si cuenta mal el Mg(OH)₂, dile: «El 2 de abajo multiplica todo lo del paréntesis: es como escribir OH dos veces. ¿Cuántos H hay?».' },
          { t: 'pregunta', x: 'En el reto 8, antes de elegir: ¿cuáles son los reactivos y por qué?', r: 'HCl y Mg(OH)₂, porque están a la izquierda: es lo que reacciona. Esta es otra pregunta de regreso, disfrazada: que lo diga con la razón.' },
          { t: 'ojo', x: 'Si vas atrasado, el reto 7 queda de tarea: el 5, el 6 y el 8 son los que no se saltan.' },
          { t: 'accion', x: 'Al terminar el reto 8 aparece «Seguir con las ideas clave, parte 4».' }
        ]
      },
      {
        tiempo: '43–49 min', titulo: 'Modelo: los estados de la materia y la curva de calentamiento', comparte: 'Tú', ruta: 'index.html#m9-ideas-p4', boton: 'Abrir la parte 4',
        pasos: [
          { t: 'accion', x: '«Ideas clave», parte 4, en pantalla completa.' },
          { t: 'pregunta', x: 'Pregunta de regreso, sin mirar: si a un ácido le echo agua, ¿qué le pasa al pH? ¿Y qué sale de un ácido con una base?', r: 'Sube hacia 7, sin pasarlo; sal y agua. Si duda, no se lo digas: pregúntale qué pH tiene el agua pura.' },
          { t: 'diapo', n: 19 },
          { t: 'tu', x: 'Cambiamos de tema: los estados de la materia. Sale mucho en el ICFES y se responde mirando dibujos y gráficas. Todo está hecho de partículas. Aquí están las mismas doce partículas en tres estados: sólido, líquido y gas.' },
          { t: 'pregunta', x: '¿En cuál están más separadas?', r: 'En el gas. Destapa.' },
          { t: 'tu', x: 'En el sólido, pegadas y en orden: solo vibran en su sitio. En el líquido, juntas pero desordenadas: se deslizan, y por eso el líquido toma la forma del vaso. En el gas, separadas y moviéndose rápido: llenan todo el recipiente.' },
          { t: 'pregunta', x: 'Cuando el agua hierve y se vuelve vapor, ¿las moléculas siguen siendo H₂O, o se vuelven otra cosa?', r: 'Siguen siendo H₂O. Destapa. Si dice que se vuelven hidrógeno y oxígeno, dile: «Eso sería una reacción, como la de la clase pasada. Al hervir no se rompen: solo se separan unas de otras».' },
          { t: 'pregunta', x: '¿Y cambia la masa?', r: 'No: cambia el espacio que ocupan. Destapa. Si dice que el gas pesa menos, dile: «¿Se perdió alguna partícula? Son las mismas, más separadas».' },
          { t: 'tu', x: 'Un cambio de estado no cambia las partículas: solo cuánto se separan. Por eso no es una reacción química. Y como la masa es la misma pero ocupa muchísimo más, el gas es mucho menos denso. Esto lo va a necesitar en dos preguntas del ICFES de hoy.' },
          { t: 'accion', x: 'Destapa el recuadro de abajo.' },
          { t: 'diapo', n: 20 },
          { t: 'tu', x: 'Los nombres de los cambios. Calentando: de sólido a líquido es la fusión, el hielo que se derrite. De líquido a gas, la evaporación; cuando burbujea, se llama ebullición. Enfriando, al revés: de gas a líquido, la condensación, el vapor que moja el espejo del baño; y de líquido a sólido, la solidificación.' },
          { t: 'pregunta', x: 'Hay uno que pasa de sólido a gas sin pasar por líquido. ¿Sabe cómo se llama?', r: 'Sublimación. Destapa. Si no sabe, díselo: es el hielo seco, que echa humo y no deja charco, y las bolitas de naftalina del armario.' },
          { t: 'accion', x: 'Destapa el recuadro de abajo.' },
          { t: 'diapo', n: 21 },
          { t: 'tu', x: 'Esta es la curva de calentamiento del agua. Se pone hielo a 20 grados bajo cero en una estufa que da siempre el mismo calor, y se va anotando la temperatura.' },
          { t: 'pregunta', x: 'Fíjese en el tramo plano de 0 grados. ¿Qué cree que está pasando ahí?', r: 'Se está derritiendo el hielo. Destapa.' },
          { t: 'pregunta', x: '¿Y en el tramo plano de 100?', r: 'Hierve. Destapa: aparecen los nombres de los tramos.' },
          { t: 'tu', x: 'Mientras se derrite y mientras hierve, la temperatura no sube, aunque la estufa sigue dando calor. ¿Por qué? Porque ese calor se gasta en separar las partículas, no en calentarlas. Cuando ya se separaron todas, vuelve a subir.' },
          { t: 'pregunta', x: 'Ahora la tercera apuesta. El agua está hirviendo y subo el fuego al máximo. ¿La temperatura del agua sigue subiendo?', r: 'No: sigue en 100. Destapa. Pregúntale qué había apostado.' },
          { t: 'tu', x: 'Más fuego solo hace que hierva más rápido: más vapor, pero el agua se queda en 100. Tercera apuesta resuelta. Y una cosa más: la altura de los tramos planos es la huella de cada sustancia. El agua se funde a 0 y hierve a 100; otra sustancia, a otras temperaturas. Con eso, y una tabla, se sabe qué sustancia es.' },
          { t: 'accion', x: 'Destapa el recuadro de abajo.' },
          { t: 'diapo', n: 22 },
          { t: 'tu', x: 'Una pregunta: ¿el agua siempre hierve a 100? Al nivel del mar, sí. En Bogotá, a 2600 metros, hierve a unos 92 grados.' },
          { t: 'pregunta', x: '¿Por qué cree que en Bogotá hierve antes?', r: 'Porque hay menos aire encima: menos presión. Destapa. Si dice «por el frío», dile: «El frío no cambia a qué temperatura hierve. Lo que cambia es cuánto aire empuja desde arriba».' },
          { t: 'pregunta', x: 'Entonces, ¿un huevo se cocina más rápido o más lento en Bogotá?', r: 'Más lento, porque el agua no pasa de 92. Destapa.' },
          { t: 'tu', x: 'Con menos presión, a las partículas les cuesta menos escaparse: hierve a menos temperatura. Con más presión, a más.' },
          { t: 'accion', x: 'Destapa el recuadro de abajo.' },
          { t: 'diapo', n: 23 },
          { t: 'tu', x: 'Su turno: los tres retos de la curva de calentamiento. Y después, preguntas reales del ICFES con cronómetro.' },
          { t: 'accion', x: 'Sal de la pantalla completa y deja de compartir.' }
        ]
      },
      {
        tiempo: '49–54 min', titulo: 'Guiado: la curva de calentamiento, retos 1 a 3', comparte: 'Él', ruta: 'index.html#m9-calor', boton: 'Abrir la curva',
        pasos: [
          { t: 'el', x: 'Reto 1: un sólido desconocido; la curva se dibuja sola y con la tabla dice qué sustancia es.' },
          { t: 'ojo', x: 'Si elige el agua porque la conoce, dile: «Mire las alturas de los dos tramos planos. ¿Están en 0 y en 100?».' },
          { t: 'el', x: 'Reto 2: un gas que se enfría. Dónde se condensa, qué les pasa a las partículas y dónde se solidifica.' },
          { t: 'el', x: 'Reto 3: el agua en un nevado y en una olla a presión.' },
          { t: 'ojo', x: 'Si vas atrasado, el reto 3 queda de tarea: la diapositiva 22 ya dio la idea.' }
        ]
      },
      {
        tiempo: '54–74 min', titulo: 'Independiente: cinco preguntas reales del ICFES', comparte: 'Tú, con los cuadernillos',
        pasos: [
          { t: 'tu', x: 'Ahora como en el examen: solo, con calculadora y con cronómetro, unos 3 minutos por pregunta. Yo no le voy a ayudar. Si una se le enreda más de 3 minutos, la marca y sigue; al final las revisamos. Y en cada una me dice la letra y por qué la escogió.' },
          { t: 'accion', x: 'Comparte tu pantalla con los cuadernillos, una pregunta a la vez. Anota lo que responde y su porqué, sin decirle si está bien.' },
          { t: 'accion', x: 'Cuadernillo 2023, pregunta 18, página 9 (la tabla de pH y las cuatro gráficas). Entrena: leer una tabla y compararla con una gráfica, dato por dato. Trampas: gráficas con el eje cortado antes de 8, con los nombres cambiados por números o con una línea que sube parejo. Clave: D.' },
          { t: 'accion', x: 'Cuadernillo 2019, pregunta 1, página 5 (las moléculas de agua que se calientan). Entrena: en el gas, las mismas moléculas, enteras y repartidas por todo el recipiente. Trampas: el gas dibujado con partículas distintas o amontonado como un líquido. Clave: B.' },
          { t: 'accion', x: 'Cuadernillo 2019, pregunta 11, página 9 (el hielo seco). Entrena: la masa no cambia, la distancia entre partículas sí; por eso baja la densidad. Trampas: «la masa disminuye» y «la distancia disminuye». Clave: B.' },
          { t: 'accion', x: 'Cuadernillo 2019, pregunta 28, página 17 (la curva y la tabla de sustancias). Entrena: leer los dos tramos planos. Trampa: el 2-butanol también hierve a 100 °C; lo que lo descarta es el primer tramo. Clave: B.' },
          { t: 'accion', x: 'Cuadernillo 2019, pregunta 21, página 14 (la olla a 25 km de altura). Entrena: menos presión, hierve a menos temperatura; el enunciado regala la regla. Trampas: la razón correcta con la dirección al revés, y las exageradas. Clave: A.' },
          { t: 'ojo', x: 'Tú no intervienes. Si una pregunta se lleva más de 3 minutos, dile: «Márquela y siga».' },
          { t: 'accion', x: 'Si sobra tiempo: cuadernillo 2023, pregunta 14, página 7 (el volumen de un gas contra la temperatura; clave D), y cuadernillo 2019, pregunta 26, página 16 (un experimento mal planteado; clave A).' }
        ]
      },
      {
        tiempo: '74–77 min', titulo: 'Revisión: nombrar la trampa', comparte: 'Los dos',
        pasos: [
          { t: 'tu', x: 'Vamos a revisar. En las que falló, más que la respuesta correcta, me interesa en qué trampa cayó.' },
          { t: 'pregunta', x: 'En esta que falló: ¿qué trampa tenía?', r: 'Que la nombre: el eje cortado, la masa que «disminuye», mirar un solo tramo plano, la dirección al revés con la razón correcta. Si no la ve, dile cuál era y pídele que la diga con sus palabras. Importa más que la respuesta correcta.' },
          { t: 'pregunta', x: '¿Y cómo lo comprobó?', r: 'Que diga el chequeo: la gráfica contra la tabla, dato por dato; las mismas partículas con la misma masa; los dos tramos planos. Si lo hizo a su manera y le dio bien, dile: «Su manera vale, porque pasa el chequeo».' }
        ]
      },
      {
        tiempo: '77–80 min', titulo: 'Cierre: las tres apuestas', comparte: 'Los dos', ruta: 'index.html#m9-ideas-p1', boton: 'Abrir la parte 1',
        pasos: [
          { t: 'accion', x: 'Vuelve a la diapositiva 5.' },
          { t: 'pregunta', x: 'Mire lo que escribió al principio. ¿Cuál apuesta cambió, y por qué?', r: 'El limón con agua se acerca a 7 pero nunca pasa a básico; la gaseosa es 100 veces más ácida, porque cada punto es 10 veces; y el agua que hierve se queda en 100 aunque se suba el fuego. Este es su avance visible de hoy: díselo.' },
          { t: 'pregunta', x: 'Última pregunta de regreso, sin mirar: ¿qué son los reactivos y qué son los productos? ¿Y qué quiere decir que algo tenga pH 9?', r: 'Lo que reacciona y lo que se produce; básico, apenas. Si lo dice solo, quedó.' },
          { t: 'tu', x: '¡Muy bien! Con esto ya vio toda la química del examen: mezclas y concentración, el mol, las reacciones, el pH y los estados de la materia.' },
          { t: 'tu', x: 'De tarea, unos 40 minutos: los ejercicios del módulo 9. Y al final de «Ideas clave» hay un repaso de toda la química en una sola tarjeta: léalo antes del examen.' },
          { t: 'pregunta', x: '¿Qué fue lo más útil de hoy? ¿Qué le costó más?', r: 'Anótalo: sirve para el simulacro y para decidir qué repasar si hay otra clase.' }
        ]
      }
    ],
    ajustes: [
      ['Si vas atrasado', 'A los 54 minutos empiezan las preguntas del ICFES, pase lo que pase. Lo primero que se salta es la diapositiva 13 (la calculadora): queda el ejercicio 14 de tarea. Después, el reto 7 de la mesa de pH (la regla del 14 ya se vio en la diapositiva 16) y el reto 3 de la curva. Lo que no se salta: las diapositivas 4 (reactivos y productos), 11 (cada punto, 10 veces), 15 (diluir), 19 (las partículas) y 21 (la curva). Si las preguntas del ICFES se quedan cortas, la 21 de 2019 va primero de tarea: es la que más se parece a la diapositiva 22.'],
      ['Si dice «no sé» a algo que acaba de ver', 'No se lo repitas. Pregúntale por el pedazo que sí sabe: «¿Qué hay a la izquierda de la flecha?», «¿Está por debajo o por encima de 7?». Que la palabra la diga él. Si la dice, pídele que la repita con sus palabras.'],
      ['Si dice que más pH es más ácido', 'Dile: «El limón tiene pH 2 y el jabón, 10. ¿Cuál es el ácido?». Y después: «pH 2 es 0,01 de H más, y pH 3 es 0,001. ¿Cuál tiene más?».'],
      ['Si resta los pH para decir cuántas veces', 'Dile: «Esos son los puntos. Cada punto multiplica por 10: dos puntos, 10 por 10». Si sigue, que lo haga con los números: 0,01 contra 0,0001, ¿cuántas veces cabe?'],
      ['Si cree que con mucha agua un ácido se vuelve básico', 'Dile: «¿Qué pH tiene el agua pura? Si le echo agua y más agua, ¿a qué se va pareciendo?».'],
      ['Si confunde el pOH con el pH', 'Dile: «Con O H menos sale el pOH. El pH es lo que le falta para llegar a 14». Y el chequeo: «Es una base: ¿el pH le dio mayor que 7?».'],
      ['Si cree que el gas pesa menos o que las partículas crecen', 'Dile: «¿Se perdió alguna partícula? ¿Cambiaron?». Son las mismas, con la misma masa, más separadas: por eso es menos denso.'],
      ['Si pregunta por los ácidos débiles', 'Dile: «Un ácido fuerte suelta todo su H más; uno débil, solo una parte. No entra en el examen».'],
      ['Si te sobra tiempo', 'Las preguntas 14 de 2023 (página 7) y 26 de 2019 (página 16). O los ejercicios 10 (la cal en el suelo), 12 (el vapor de la olla) y 13 (hervir a 10 000 m), con calculadora y sin herramientas.']
    ]
  };
})();
