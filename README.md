# Física en ruta

**[Laboratorio de física](https://erickhdez616.github.io/fisica-en-ruta/)** · [Guía docente](GUIA.md) · **[Prediction lab in English](https://erickhdez616.github.io/fisica-en-ruta/lab/)** · [Python teaching notes](LAB.md)

Diseñé tres actividades a partir del recorrido de un carrito. En física, el carrito recorre 120 metros y termina donde empezó. En predicción, una recta ajustada a nueve mediciones falla al anticipar el regreso. En programación, una comparación olvida el punto exacto de llegada.

![Práctica de posición y velocidad con un regreso al origen, tres tramos y cuatro respuestas para comprobar](preview.jpg)

## Física para bachillerato

Abre **Ida y vuelta**. Arrastra el instante a 10 s y observa la pausa en la posición 60 m. Pasa a la gráfica de velocidad y compara las áreas de los dos sentidos. Luego quita los cuatro segundos de espera. La distancia queda en 120 m y la rapidez media cambia de 6 a 7.5 m/s. El desplazamiento y la velocidad media siguen en cero.

El laboratorio permite cambiar seis parámetros, resolver cuatro preguntas con retroalimentación y comprobar la solución. La tabla CSV conserva las unidades del sistema internacional. Los cambios instantáneos de pendiente se marcan como casos sin derivada única. En los extremos se indica la pendiente lateral. La [guía para clase](GUIA.md) incluye una alternativa sin computadora.

## Programación para familias

**[¿Ya llegó el carrito?](https://erickhdez616.github.io/fisica-en-ruta/meta/)** es una clase de diez minutos en español con bitácora local y un reto de transferencia a una biblioteca. Incluí una [guía para la sesión](CLASE.md) y un ejemplo ficticio de retroalimentación.

En [Did the cart finish?](https://erickhdez616.github.io/fisica-en-ruta/finish/) escribí una historia de siete minutos en inglés para aprender qué cambia entre `>` y `>=`. El estudiante elige una respuesta, revisa los tres casos frontera y propone una prueba propia. Incluí [notas para familias y docentes](FAMILY.md) y el [ejercicio en Python](finish.py).

## Geometría en inglés

En **[Land the light](https://erickhdez616.github.io/fisica-en-ruta/turn/)** preparé una clase de cuatro minutos de p5.js sobre traslación, giro y escala. La punta arranca en (120, 60) y debe llegar al centro de un aro en (240, 200). Cambia una línea a la vez, comprueba tu predicción y luego intenta los dos retos con la base fija. Puedes llevarte el código al editor y consultar la [guía para dar la clase](LIGHT.md).

## Resultados que comprobé

| Prueba | Evidencia reproducible |
|---|---|
| Movimiento por tramos | 8,000 recorridos y 368,000 instantes comparados con una segunda interpolación. Incluí 4,480 cambios de sentido y 192 casos inmóviles. |
| Intercambio de datos | En «Cruza el origen», exporté 51 instantes a CSV. El script independiente en Python recuperó la distancia de 140 m. El desplazamiento fue −40 m. |
| Predicción | Contrasté dos implementaciones de regresión lineal con 45 combinaciones de velocidad, ruido y movimiento futuro. Coincidieron en 2,430 comparaciones numéricas con tolerancia de 10⁻⁹. |
| Comparaciones de Python | Probé tres condiciones en 63 combinaciones de posición y meta, para un total de 189 comparaciones. La regla `>` se equivoca 7 veces y la regla `==` se equivoca 28. La regla `>=` coincide con los 63 resultados esperados. |
| Coordenadas | Comprobé 11,934 configuraciones contra una tabla de direcciones y contra la matriz real del lienzo 2D en dos versiones de p5.js. Las 11,934 coincidieron en cada prueba. [Cómo repetir el contraste](CHECK-LIGHT.md). |
| Pruebas unitarias | 38 en JavaScript, incluidas cinco del ejercicio en español, y 8 en Python. |

Los resultados corresponden a datos sintéticos y verifican el software. La mejora del aprendizaje necesitaría una prueba con estudiantes y un instrumento de evaluación. No se han inventado cifras académicas ni testimonios.

## Reproducción local

Las pruebas principales usan Node.js 22 y Python 3.11 sin instalar dependencias. El contraste opcional del lienzo requiere p5.js. Para abrir los módulos en el navegador, inicia el servidor local y visita `http://127.0.0.1:8092/`.

```sh
node --test
python -m unittest -v
node verify.js
python actividad.py
python sensor.py
python sensor.py --all | node crosscheck.js
python finish.py --all | node trackcheck.js
python -m http.server 8092 --bind 127.0.0.1 --directory docs
```

Para revisar un CSV descargado en la práctica, usa `python actividad.py trayectoria.csv`. Solo lee tablas del propio ejercicio. Los cálculos son locales. El sitio no pide identidad, no guarda calificaciones ni transmite respuestas. Preparé el código y los materiales con asistencia de IA.

## English

[**Land the light**](https://erickhdez616.github.io/fisica-en-ruta/turn/) is a four-minute activity on translation, rotation and scale. Predict an endpoint, change three lines, then solve a new puzzle without moving the pin. The [teaching guide](LIGHT.md) includes a playable sketch, two challenges and an optional check against a real canvas.

[**Did the cart finish?**](https://erickhdez616.github.io/fisica-en-ruta/finish/) is a seven-minute Python story about testing the exact boundary. Try it with a child or use the [family guide](FAMILY.md) for an activity with a pencil and ruler.

I built an [interactive prediction lab](https://erickhdez616.github.io/fisica-en-ruta/lab/) for students learning Python and basic machine learning. Fit a line to nine synthetic sensor readings, freeze the predictions and then reveal one of three futures. Compare the mean absolute error with a simple baseline. A good fit on the known data cannot tell you when the cart will change direction. The [lesson plan](LAB.md) includes a short live demo, a hands-on Python exercise, common mistakes and a small assessment.
