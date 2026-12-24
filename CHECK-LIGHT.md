# Optional canvas check

The web lesson uses SVG with a fixed screen origin. To compare the lesson and the actual 2D canvas independently, I used a local copy of p5.js obtained from its package registry. The library is not bundled into this project.

Start in the repository root. These commands create a throwaway directory for dependencies and a local test page. Use a new directory for the other version, or replace `2.4.0` with `1.11.13` when installing.

```sh
npm install --prefix local/light --no-save --ignore-scripts p5@2.4.0
node check-light.mjs
python -m http.server 8092 --bind 127.0.0.1 --directory local/light
```

Visit `http://127.0.0.1:8092/`. The first ring should be centered below the pin. The page should report all 11,934 pin and tip positions, each followed by a successful return to the initial frame. The page labels are in Spanish.

The comparison reads the current 2D matrix after each set of three operations. It applies that matrix to the local origin and to (40, 0), then divides by pixel density and compares each result with the lesson. The tolerance is 0.0001 CSS pixels. The six values of the restored matrix are compared with a separate tolerance of 10⁻⁹.

There are 28 combinations that reach the first ring. In 973 cases the tip center is beyond the rectangular board. A center on the edge counts as on the board even if part of its dot is clipped. The test compares coordinates in all states, including those beyond the board. Only the solved first example is painted. Its three color samples may vary with rasterization, so inspect the values if a color check fails.

The automated test under `test/` uses fixed direction vectors as a separate way to check the coordinates without the drawing library.
