import {three} from '../finish/compare.js'

export function describe(r){
 if (r.dot===r.flag)return r.mode==='after'?
  'El signo > pide que el punto pase la meta. Aquí hay empate y por eso falta el igual.':
  'El punto y la meta están en el mismo número. El signo elegido sí admite el empate.'
 if (r.dot<r.flag)return 'El punto todavía va detrás de la meta. Los tres signos dan False en esta posición.'
 return r.mode==='only'?'El punto ya pasó, pero == solo acepta el empate.':'El punto ya pasó la bandera y el código lo cuenta.'
}

export function logbook(){
 const tests=new Set(), completions=new Set()
 const status=()=>({runs:tests.size, solved:completions.size})
 return {
   add(flag,mode) {
     const rows=three(flag,mode)
     tests.add(`${flag}~${mode}`)
     if(rows.every(r=>r.pass))completions.add(flag)
     return status()
   },
   status,
   clear(){tests.clear();completions.clear();return status()}
 }
}

export function books(sign){
 if(!['strict','inclusive'].includes(sign))throw new RangeError('signo')
 return [3,4,5].map(number=>({number,expected:number<=4,actual:sign==='strict'?number<4:number<=4}))
}
