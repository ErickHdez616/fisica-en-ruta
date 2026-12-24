"""Ejercicio independiente de bachillerato. Solo usa la biblioteca estándar."""

from fractions import Fraction
from math import isclose


def recorrido(puntos):
    """Regresa distancia, desplazamiento, rapidez media y velocidad media en SI."""
    if len(puntos) < 2:
        raise ValueError("Se necesitan al menos dos posiciones.")
    if any(type(campo) is not int for p in puntos for campo in p):
        raise ValueError("Este ejercicio usa segundos y metros enteros.")
    distancia = 0
    for (t0, x0), (t1, x1) in zip(puntos, puntos[1:]):
        if t1 <= t0:
            raise ValueError("El tiempo debe aumentar en cada fila.")
        distancia += abs(x1 - x0)
    desplazamiento = puntos[-1][1] - puntos[0][1]
    tiempo = puntos[-1][0] - puntos[0][0]
    return distancia, desplazamiento, Fraction(distancia, tiempo), Fraction(desplazamiento, tiempo)


def revisar_muestra(filas):
    """Comprueba una tabla que ya contiene todos los cambios de tramo."""
    if len(filas) < 2:
        raise ValueError("La tabla necesita dos o más puntos.")
    tiempos = [float(f["t_s"]) for f in filas]
    valores = [float(f["x_m"]) for f in filas]
    if not all(b > a for a, b in zip(tiempos, tiempos[1:])):
        raise ValueError("El tiempo no aumenta.")
    acumulada = 0
    for i, dato in enumerate(filas):
        if i:
            acumulada += abs(valores[i] - valores[i - 1])
        if not isclose(acumulada, float(dato["distancia_m"]), abs_tol=1e-5):
            raise ValueError(f"Revisar distancia de la fila {i + 1}")
    return acumulada


if __name__ == "__main__":
    import csv
    import sys
    if len(sys.argv) == 2:
        with open(sys.argv[1], encoding="utf-8-sig", newline="") as archivo:
            tabla = list(csv.DictReader(archivo))
        print(f"Distancia comprobada: {revisar_muestra(tabla):.2f} m")
    elif len(sys.argv) == 1:
        puntos = [(0, 0), (8, 60), (12, 60), (20, 0)]
        d, dx, rapidez, velocidad = recorrido(puntos)
        print(f"Distancia: {d} m | Desplazamiento: {dx} m")
        print(f"Rapidez media: {float(rapidez):.2f} m/s | Velocidad media: {float(velocidad):.2f} m/s")
    else:
        raise SystemExit("Uso: python actividad.py [trayectoria.csv]")
