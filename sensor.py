"""A tiny, auditable supervised learning experiment with a frozen time split."""

from math import isfinite
from statistics import fmean

ERRORS = (0.0, 0.2, -0.1, 0.4, -0.2, 0.0, 0.3, -0.2, 0.1)
WORLDS = ("forward", "stop", "return")


def fit(samples):
    """Least squares fit of position = slope * time + intercept."""
    if len(samples) < 2:
        raise ValueError("At least two observations required")
    if any(not isfinite(t) or not isfinite(x) for t, x in samples):
        raise ValueError("Incomplete data")
    mean_t = fmean(t for t, _ in samples)
    mean_x = fmean(x for _, x in samples)
    spread = sum((t - mean_t) ** 2 for t, _ in samples)
    if not spread:
        raise ValueError("Need distinct times")
    slope = sum((t - mean_t) * (x - mean_x) for t, x in samples) / spread
    return slope, mean_x - slope * mean_t


def trial(speed=2, noise=1, world="forward"):
    if type(speed) is not int or speed not in range(1, 6):
        raise ValueError("Choose an integer speed from 1 to 5")
    if type(noise) is not int or noise not in (0, 1, 2) or world not in WORLDS:
        raise ValueError("Unknown setting")
    train = [(t, speed*t + noise*error) for t, error in enumerate(ERRORS)]
    m, b = fit(train)
    times = list(range(9, 17))
    predictions = [m*t+b for t in times]
    baseline = [train[-1][1]] * len(times)
    # Only after predicting do we choose a possible future and score it.
    direction = {"forward": 1, "stop": 0, "return": -1}[world]
    actual = [speed*(8+direction*(t-8)) for t in times]

    def mae(values):
        return fmean(abs(pred-y) for pred,y in zip(values,actual))

    return dict(speed=speed, noise=noise, world=world, train=train, m=m, b=b,
                times=times, predictions=predictions, baseline=baseline, actual=actual,
                error=mae(predictions), reference=mae(baseline))


if __name__ == "__main__":
    import json
    import sys

    if "--all" in sys.argv:
        print(json.dumps([trial(s, n, w) for s in range(1,6) for n in range(3) for w in WORLDS]))
    else:
        for w in WORLDS:
            r = trial(world=w)
            print(f"{w:>8} | fit MAE {r['error']:.3f} m | last observation MAE {r['reference']:.3f} m")
