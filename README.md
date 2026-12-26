# Física en ruta · Motion and light

[**Mover la lámpara**](https://erickhdez616.github.io/fisica-en-ruta/turn/?lang=es) · [**Land the light**](https://erickhdez616.github.io/fisica-en-ruta/turn/) · [Guía docente](LIGHT.md) · [Código inicial](docs/turn/sketch.js)

Dibujé una lámpara con una sola línea de 40 unidades. La primera vez, su foco queda en (120, 60). Al mover el pivote, girar 90° y duplicar la escala, esa misma línea alcanza el centro del aro en **(240, 200)**.

El haz del proyector sigue al foco naranja. Puedes arrastrarlo o moverlo con las flechas. En los otros dos aros el pivote está fijo. Izquierda y derecha giran el brazo, arriba y abajo cambian su alcance. Al pulsar el foco avanzas por los mismos pasos que explico en la tabla.

![El proyector apunta al foco naranja en una cuadrícula. El aro turquesa marca el destino.](preview.jpg)

En la [recta de movimiento](https://erickhdez616.github.io/fisica-en-ruta/), cada rueda gira con el desplazamiento del carrito. El botón de reproducción empieza en cero o en el instante elegido. La posición, la velocidad y la gráfica se calculan con la misma función. En la [meta](https://erickhdez616.github.io/fisica-en-ruta/meta/) puedes arrastrar el coche y comparar los casos antes, justo en la línea y después de cruzarla. En el [visor de predicciones](https://erickhdez616.github.io/fisica-en-ruta/lab/?lang=es) contrasté dos estimaciones con las ocho posiciones siguientes.

## Cómo llegué al centro

| Cambio | Pivote | Foco |
| --- | --- | --- |
| Posición inicial | (80, 60) | (120, 60) |
| `translate(240, 120)` | (240, 120) | (280, 120) |
| `rotate(90)` | (240, 120) | (240, 160) |
| `scale(2)` | (240, 120) | (240, 200) |

En pantalla, el eje vertical crece hacia abajo. Dibujé el arco de giro y dejé una huella tenue de la posición anterior para seguir el cambio de coordenadas. Los otros dos aros dejan fijo el pivote. El código en p5.js se actualiza con cada movimiento y conserva la posición del objetivo.

Recorrí las **11,934 configuraciones** de los cuatro controles usando ocho vectores de dirección. En el primer aro, 28 centran el foco y 973 lo dejan fuera del plano. Contrasté también los cálculos con la matriz 2D de dos versiones de p5.js. La [nota de medición](CHECK-LIGHT.md) separa la geometría de los colores y del dibujo auxiliar.

## Otros recorridos

- [**Movimiento en una recta**](https://erickhdez616.github.io/fisica-en-ruta/). El carrito recorre 120 metros y termina donde empezó. Al quitar la pausa de cuatro segundos, la rapidez media pasa de 6 a 7.5 m/s. La velocidad media sigue en cero. Incluí cinco recorridos, seis parámetros, una [guía de clase](GUIA.md), una hoja imprimible y una tabla CSV.
- [**Predicción**](https://erickhdez616.github.io/fisica-en-ruta/lab/?lang=es). Ajusté una recta a nueve lecturas. A partir del segundo ocho, el carrito puede seguir, detenerse o volver. Comparo el error absoluto medio de la recta con el de repetir la última lectura.
- [**¿Ya llegó el carrito?**](https://erickhdez616.github.io/fisica-en-ruta/meta/). En diez minutos, el punto alcanza la meta y una comparación en Python dice que debe seguir. La [guía en español](CLASE.md) plantea otra condición de límite con libros. Para familias preparé una [versión en inglés](https://erickhdez616.github.io/fisica-en-ruta/finish/) de siete minutos y [notas de clase](FAMILY.md).

## Qué medí

| Cálculo | Resultado |
| --- | --- |
| Movimiento por tramos | 8,000 recorridos y 368,000 instantes frente a una segunda interpolación. Incluí 4,480 cambios de sentido y 192 casos inmóviles. |
| Intercambio de datos | En «Cruza el origen» exporté 51 instantes a CSV. El cálculo en Python recuperó una distancia de 140 m y un desplazamiento de −40 m. |
| Predicción | Dos implementaciones de regresión lineal coincidieron en 2,430 valores con tolerancia de 10⁻⁹. Incluí 45 combinaciones de velocidad, ruido y movimiento futuro. |
| Código de llegada | En 63 pares de posición y meta, `>` difiere del criterio en siete ocasiones y `==` en 28. La regla `>=` coincide en los 63 pares. Son 189 comparaciones. |

Preparé el código y el material con apoyo de IA. Generé las trayectorias y las lecturas, sin información de estudiantes. Los recuentos miden el comportamiento de los programas. Para evaluar el aprendizaje pediría explicar un recorrido nuevo sin ver la solución.

## Reproducir los cálculos

Node.js 22 y Python 3.11 con sus bibliotecas incluidas. Los 38 controles en JavaScript y ocho en Python se ejecutan desde la raíz.

```sh
node --test
python -m unittest -v
node verify.js
python actividad.py
python sensor.py
python sensor.py --all | node crosscheck.js
python finish.py --all | node trackcheck.js
```

Para revisar el archivo descargado desde la gráfica, usa `python actividad.py trayectoria.csv`. Ese lector admite el formato de esta actividad.

## Motion and light

I drew a lamp with one 40-unit line. Move its pin, rotate the local axes and double the scale to land on the first ring. The [teaching guide](LIGHT.md) follows each step. I checked all 11,934 combinations against a separate direction table.

In [one-dimensional motion](https://erickhdez616.github.io/fisica-en-ruta/?lang=en), the cart returns to its starting point despite travelling 120 metres. In [position forecasting](https://erickhdez616.github.io/fisica-en-ruta/lab/), the same nine readings precede three possible futures. The [lesson plan](LAB.md) compares two predictions with Python. In [Did the cart finish?](https://erickhdez616.github.io/fisica-en-ruta/finish/), a single character decides whether landing exactly on the flag counts.
