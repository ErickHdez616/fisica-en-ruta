export const signs=Object.freeze({after:'>',reached:'>=',only:'=='});
export const word=n=>n?'True':'False';
export function compare(dot,flag,mode){
  if(!Number.isInteger(dot)||!Number.isInteger(flag)||dot<1||dot>9||flag<2||flag>8||
    !Object.hasOwn(signs,mode))throw new RangeError('track');
  const actual=mode==='after'?dot>flag:mode==='reached'?dot>=flag:dot===flag;
  const intended=dot===flag||dot>flag;
  return {dot,flag,mode,actual,intended,pass:actual===intended};
}
export function three(flag,mode){
  return [flag-1,flag,flag+1].map(dot=>compare(dot,flag,mode));
}
export function explain(report){
  if(report.dot===report.flag)return report.mode==='after'
    ?'The numbers are equal. The sign > asks if the dot is farther along. It misses a tie.'
    :'The numbers are equal. This sign counts a tie as a finish.';
  if(report.dot<report.flag)return 'The dot is still before the flag. All three signs say False here.';
  return report.mode==='only'
    ?'The dot is past the flag. The sign == checks for a tie, so it misses this finish.'
    :'The dot has passed the flag. This sign counts it as a finish.';
}
