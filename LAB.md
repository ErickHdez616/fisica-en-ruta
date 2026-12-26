# Position forecasts · One dataset, three futures

[Open the activity](https://erickhdez616.github.io/fisica-en-ruta/lab/) · [Python model](sensor.py) · [Numerical checks](test_sensor.py)

I designed this short lesson for students aged 13 and up who can read a list and a loop. It works with a class, a pair, or an individual learner. The outcome is a two-sentence explanation of why an accurate training fit can still produce a poor prediction.

## Ten minutes with a moving cart

1. **Minutes 0–2.** Imagine a remote-controlled cart moving two meters each second. Show the first nine points. Ask the learner to guess its position eight seconds later and write down the assumption behind the guess.
2. **Minutes 2–5.** Set sensor noise to none. Choose “Keeps going”. Reveal the next eight seconds. The line predicts every position exactly. A second predictor repeats the final observation. Compare the average absolute errors.
3. **Minutes 5–8.** Change only the future to “Turns back”. The data seen by the model are identical. Invite the learner to point out what new information would be needed to predict a turn.
4. **Minutes 8–10.** Ask for a real situation where the rules changed after data collection. Let the learner explain what they would measure next.

For two students, one chooses the possible future while the other explains the assumptions of each predictor. Switch roles, then change the noise level. No real student or device data are needed.

## Python activity

Run `python sensor.py`. Then run these lines in a file next to `sensor.py`.

```python
from sensor import trial

for future in ["forward", "stop", "return"]:
    result = trial(speed=2, noise=0, world=future)
    print(future, result["predictions"][-1], result["actual"][-1])
    print(result["error"], result["reference"])
```

Use these noiseless values to check your work.

| Future | Final prediction | Final true position | Line MAE | Last-reading MAE |
|---|---:|---:|---:|---:|
| Continues | 32 m | 32 m | 0 m | 9 m |
| Stops | 32 m | 16 m | 9 m | 0 m |
| Turns | 32 m | 0 m | 18 m | 9 m |

The final error for the turn is 32 meters. The mean absolute error across all eight future observations is 18 meters. Keep the two quantities separate.

## What the model sees

Input is elapsed time. Target is measured position. Training includes t = 0 through 8. The eight holdout times start at t = 9. Least squares fits a straight line to the nine training points. The constant baseline always predicts the last measured position. Neither method receives a direction command or any future label. The future is an ideal trajectory, not a noisy sensor reading.

I use a fixed sequence of measurement errors so students can compare predictions on another machine. I deliberately change the motion after training. It does not establish which method is best on real sensor data. Real applications need trajectories kept separate from fitting.

## Review a generated explanation

Ask an approved assistant to explain the turn using only the table above, or discuss this prepared claim on paper.

> We should train on all 17 observations first and report the error on the last eight. Then the score will improve.

Have the learner mark which data would leak into training. A stronger response names a signal available at prediction time, such as an instruction sent to the motor before the turn. A future position cannot be used as an input for a prediction made at 8 s.

## Exit ticket

Award one point for each observable step. The learner must identify the time split, compute one absolute error, name the stronger baseline for one scenario and explain which new signal could help. A student who misses the time split should draw the vertical line at 8 s and label what was known at that instant.
