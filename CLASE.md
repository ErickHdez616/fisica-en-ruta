# ¿Ya llegó el carrito?

**[Dar la clase en español](https://erickhdez616.github.io/fisica-en-ruta/meta/)** · [Versión corta en inglés](FAMILY.md) · [Programa para la terminal](finish.py)

Preparé una práctica para distinguir un error de programación de una predicción equivocada. Un niño puede entender muy bien el código y observar que el programa contradice la regla del juego. Ese es precisamente el descubrimiento que busco.

| Minuto | Qué pedir | Evidencia de comprensión |
|---|---|---|
| 0 a 2 | Lee el cuento. Marca el seis en una regla. | Identifica el punto que debe tocar la meta. |
| 2 a 4 | Anticipa qué responderá el programa cuando el punto esté en seis. | Separa lo que el juego pide de lo que significa el signo. |
| 4 a 6 | Prueba los tres signos con 5, 6 y 7. | Explica por qué la igualdad sola falla en siete. |
| 6 a 8 | Mueve la meta. Inventa una prueba que distinga los dos signos de mayor. | Escoge el número exacto de la nueva meta. |
| 8 a 10 | Pasa a los libros de la biblioteca. | Invierte el sentido de la comparación y reconoce el caso de cuatro. |

## Cómo dar retroalimentación

Si alguien acierta por casualidad, pregunta qué pasaría moviendo el punto un lugar a cada lado. Si lee la historia en vez del código, pon las dos respuestas en columnas. Solo después de escuchar su explicación, invita a cambiar un carácter.

La bitácora cuenta combinaciones probadas una sola vez y metas en las que los tres controles coincidieron. **Evito convertir ese conteo en una nota.** Para comunicar avance usaría observaciones, por ejemplo la siguiente nota ficticia.

> En la pista identificó el empate. Al pasar a la biblioteca dejó fuera el cuarto libro. La próxima vez empezaría dibujando la cantidad máxima y pediría otra regla con la palabra «hasta».

No se piden nombres ni se envían resultados. Una recarga vacía el registro. El ejercicio admite una familia, una clase individual o parejas que se turnan para proponer y comprobar. Quien imparte la clase puede adaptar la actividad al material de su curso y usar solo el ejemplo que corresponda al objetivo.

## Repetir las verificaciones

```sh
node --test test/finish.test.js test/meta.test.js
python finish.py --all | node trackcheck.js
```

Reutilicé el motor de las 189 comparaciones del ejercicio en inglés. La bitácora incluye siete metas y tres signos por cada una. Probé también que cien repeticiones idénticas dejan una sola combinación registrada.
