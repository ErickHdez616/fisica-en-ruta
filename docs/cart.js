/* Same two-axle cart for the motion model and the finish line. */
const ns='http://www.w3.org/2000/svg'
const metal=`
  <defs>
    <linearGradient id="enamel" x1="0" y1="0" x2=".08" y2="1">
      <stop stop-color="#ffcd89"/><stop offset=".11" stop-color="#ff8e33"/><stop offset=".35" stop-color="#f66921"/>
      <stop offset=".7" stop-color="#d6340c"/><stop offset=".9" stop-color="#91211a"/><stop offset="1" stop-color="#e7491f"/>
    </linearGradient>
    <linearGradient id="steel" x1=".05" y1="0" x2=".2" y2="1">
      <stop stop-color="#1d3448"/><stop offset=".13" stop-color="#61869c"/>
      <stop offset=".3" stop-color="#f4f7fa"/><stop offset=".42" stop-color="#849aaa"/>
      <stop offset=".61" stop-color="#233b56"/><stop offset=".86" stop-color="#0b182d"/>
      <stop offset=".97" stop-color="#b1c8dd"/><stop offset="1" stop-color="#49576a"/>
    </linearGradient>
    <linearGradient id="glass" x1=".1" y1="0" x2=".8" y2="1">
      <stop stop-color="#6fe2f5"/><stop offset=".36" stop-color="#3f8096"/>
      <stop offset=".58" stop-color="#153854"/><stop offset=".85" stop-color="#0b213b"/><stop offset="1" stop-color="#284d72"/>
    </linearGradient>
    <radialGradient id="tyre" cx=".4" cy=".4" r=".63">
      <stop stop-color="#536585"/><stop offset=".62" stop-color="#132238"/>
      <stop offset=".8" stop-color="#242f41"/><stop offset=".95" stop-color="#031227"/><stop offset="1" stop-color="#3e485c"/>
    </radialGradient>
    <radialGradient id="headlamp">
      <stop stop-color="white"/><stop offset=".4" stop-color="#fffccb"/><stop offset=".9" stop-color="#ffb558"/><stop offset="1" stop-color="#d85d33"/>
    </radialGradient>
    <linearGradient id="foot" x1="0" x2="0" y1="0" y2="1">
      <stop stop-color="#fff9ec"/><stop offset=".19" stop-color="#96acc2"/>
      <stop offset=".32" stop-color="#23334c"/><stop offset=".89" stop-color="#071522"/><stop offset="1" stop-color="#697f97"/>
    </linearGradient>
  </defs>`
