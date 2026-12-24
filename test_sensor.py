from unittest import TestCase
from sensor import fit, trial


class SensorLab(TestCase):
    def test_fit(self):
        self.assertEqual(fit([(1,3),(2,5),(3,7)]), (2,1))

    def test_input_errors(self):
        for points in [[],[(1,0)],[(2,1),(2,3)],[(0,1),(1,float('nan'))]]:
            with self.assertRaises(ValueError):
                fit(points)
        for args in [(True,1),(1,True),(9,0),(2,1,"another")]:
            with self.assertRaises(ValueError):
                trial(*args)

    def test_holdout(self):
        for speed in range(1,6):
            for noise in range(3):
                a,b=trial(speed,noise),trial(speed,noise,"return")
                self.assertEqual(a["predictions"],b["predictions"])
                self.assertNotEqual(a["actual"],b["actual"])
                self.assertGreater(b["error"],b["reference"])
                self.assertLess(a["error"],a["reference"])
