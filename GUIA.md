# ¿Se movió si volvió al inicio?

**Nivel** · Bachillerato. **Duración** · 25 minutos. **Materiales** · Una hoja, lápiz y la [práctica en línea](https://erickhdez616.github.io/fisica-en-ruta/#profesor) si hay conexión.

## Objetivo de aprendizaje

Al terminar, el estudiante podrá interpretar un tramo horizontal, explicar el signo de la velocidad, calcular distancia y desplazamiento, y distinguir rapidez media de velocidad media. Se trabaja con un modelo unidimensional ideal de velocidad constante por tramos. Un carrito real emplea tiempo en cambiar de velocidad.

## Secuencia de la clase

| Minutos | Actividad | Pregunta para comprobar |
|---|---|---|
| 0–4 | Dibuja los cuatro puntos de la tabla y únelos con rectas. | ¿Cómo puede ser cero la velocidad media si hubo movimiento? |
| 4–10 | Compara las pendientes antes de 8 s, entre 8 y 12 s y después de 12 s. | ¿En qué posición se queda durante la pausa? |
| 10–17 | Sustituye la pausa de 4 s por una de 0 s y vuelve a calcular los promedios. | ¿Qué cantidad depende del reloj incluso cuando no cambia el camino? |
| 17–22 | Cambia a «Cruza el origen». Evalúa una respuesta de IA que confunde el signo de la velocidad con la distancia. | ¿Qué número refutaría esa respuesta? |
| 22–25 | Compara «Sin movimiento» con «Ida y vuelta». | ¿Qué se puede saber con solo mirar el principio y el final? |

## Alternativa en papel

| Tiempo (s) | 0 | 8 | 12 | 20 |
|---|---:|---:|---:|---:|
| Posición (m) | 0 | 60 | 60 | 0 |

Pide dibujar la posición respecto al tiempo. Divide el cambio de posición de cada tramo entre su duración para obtener la pendiente. Elige como sentido positivo la derecha. En la gráfica de velocidad, representa con una recta horizontal la velocidad de cada intervalo abierto. En los cambios bruscos de pendiente hay velocidades laterales distintas. Evita unir los saltos con una línea que parezca una velocidad intermedia.

**Clave docente**. Los tramos tienen velocidades de 7.5, 0 y −7.5 m/s. Las áreas con signo son 60, 0 y −60 m. Suman 0 m. Al sumar sus magnitudes se obtienen 120 m. La rapidez media es 120 / 20 = 6 m/s y la velocidad media es 0 / 20 = 0 m/s.

En «Cruza el origen» el carrito empieza en 10 m, alcanza 60 m y termina en −30 m. Recorre 50 + 90 = 140 m en 25 s. Su desplazamiento es −40 m, su rapidez media es 5.6 m/s y su velocidad media es −1.6 m/s. La distancia no puede ser negativa.

## Extensión para programación

Abre [actividad.py](actividad.py). Cambia la lista de puntos y predice los cuatro valores antes de ejecutarla. El programa trata el tiempo de inicio como una referencia. Sumar cinco segundos a todas las marcas conserva las duraciones. Cambiar solo la duración de la pausa requiere mover tanto el final de la pausa como la hora de llegada.

Prueba `[(0, 0), (8, 60), (16, 0)]` para eliminar la pausa por completo. Si repites una marca de tiempo, el programa explica por qué hace falta una corrección.

## Evidencia de comprensión

Un punto por cada logro observable. Pide una corrección si falta el signo o las unidades.

- Lee la posición durante la pausa sin confundirla con la velocidad.
- Calcula la distancia y el desplazamiento con sus signos correctos.
- Calcula ambos promedios e incluye todos los intervalos.
- Justifica mediante un contraejemplo por qué velocidad media cero no implica reposo.

Un estudiante que obtenga 3 de 4 y justifique el contraejemplo puede pasar a la actividad de predicción. Para quien necesite apoyo, empieza con dos tramos sobre una recta numerada.
