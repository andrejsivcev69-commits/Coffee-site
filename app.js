const all = selector => [...document.querySelectorAll(selector)]
const photos = all('.photos img')
let current = 0
function slide(direction) {
  photos.forEach(photo=>photo.classList.remove('leaving'))
  photos[current].classList.replace('active','leaving')
  current = (current + direction + photos.length) % photos.length
  photos[current].classList.add('active')
}
const hero = document.querySelector('#home')
const track = document.querySelector('.track')
track.append(track.firstElementChild.cloneNode(true))
let timer
function schedule() {
  clearInterval(timer)
  if (!document.hidden) timer = setInterval(()=>slide(1), 5500)
}
document.addEventListener('visibilitychange', schedule)
schedule()
let start
hero.addEventListener('touchstart', e=>{
  start = e.touches.length === 1 && !e.target.closest('button,a,nav') ? e.touches[0] : null
  if (start) clearInterval(timer)
}, {passive:true})
hero.addEventListener('touchend', e=>{
  if (start) {
    const dx = e.changedTouches[0].clientX - start.clientX
    const dy = e.changedTouches[0].clientY - start.clientY
    if (Math.abs(dx) > Math.max(45, Math.abs(dy)*1.5)) slide(dx<0 ? 1 : -1)
  }
  start = null
  schedule()
}, {passive:true})
hero.addEventListener('touchcancel', ()=>{ start=null; schedule() })
const burger = document.querySelector('.burger')
const links = document.querySelector('nav')
function toggle(open) {
  links.classList.toggle('open', open)
  burger.setAttribute('aria-expanded', open)
}
burger.onclick = ()=>toggle(!links.classList.contains('open'))
document.addEventListener('click', e=>{if(!burger.contains(e.target)) toggle(false)})
document.addEventListener('keydown', e=>{if(e.key==='Escape') toggle(false)})
const drinks = [
 [['Капучино',250,260,3],['Американо',200,190,9],['Латте',350,290,10]],
 [['Айс-латте',350,320,8],['Эспрессо-тоник',300,300,5]],
 [['Воронка V60',250,320,1],['Фильтр дня',250,220,4]]
]
const reveal = new IntersectionObserver(entries=>{
  let order = 0
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    const el = entry.target
    el.style.setProperty('--delay', Math.min(order++, 4)*85 + 'ms')
    el.classList.add('visible')
    reveal.unobserve(el)
  }
}, {threshold:0.06})
function observeElements(selector) {
  all(selector).forEach((el,i)=>{
    el.classList.add('reveal')
    const bounds = el.getBoundingClientRect()
    if (bounds.top < innerHeight && bounds.bottom > 0) {
      el.style.setProperty('--delay', Math.min(i, 3)*85 + 'ms')
      el.classList.add('visible')
    } else reveal.observe(el)
  })
}
observeElements('.block h2, .tabs, .block > img, .block p, .block .cta')
const tabs = all('.tabs button')
function render(index) {
 tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',i===index))
 all('.items article').forEach(el=>reveal.unobserve(el))
 document.querySelector('.items').innerHTML = drinks[index].map(([name,size,price,id])=>
 '<article><div><img loading="lazy" src="'+id+'.jpg" alt="'+name+'"></div><h3>'+name+'<span>'+price+' ₽</span></h3><small>'+size+' мл</small></article>').join('')
 observeElements('.items article')
}
tabs.forEach((btn,i)=>btn.onclick=()=>render(i))
render(0)


