# Misión admisión

Plataforma de estudio para preparar el examen de admisión a Ingeniería Aeronáutica. Es una página web estática (HTML, CSS y JavaScript, sin compilación).

## Contenido

- **Módulo 1 · conversión de unidades y despejes** (disponible): ideas clave en diapositivas, balanza de despejes, mesa de conversión con factor unitario, práctica de 18 ejercicios y centro de comando IA con plantillas para pedir pistas.
- **Módulo 2 · álgebra básica** (disponible): fracciones (sumar, restar, multiplicar y dividir), signos y orden de las operaciones, y potencias con letras. Trae una mesa para cada tema y una práctica de 15 ejercicios.
- **Módulo 3 · factorización** (disponible): juntar términos, la distributiva y el factor común en una mesa de áreas (armar y desarmar un rectángulo), y el paso del dibujo al papel con las flechas de todos contra todos. Sigue la diferencia de cuadrados, con una figura que se corta y se reacomoda, y la llave maestra (la fórmula cuadrática) para cualquier trinomio, con una calculadora de GeoGebra para ver las raíces en la gráfica. Trae una práctica integrada de 15 ejercicios que, antes de cada factorización, pregunta qué llave logra abrir el candado.
- **Rondas de práctica** (módulos 1 a 3): después de la práctica fija, rondas cortas con números nuevos cada vez, de lo fácil a lo difícil, con los errores típicos explicados. Se trabaja a mano, con lápiz y papel (la calculadora vale para las cuentas). Una ronda es buena si tiene a lo sumo un error, y con dos rondas buenas la habilidad (por ejemplo, km/h y m/s, o el factor común) queda dominada. El radar de signos cuenta igual.
- **Módulo 4 · física mecánica I: cinemática** (disponible): el movimiento con velocidad constante y con aceleración en un radar de pista, con huellas de cada segundo, instrumentos en tiempo real y una bitácora; en cada reto se predice antes de despegar. Sigue con las tres fórmulas del movimiento dibujadas como balanzas para despejar, y un entrenamiento de 12 ejercicios que termina con tres misiones de vuelo: despegue, frenado y una pista corta.
- **Módulo 5 · física mecánica II: dinámica** (disponible): masa y peso, los diagramas de fuerzas con la llave «¿Quién lo toca?» y las tres leyes de Newton. Una mesa de fuerzas para poner las flechas y leerlas, con fuerzas falsas para descartar; una rampa con deslizador para ver cómo se reparte el peso, con seno y coseno, y una práctica de 17 ejercicios con tres tácticas para descartar opciones.
- **Módulo 6 · física mecánica III: caída libre y tiro** (disponible): lo que pasa cuando solo actúa el peso. Una torre de lanzamiento para lanzar hacia arriba, soltar desde lo alto y lanzar de lado, con una huella en cada segundo, la flecha del peso, la de la velocidad y la gráfica de velocidad; el tiro parabólico con cada eje por su lado, y una práctica de 15 ejercicios.
- **Módulo 7 · estequiometría I: soluciones y el mol** (disponible): sustancias puras y mezclas, la concentración de una solución (% m/m y % v/v), qué pasa al servirla o al diluirla, la solubilidad con tablas y gráficas, y el mol como una forma de contar pesando. Trae una mesa de mezclas, con un vaso que se tiñe según la concentración y una balanza para contar moles, y una práctica de 15 ejercicios.
- **Módulo 8 · estequiometría II: la reacción química** (disponible): cómo se lee una ecuación química (reactivos, productos, y el número de adelante frente al de abajo), por qué la masa se conserva, cómo se balancea por tanteo, la receta de la reacción en moles y qué reactivo se acaba primero, también con gramos. Trae una mesa de reacciones, con las moléculas dibujadas átomo por átomo, el conteo de cada lado y las recetas antes y después de reaccionar, y una práctica de 15 ejercicios.
- **Módulo 9 · química III: el pH y los estados de la materia** (disponible): la escala del pH (ácido, neutro y básico, cosas de la casa e indicadores), el pH y las potencias de 10 (cada punto es 10 veces, y la tecla log), qué pasa al diluir y al neutralizar, las bases y la regla del 14, y los estados de la materia: las partículas, los cambios de estado, la curva de calentamiento y por qué en la altura el agua hierve antes. Trae una mesa de pH, con vasos que se tiñen según el pH y una escala de 0 a 14, una curva de calentamiento que se dibuja sola con las partículas al lado, una práctica de 15 ejercicios y un repaso de toda la química en una tarjeta.
- **Inglés** (práctica por cuenta propia): cuatro quizzes de 10 preguntas (tiempos verbales, vocabulario y preposiciones, lectura y uno mixto), con una ficha de repaso. Cada respuesta equivocada explica por qué no.

## Cómo abrirla

- **En línea:** con el enlace de GitHub Pages.
- **Sin internet:** doble clic en `index.html`. Solo las tipografías, los simuladores de PhET (módulos 1 y 5) y la calculadora de GeoGebra del módulo 3 necesitan conexión.

El avance se guarda en el navegador de cada dispositivo. El porcentaje de cada módulo cuenta las herramientas y la práctica: para completarlo no hace falta pasar por las diapositivas.

## Estructura

```
index.html            página principal
css/                  estilos (base, layout, componentes, módulos 1 a 9, clase, rondas e inglés)
js/nucleo.js          utilidades compartidas
js/catalogo.js        los 9 módulos y el inglés
js/rondas.js          motor de las rondas de práctica
js/m1/                módulo 1: contenido, motores, herramientas y rondas
js/m2/                módulo 2: contenido, diapositivas, las cuatro mesas, radar y rondas
js/m3/                módulo 3: contenido, diapositivas, mesa de áreas, flechas, diferencia de cuadrados, llave maestra y rondas
js/m4/                módulo 4: contenido, diapositivas, radar de pista y fórmulas en la balanza
js/m5/                módulo 5: contenido y dibujos, diapositivas, mesa de fuerzas y la rampa
js/m6/                módulo 6: contenido y dibujos, diapositivas y la torre de lanzamiento
js/m7/                módulo 7: contenido y dibujos, diapositivas y la mesa de mezclas
js/m8/                módulo 8: contenido y dibujos, diapositivas y la mesa de reacciones
js/m9/                módulo 9: contenido y dibujos, diapositivas, y las mesas de pH y de la curva de calentamiento
js/ingles/            inglés: los cuatro quizzes para practicar por cuenta propia
js/asistente.js       centro de comando IA
js/plataforma.js      rutas, navegación y tema
```

Los textos, retos y ejercicios de cada módulo se editan en `js/mN/contenido.js` (N del 1 al 8); las diapositivas de ideas clave, en `clase.js`, y las habilidades de las rondas de los módulos 1 a 3, en `rondas.js`, dentro de la misma carpeta.
