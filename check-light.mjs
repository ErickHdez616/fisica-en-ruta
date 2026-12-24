// Prepare an offline comparison after installing p5 in the local check directory.
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { sequence, sketch } from './docs/turn/geometry.js'

const out='local/light'
const library=readFileSync(join(out,'node_modules/p5/lib/p5.min.js'))
const files = {
  'p5.min.js':library,
  'scene.js':sketch(sequence[3]),
  'geometry.js':readFileSync('docs/turn/geometry.js'),
  'index.html':readFileSync('check/page.html','utf8').replace('</body>','<script src="p5.min.js"></script><script src="scene.js"></script><script type="module" src="compare.js"></script></body>'),
  'compare.js':readFileSync('check/run.js','utf8').replace('../docs/turn/geometry.js','./geometry.js')
}
for(const [name,content] of Object.entries(files)) writeFileSync(join(out,name),content)
console.log('Ready. Serve local/light on a loopback address.')
