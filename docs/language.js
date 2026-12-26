const svg='http://www.w3.org/2000/svg'
// Each page keeps its own starting language. Selectors, sliders and answers stay in place.
export function bilingual(primary,labels,draw){
  const lang=new URLSearchParams(location.search).get('lang')
  const en=lang==='en'||(lang!=='es'&&primary==='en')
  let english=en
  const entries=new Map(labels)
  const outputs=[]
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
  while(walker.nextNode()){
    const node=walker.currentNode,base=node.nodeValue,key=base.trim()
    if(node.parentNode.namespaceURI===svg||!entries.has(key))continue
    const other=base.replace(key,entries.get(key))
    outputs.push(()=>node.nodeValue=english===(primary==='en')?base:other)
  }
  for(const el of document.querySelectorAll('[aria-label]')){
    const base=el.getAttribute('aria-label')
    if(entries.has(base))outputs.push(()=>el.setAttribute('aria-label',english===(primary==='en')?base:entries.get(base)))
  }
  const button=document.getElementById('lang')
  const refresh=()=>{
    document.documentElement.lang=english?'en':'es-MX'
    button.lang=english?'es':'en'
    button.textContent=english?'Español':'English'
    for(const update of outputs)update()
    draw(english)
  }
  button.addEventListener('click',()=>{
    english=!english
    const url=new URL(location.href)
    if(english===(primary==='en'))url.searchParams.delete('lang')
    else url.searchParams.set('lang',english?'en':'es')
    history.replaceState(null,'',url)
    refresh()
  })
  refresh()
}