const cabin=`
  <ellipse cx="0" cy="-3" rx="181" ry="6" fill="#07101a" opacity=".55"/>
  <path d="M-133 -70H146L127 -30H-123Z" fill="#07111f"/>
  <path d="M-162 -63V-101Q-162 -111 -145 -116L-117 -124L-85 -185Q-77 -198 -62 -198H29Q52 -198 62 -182L108 -117L142 -108Q163 -104 164 -82V-61Q164 -47 148 -47H-146Q-162 -47 -162 -63Z" fill="url(#enamel)" stroke="#722917" stroke-width="2"/>
  <path d="M-114 -126L-82 -183Q-75 -195 -63 -195H31Q49 -195 58 -180L101 -118" stroke="#ffe0a0" stroke-width="3" fill="none"/>
  <path d="M-100 -125L-74 -177Q-70 -185 -58 -185H-24V-120H-95Q-102 -120 -100 -125Z" fill="url(#glass)" stroke="#562026" stroke-width="5"/>
  <path d="M-8 -185H25Q43 -185 49 -175L87 -120H-8Z" fill="url(#glass)" stroke="#562026" stroke-width="5"/>
  <g fill="#d0ffff" opacity=".34">
    <path d="M-72 -122L-44 -182H-29L-57 -122Z"/>
    <path d="M-53 -122L-27 -177V-163L-47 -122Z"/>
    <path d="M-6 -154L8 -182H24L-4 -123Z"/>
    <path d="M3 -123L30 -182L37 -180L10 -123Z"/>
  </g>
  <path d="M-154 -109Q-69 -117 74 -111L138 -102" fill="none" stroke="#fff0b0" stroke-width="3"/>
  <path d="M-157 -99H159M-157 -91H159" stroke="#fff8d7" stroke-width="3"/>
  <path d="M-16 -117V-55M88 -113L92 -88" fill="none" stroke="#772920" stroke-width="1.8"/>
  <rect x="2" y="-108" width="23" height="6" rx="3" fill="url(#steel)"/>
  <path d="M-155 -63A53 53 0 0 1 -49 -63M49 -63A53 53 0 0 1 155 -63" fill="none" stroke="#932916" stroke-width="4"/>
  <path d="M-153 -66A51 51 0 0 1 -51 -66M51 -66A51 51 0 0 1 153 -66" fill="none" stroke="#f8af6a" stroke-width="2.5"/>
  <rect x="-178" y="-63" width="356" height="19" rx="7" fill="url(#foot)"/>
  <rect x="-169" y="-95" width="13" height="24" rx="5" fill="#f2271d" stroke="#4d1b28" stroke-width="3"/>
  <ellipse cx="161" cy="-87" rx="12" ry="17" fill="url(#steel)" stroke="#061326" stroke-width="2"/>
  <ellipse cx="165" cy="-87" rx="8.5" ry="13" fill="url(#headlamp)"/>
  <path d="M-62 -202H29" stroke="#2a3649" stroke-width="6"/>
  <rect x="-77" y="-212" width="122" height="12" rx="6" fill="url(#foot)"/>
  <rect x="-39" y="-223" width="45" height="12" rx="6" fill="url(#glass)" stroke="#bbeeff" stroke-width="1.6"/>
`
const axle=x=>`<g transform="translate(${x} -44)">
  <circle r="47" fill="#071224" stroke="#293549" stroke-width="1.2"/>
  <circle r="44" fill="url(#tyre)"/>
  <circle r="38" fill="none" stroke="#c1d6e7" stroke-width="1.1" opacity=".62"/>
  <circle r="32.4" fill="url(#steel)"/>
  <circle r="26" fill="#041123" stroke="#deebf7" stroke-width="1.2"/>
  <g class="spokes" fill="url(#steel)">${Array.from({length:7},(_,i)=>`<path d="M-5 0L-3 -26H3L5 0Z" transform="rotate(${i*360/7})"/>`).join('')}</g>
  <circle r="14" fill="#192437" stroke="#a6bbc9" stroke-width="1.1"/>
  <circle r="9" fill="url(#enamel)"/>
</g>`
export function cart(group){
  const src=`<svg xmlns="${ns}">${metal}${cabin}${axle(-102)}${axle(102)}</svg>`
  const svg=new DOMParser().parseFromString(src,'image/svg+xml').documentElement
  group.replaceChildren(...Array.from(svg.children))
  const wheels=group.querySelectorAll('.spokes')
  return pixels=>{
    for(const wheel of wheels)wheel.setAttribute('transform','rotate('+(pixels*180/(47*Math.PI))+')')
  }
}

export function slide(svg,input,x){
  // Keep the position of the pointer inside the cart while the red dot
  // snaps to a whole tick. The native range remains the keyboard input.
  const at=e=>{
    const p=svg.createSVGPoint()
    p.x=e.clientX
    p.y=e.clientY
    return p.matrixTransform(svg.getScreenCTM().inverse()).x
  }
  let drag=null
  function reveal(e){
    if(!drag||drag.id!==e.pointerId)return
    const value=Math.round((at(e)-drag.offset-x(0))/(x(1)-x(0)))
    const next=Math.max(+input.min,Math.min(value,+input.max))
    if(+input.value===next)return
    input.value=String(next)
    input.dispatchEvent(new Event('input',{bubbles:true}))
  }
  svg.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return
    drag={id:e.pointerId,offset:e.target.closest('#cart')?at(e)-x(+input.value):0}
    svg.setPointerCapture(e.pointerId)
  })
  svg.addEventListener('pointermove',reveal)
  svg.addEventListener('pointerup',e=>{reveal(e);drag=null})
  svg.addEventListener('lostpointercapture',()=>{drag=null})
  svg.addEventListener('pointercancel',()=>{drag=null})
}
