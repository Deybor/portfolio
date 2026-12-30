const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const reader=$('#reader'),viewer=$('#viewer'),video=$('video')
function setCurrent(attr,key){all('[data-'+attr+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[attr]===key))}
function changePage(){
 const hash=location.hash.slice(1),id=['devora','amara','lotus'].includes(hash)?hash:'work'
 all('dialog[open]').forEach(d=>d.close())
 all('.view').forEach(s=>s.hidden=s.id!==id)
 video.pause()
 if(id==='devora')step('tracker')
 if(id==='amara')study('early')
 if(id==='lotus')film('lotus')
 document.title=({work:'What makes something good?',devora:'Devora',amara:'Amara Nest',lotus:'Lotus 7'})[id]+' — Adesina Adebola'
 window.scrollTo(0,0)
 const heading=$('#'+id+' h1')
 heading.tabIndex=-1
 if(location.hash)heading.focus({preventScroll:true})
}
all('[data-open]').forEach(b=>b.onclick=()=>{
 video.pause(); all('article').forEach(a=>a.hidden=b.dataset.open!==a.id)
 reader.setAttribute('aria-label',b.innerText);reader.showModal();reader.scrollTop=0
})
all('[data-go]').forEach(b=>b.onclick=()=>{reader.close();if(location.hash==='#'+b.dataset.go||(!location.hash&&b.dataset.go==='work')){$('.card').focus();$('.cards').scrollIntoView({block:'center'})}else location.hash=b.dataset.go})
all('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()})})
all('[data-zoom]').forEach(b=>b.onclick=()=>{const img=b.querySelector('img');$('#zoomed').src=img.src;$('#zoomed').alt=img.alt;viewer.setAttribute('aria-label',img.alt);viewer.showModal()})
$('#toTop').onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
const flow={
tracker:['tracker','The first build','June 2026. I entered my income, split it across categories and typed in what I spent. Transport was ₦3,000 over budget. The app flagged it in red, and that was as far as I’d thought.',['saved','Follow the redesign →']],
saved:['payday-offer','One screen too late','In December I added a choice. After saving an expense, a separate screen asked how to handle the gap. I wanted to see that consequence while I was still entering the payment.',['warning','See my revision →']],
warning:['warning','A choice before saving','The repair has already been paid for. Now I can record it and decide whether to move money in my plan. Try one of the two paths below.',['move','Resolve now'],['deferred','Do this later']],
move:['move','Where will it come from?','Moving ₦3,000 from Transport would cover the repair. I can see the trade-off before committing. That leaves ₦7,000 for fares.',['covered','Save changes'],['deferred','Do this later']],
covered:['covered','The shortfall is covered.','Transport has ₦7,000 left and Repairs has zero. My bank and cash total is still ₦46,000. Moving money in the plan didn’t pay the bill twice.',['deferred','Compare with deferring'],['warning','Start again']],
deferred:['deferred','The decision can wait.','Transport still has ₦10,000 and Repairs shows a ₦3,000 shortfall. The expense is saved once. The amount I hold is the same either way.',['move','Try resolving it'],['warning','Start again']]
}
const spots=$('#hotspots'),screenImage=$('#screen')
function alignSpots(){
 const r=screenImage.getBoundingClientRect(),p=$('#screenbox').getBoundingClientRect()
 Object.assign(spots.style,{left:r.left-p.left+screenImage.clientLeft+'px',top:r.top-p.top+screenImage.clientTop+'px',width:screenImage.clientWidth+'px',height:screenImage.clientHeight+'px'})
}
const observer=new ResizeObserver(alignSpots)
observer.observe($('#screenbox'));observer.observe(screenImage)
screenImage.addEventListener('load',alignSpots)
function step(key){
 const [src,title,words,...options]=flow[key]
 setCurrent('step',['tracker','saved'].includes(key)?key:'warning')
 $('#walkTitle').textContent=title;$('#walkText').textContent=words;$('#screen').src='assets/'+src+'.png';$('#screen').alt=title+' — '+words
 $('#screenbox').classList.toggle('mobile',key!=='tracker')
 const offsets={warning:[71.1,78.2],move:[68,75.6]}[key]||[]
 spots.replaceChildren(...offsets.map((top,i)=>{
   const b=document.createElement('button')
   b.style.top=top+'%';b.tabIndex=-1;b.setAttribute('aria-label',options[i][1])
   b.onclick=()=>step(options[i][0])
   return b
 }))
 alignSpots()
 $('#decisions').replaceChildren(...options.map(([target,text])=>{const b=document.createElement('button');b.textContent=text;b.onclick=()=>step(target);return b}))
}
all('[data-step]').forEach(b=>b.onclick=()=>step(b.dataset.step))
const studies={
 early:'Early AI-assisted concept. I explored the heart silhouette and how the stud might look on the ear.',
 parts:'Exploded model. Separating the heart from its seat helped me examine how the stone, prongs and shell fit together.',
 drawing:'Revision 49. Dimensioned model views made the scale and attachment points explicit. Select the drawing to enlarge it.',
 pair:'Final pair. The mirrored folds wrap around the stones. This is a Blender render of the digital design.'
}
function study(k){$('#plans').hidden=k!=='drawing';setCurrent('look',k);$('#studyImg').src='assets/'+k+'.webp';$('#studyImg').alt=studies[k];$('#studyCaption').textContent=studies[k]}
all('[data-look]').forEach(b=>b.onclick=()=>study(b.dataset.look))
$('.reveal input').oninput=e=>$('.reveal').style.setProperty('--split',e.target.value+'%')
function film(key){
 video.pause();setCurrent('film',key)
 const compare=key==='compare',early=key==='early'
 $('#shots').hidden=!compare;$('#player').hidden=compare
 $('#filmCaption').textContent=compare?'The same idea at three moments. I added context before the close-up and returned to the whole car afterwards.':early?'Early cut · 1:00. A silent reconstruction from five archived frames per second. The reduced frame rate reflects the archive.':'Final film · 1:12. Silent, 30 frames per second. Watch from 0:34 to see the revised transition.'
 if(compare)return
 video.poster=early?'assets/gear.jpg':'assets/car.jpg'
 video.src='assets/'+key+'.mp4';video.load()
 $('.play').hidden=false
}
all('[data-film]').forEach(b=>b.onclick=()=>film(b.dataset.film))
$('.play').onclick=()=>video.play().catch(()=>{if(video.error)$('#filmCaption').textContent='Playback unavailable. Select Compare scenes to see the key frames.'})
video.onplay=()=>$('.play').hidden=true
video.onended=()=>$('.play').hidden=false
history.scrollRestoration='manual'
window.addEventListener('hashchange',changePage)
changePage()
const planLabels=['Model dimensions','Assembly dimensions','Post location and heart shell','Stone seat and cubic zirconia geometry']
function showPlan(n){
 setCurrent('plan',String(n))
 $('#studyImg').src='assets/plan-'+n+'.png'
 $('#studyImg').alt=planLabels[n-1]+' — Revision 49'
 $('#studyCaption').textContent=n+' / 4 · '+planLabels[n-1]+'. Select the sheet to enlarge it and zoom in on individual measurements.'
}
all('[data-plan]').forEach(b=>b.onclick=()=>showPlan(Number(b.dataset.plan)))
all('[data-look]').forEach(b=>b.addEventListener('click',()=>{
 $('#plans').hidden=b.dataset.look!=='drawing'
 if(!$('#plans').hidden)showPlan(1)
}))
$('#magnify').onclick=()=>{
 const big=viewer.classList.toggle('big')
 $('#magnify').textContent=big?'Fit to screen':'Zoom in'
 $('#pan').scrollTo(0,0)
}
viewer.addEventListener('close',()=>{viewer.classList.remove('big');$('#magnify').textContent='Zoom in'})


