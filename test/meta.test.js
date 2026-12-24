import {test} from 'node:test'
import assert from 'node:assert/strict'
import {compare} from '../docs/finish/compare.js'
import {books,describe,logbook} from '../docs/meta/progreso.js'

test('el empate queda explicado en español',()=>{
 assert.match(describe(compare(5,5,'after')), /empate/)
 assert.match(describe(compare(5,5,'reached')), /admite/)
})
test('repetir una combinación no infla la bitácora',()=>{
 const log=logbook()
 for(let i=0;i<100;i++)log.add(4,'reached')
 assert.deepEqual(log.status(),{runs:1,solved:1})
 assert.deepEqual(log.clear(),{runs:0,solved:0})
})
test('21 combinaciones y siete soluciones',()=>{
 const log=logbook()
 for(let x=2;x<=8;x++)for(const s of ['after','reached','only'])log.add(x,s)
 assert.deepEqual(log.status(),{runs:21,solved:7})
})
test('entradas inválidas no alteran el conteo',()=>{
 const log=logbook()
 assert.throws(()=>log.add(9,'only'))
 assert.equal(log.status().runs,0)
})
test('el límite de la biblioteca',()=>{
 assert.deepEqual(books('strict').map(r=>r.actual),[true,false,false])
 assert.deepEqual(books('inclusive').map(r=>r.actual),[true,true,false])
 assert.throws(()=>books('other'))
})
