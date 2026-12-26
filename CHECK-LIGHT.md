# Optional canvas check

The web lesson uses SVG with a fixed screen origin. To compare the lesson and the actual 2D canvas independently, I used a local copy of p5.js obtained from its package registry. The library is not bundled into this project.

Use a separate folder for each version. I compared p5.js 2.4.0 and 1.11.13. With the required library already available under `local/light/node_modules/p5`, this command assembles a standalone comparison page.

```sh
node check-light.mjs
```

Open the resulting page with a local static preview that supports JavaScript modules. The first ring is centred below the pin. The report gives all 11,934 pin and tip positions and counts how often the transformation matrix returns to its original state. The labels are in Spanish.

The comparison reads the current 2D matrix after each set of three operations. It applies that matrix to the local origin and to (40, 0), then divides by pixel density and compares each result with the lesson. The tolerance is 0.0001 CSS pixels. The six values of the restored matrix are compared with a separate tolerance of 10⁻⁹.

There are 28 combinations that reach the first ring. In 973 cases the tip center is beyond the rectangular board. A center on the edge counts as on the board even if part of its dot is clipped. I checked coordinates in all states, including those beyond the board. Only the solved first target is drawn. Rasterisation can affect the colours I read at the three pixel locations, so inspect the values if a color check fails.

The separate numerical comparison uses fixed direction vectors as a separate way to check the coordinates without the drawing library.
