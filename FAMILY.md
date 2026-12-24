# Did the cart finish?

[Open the seven-minute activity](https://erickhdez616.github.io/fisica-en-ruta/finish/) · [Run it in Python](finish.py) · [Find the comparison tests](test/finish.test.js)

I wrote a beginner coding story around one character that changes the meaning of a program. A toy cart stops on the line. The child in the story says it finished, but the code says it hasn't. The learner gets to decide which answer to trust, then test both.

## A seven-minute plan for ages 10–13

| Time | Prompt | Watch for |
| --- | --- | --- |
| 0–1 min | Read the rule aloud. What exactly has to reach the flag? | The red dot is the reference point. The wheels can be misleading. |
| 1–2 min | With both numbers at six, predict what the code will print. | Some learners answer the story instead of the program. Ask them to explain both. |
| 2–4 min | Try the three checks. Which single input exposes the problem? | At five and seven the original code agrees with the rule. At six it fails. |
| 4–5 min | Replace the sign with equality alone. What breaks? | It counts a tie but misses a cart that went farther. |
| 5–6 min | Combine the two signs, change the flag and invent another test. | The child can explain why the new middle case matters. |
| 6–7 min | A library lets you borrow at most four books. Write a check for three, four and five. | The sign changes direction. The boundary still counts. |

## A paragraph for parents

When a child says the computer is wrong, try asking what the computer was told to do. Write **reach** on one slip of paper and **pass** on another. A finger can reach the pencil on your ruler without passing it. Now the child has a reason to add an equals sign. Even better, they have a way to test the change without taking an adult's word for it.

## How I would edit and evaluate this page

- The headline asks a question that the picture can answer. The browser title names Python and the description names both signs, matching a beginner's search for the difference between them.
- Labels use the words **past**, **at or past** and **exactly at** alongside the symbols. The exercise reports the story and the program separately. I avoided scoring the first prediction.
- Before publishing a full series, I would watch whether learners can choose a new flag and invent the boundary input without hints. A separate question about the library checks whether they can transfer the idea. The page sends no learner responses to a service.
- The page runs three fixed comparisons in JavaScript. I compared them against Python across seven flag positions, nine cart positions and three signs. The 189 comparisons agreed across languages. Of these, 35 intentionally disagree with the story because the lesson contains two buggy alternatives.

## Reproduce

```sh
python finish.py
python finish.py --all | node trackcheck.js
node --test test/finish.test.js
```

I used AI assistance in development and editing. The fictional story, code and results are for teaching. No learner records or claims of classroom impact are included.
