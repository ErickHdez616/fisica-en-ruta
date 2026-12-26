# Land the light

**[Open the interactive grid](https://erickhdez616.github.io/fisica-en-ruta/turn/)** · [Starter sketch](docs/turn/sketch.js) · [p5.js editor](https://editor.p5js.org/)

I designed this short activity for someone who can read a pair of coordinates and has drawn a line in p5.js. By the end, a student should be able to move a lamp without editing the two endpoints of `line(0, 0, 40, 0)`, and predict where its tip will land.

## Set up a small mystery

Place a finger at the white pin. Ask why the orange dot is at (120, 60) when the code says (40, 0). Let the student draw a tiny set of axes on clear paper. The white pin is where this small grid starts. Its position on the screen is (80, 60). Right now, 40 steps to its right means 80 + 40.

Use **Copy code** before moving any slider. Paste into the editor as `sketch.js` and run. The helper grid and dotted guides only appear on the interactive diagram. If no editor is available, use the three buttons on the grid or mark off squares on paper. One small square stands for 20 pixels.

## Move the beam

I attached the cone of light to the same endpoint as the orange tip. Drag that point to move the pin in steps of 20 pixels. On the other two rings the pin is fixed. Dragging then changes the angle in 45° steps and the scale in half units. The light goes out when the tip leaves the grid. The edge marker brings it back.

Use the arrow keys on the tip to move it. With a fixed pin, left and right change the angle while up and down change the reach. Tap or press Enter to move to the next guided position. There is more than one valid way to land on the first ring. Try to keep the pin at (240, 120) for the following sequence.

## Three changes in four minutes

| Change | Ask before running | Look for |
|---|---|---|
| `translate(240, 120)` | How far to the right of the pin will the light be? | The small grid starts at (240, 120). The tip is at (280, 120). It still sits 40 pixels to the right. |
| `rotate(90)` | Trace a clock hand from three o’clock to six. Will we end above or below the pin? | The small grid turns clockwise in 2D screen coordinates. Positive screen y runs down. The arm points down, so the tip is at (240, 160). |
| `scale(2)` | The ring is 80 pixels below the pin. How much longer should one step be? | The same 40 local steps now cover 80 pixels. Both dots also get bigger. The pin stays at (240, 120) and the tip reaches (240, 200). |

Point to `angleMode(DEGREES)`. If a turn looks wrong, first check that line and the sign of the angle. The order matters. A translation after a rotation would move along the turned axes. A faint outline marks the previous position. The copper arc measures the angle from the horizontal.

I draw the ring before changing the axes. I save the current drawing state with `push()` and restore it with `pop()`. As a check, draw a small square at the screen origin after `pop()` and ask where it would appear if you moved that instruction just above `pop()`.

## Let the student steer

1. Choose **Go left**. The pin is locked at (240, 120). Ask the student to reach (120, 120) without changing the line. A half turn in either direction and a scale of three work.
2. Choose **Go up**. Ask for just one change to the first successful drawing. Replace `90` with `-90`, keeping `scale(2)`. The tip reaches (240, 40).
3. Ask the student to explain which point stayed still, why the ring stayed the same size and whether moving a pin is the only way to change a tip’s position.

An answer with only the final numbers is a cue to ask for a prediction on the next target. If the student can point to the new origin, show the turn with a hand and explain the factor of two, choose another drawing. No identity or score is collected.

## Check the geometry

I checked all 11,934 combinations of the four controls against eight fixed directions. The three targets share this geometry. The two extra challenges lock the pin in the actual interface. Run `node --test test/light.test.js` from the repository root.

I also checked every position against the actual canvas matrices in p5.js 1.11.13 and 2.4.0. Both runs matched the pin and the tip to within 0.0001 pixels after accounting for pixel density. The original matrix was restored in all cases. This is a numerical check of the transforms. I sampled the colors of the pin, tip and ring in one completed sketch. The angled paths between states are only a visual aid.

To reproduce the canvas check, see [the optional comparison](CHECK-LIGHT.md). For the underlying concepts, see [Coordinates and Transformations](https://p5js.org/tutorials/coordinates-and-transformations/), [translate](https://p5js.org/reference/p5/translate/), [rotate](https://p5js.org/reference/p5/rotate/) and [scale](https://p5js.org/reference/p5/scale/).
