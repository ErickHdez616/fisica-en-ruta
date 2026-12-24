export const targets=Object.freeze([
  {x:240,y:200},{x:120,y:120},{x:240,y:40}
])
export const sequence=Object.freeze([
  [80,60,0,1],
  [240,120,0,1],
  [240,120,90,1],
  [240,120,90,2],
  [240,120,180,3],
  [240,120,-90,2]
])
export const bounds=Object.freeze([[80,400,20],[40,280,20],[-180,180,45],[.5,3,.5]])
function checked(values){
  if(!Array.isArray(values)||values.length!==4 ||
    !bounds.every(([min,max,step],i)=>{
      const n=values[i]
      return Number.isFinite(n) && n>=min && n<=max && Number.isInteger((n-min)/step)
    })) throw new RangeError('Use one of the values on the four controls.')
}
const tidy=n=>Math.round(n*1000000)/1000000
export function endpoint(x,y,degrees,factor){
  const rad=degrees*Math.PI/180
  return [tidy(x+40*factor*Math.cos(rad)),tidy(y+40*factor*Math.sin(rad))]
}
export function inspect(values,goal=0){
  checked(values)
  if(!Number.isInteger(goal)||!targets[goal])throw new RangeError('Unknown goal')
  const [u,v]=endpoint(...values)
  const {x,y}=targets[goal]
  const distance=Math.hypot(x-u,y-v)
  return {u,v,length:40*values[3],hit:distance<.00001,distance,
    visible:u>=0&&u<=480&&v>=0&&v<=320}
}
export function sketch(values=sequence[0],goal=0){
  inspect(values,goal)
  const [x,y,angle,scale]=values
  const target=targets[goal]
  return `function setup() {
  createCanvas(480, 320);
  angleMode(DEGREES);
  noLoop();
}

function draw() {
  background("#0e2136");

  // Keep the target on the page.
  noFill();
  stroke("#72e7db");
  strokeWeight(3);
  circle(${target.x}, ${target.y}, 36);

  // Four numbers to try.
  push();
  translate(${x}, ${y});
  rotate(${angle});
  scale(${scale});

  // The lamp is always 40 local units from its pin.
  stroke("#ffffff");
  strokeWeight(3);
  line(0, 0, 40, 0);
  noStroke();
  fill("#ff9c4a");
  circle(40, 0, 8);
  fill("#ffffff");
  circle(0, 0, 6);
  pop();
}
`
}
