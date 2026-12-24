from fractions import Fraction
from unittest import TestCase

from actividad import recorrido, revisar_muestra


class Movimiento(TestCase):
    def test_vuelta(self):
        self.assertEqual(recorrido([(0, 0),(8, 60),(12, 60),(20, 0)]), (120, 0, 6, 0))

    def test_hacia_atras(self):
        self.assertEqual(recorrido([(2, 7),(5, 3)]), (4, -4, Fraction(4, 3), Fraction(-4, 3)))

    def test_sin_duracion(self):
        for p in [[], [(0, 0)], [(1, 0), (1, 9)], [(1, 0), (0, 9)], [(1, 0), (3.5, 9)]]:
            with self.assertRaises(ValueError):
                recorrido(p)

    def test_coincidencia(self):
        table=[dict(t_s=i,x_m=x,distancia_m=d) for i,(x,d) in enumerate([(0,0),(7,7),(-1,15)])]
        self.assertEqual(revisar_muestra(table),15)
        table[1]["distancia_m"]=42
        with self.assertRaises(ValueError):
            revisar_muestra(table)

    def test_muestra_truncada(self):
        with self.assertRaises(ValueError):
            revisar_muestra([])
