/* Interacciones de la tienda. Las fichas, medidas, enlaces y manuales también sirven sin JavaScript. */
(() => {
 'use strict';
 const one=(sel,root=document)=>root.querySelector(sel);
 const all=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
 const es=document.documentElement.lang==='es';
 const t=(en,esText)=>es?esText:en;
 const reducedMotion=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const head=one('.mast');
 function bar(){head.classList.toggle('raised',window.scrollY>5)}
 bar();window.addEventListener('scroll',bar,{passive:true});
 window.addEventListener('pageshow',bar);
 if('IntersectionObserver' in window&&!reducedMotion()){
  const reveal=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){
    e.target.classList.add('seen');
    reveal.unobserve(e.target);
   }
  },{rootMargin:'0px 0px -3% 0px'});
  all('[data-reveal]').forEach(node=>reveal.observe(node));
 }
 // Solo se muestra el precio durante los siete días posteriores a la última comprobación.
 function refreshPrice(){
  const stamp=Date.parse(document.body.dataset.priceDate+'T00:00:00Z');
  if(!Number.isFinite(stamp)||Date.now()-stamp>=7*86400000){
   all('[data-price]').forEach(node=>{node.hidden=true});
   all('.status.live,[data-filter="now"],.available-label').forEach(node=>{node.textContent=t('On Amazon','En Amazon')});
  }
 }
 refreshPrice();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshPrice()});
 const popups=all('.drop');
 function clearDrops(except){for(const x of popups)if(x!==except)x.open=false}
 for(const drop of popups)drop.addEventListener('toggle',()=>{if(drop.open)clearDrops(drop)});
 const tags=all('.hot-target');
 function hideTags(except){for(const x of tags)if(x!==except)x.setAttribute('aria-expanded','false')}
 tags.forEach(btn=>btn.addEventListener('click',()=>{
   hideTags(btn);btn.setAttribute('aria-expanded',String(btn.getAttribute('aria-expanded')!=='true'));
 }));
 document.addEventListener('click',e=>{
   if(!e.target.closest('.hotspot'))hideTags();
   if(!e.target.closest('summary'))clearDrops();
   const anchor=e.target.closest('a');
   if(anchor)anchor.closest('dialog')?.close();
 });
 document.addEventListener('focusin',e=>{
  if(!e.target.closest('.hotspot'))hideTags();
  clearDrops(e.target.closest('.drop'));
 });
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||one('dialog[open]'))return;
  const drop=one('.drop[open]'),tag=one('.hot-target[aria-expanded=true]');
  if(drop){clearDrops();one('summary',drop).focus()}
  if(tag){hideTags();tag.focus()}
 });
 // Ventanas nativas. Contener el foco, cerrarlas con Escape y detener el video.
 const modalByName=name=>document.getElementById(name);
 let loadViewer;
 function openViewer(d){
  if(!loadViewer){
   loadViewer=new Promise((ok,fail)=>{
    const script=document.createElement('script');
    script.src=d.dataset.source;script.async=true;
    script.onload=ok;script.onerror=fail;
    document.head.append(script);
   }).then(()=>window.NandeekoStudio.mount(d,es));
  }
  loadViewer.then(v=>{if(d.open)v?.resume()}).catch(()=>{
   one('.studio>p',d).hidden=true;
   one('.model-fallback',d).hidden=false;
   one('.model-tools',d).hidden=true;
  });
 }
 // Las vistas de desarrollo solo descargan el giro elegido por el visitante.
 const turntable=one('#spin');
 let prepareTurn;
 if(turntable){
  const film=one('#turn-video'),range=one('#turn-position'),toggle=one('.spin-toggle');
  const controls=one('.spin-control'),hint=one('.spin-hint'),error=one('.turn-error');
  const count=Number(range.max)+1;
  let frame=0,raf=0,drag=null;
  function refresh(n){
   frame=((Math.round(n)%count)+count)%count;
   range.value=frame;
   const angle=Math.round(frame*360/count)+'°';
   range.setAttribute('aria-valuetext',angle);
   one('.turn-value').textContent=angle;
  }
  function apply(){
   if(!Number.isFinite(film.duration)||film.duration<=0)return;
   film.currentTime=film.duration*(frame+.25)/count;
  }
  function choose(n){
   film.pause();refresh(n);apply();
  }
  function updateToggle(active){
   toggle.classList.toggle('playing',active);
   toggle.setAttribute('aria-label',active?t('Pause rotation','Pausar giro'):t('Play rotation','Iniciar giro'));
  }
  function sync(){
   if(!turntable.open||film.paused)return;
   if(Number.isFinite(film.duration))refresh(Math.floor(film.currentTime/film.duration*count));
   raf=requestAnimationFrame(sync);
  }
  prepareTurn=trigger=>{
   one('#turn-title').textContent=trigger.dataset.product+' · 360°';
   one('a',error).href=trigger.dataset.target;
   drag=null;
   film.pause();updateToggle(false);
   error.hidden=true;controls.hidden=false;hint.hidden=false;
   refresh(0);
   if(film.getAttribute('src')!==trigger.dataset.video||film.error){
    film.poster=trigger.dataset.still;
    film.muted=true;
    film.src=trigger.dataset.video;
    film.preload='auto';
    film.load();
   }else apply();
  };
  film.addEventListener('loadedmetadata',apply);
  film.addEventListener('play',()=>{
   updateToggle(true);cancelAnimationFrame(raf);sync();
  });
  film.addEventListener('pause',()=>{
   updateToggle(false);cancelAnimationFrame(raf);
  });
  function fallback(){error.hidden=false;controls.hidden=true;hint.hidden=true;film.pause()}
  film.addEventListener('error',fallback);
  toggle.addEventListener('click',()=>film.paused?film.play().catch(e=>{if(e.name!=='AbortError')fallback()}):film.pause());
  all('[data-spin]').forEach(btn=>btn.addEventListener('click',()=>choose(frame+5*Number(btn.dataset.spin))));
  range.addEventListener('input',()=>choose(Number(range.value)));
  turntable.addEventListener('keydown',e=>{
   if(e.target===range)return;
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();choose(frame+(e.key==='ArrowRight'?5:-5));
   }else if(e.key==='Home'){e.preventDefault();choose(0)}
  });
  film.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||film.error)return;
   film.pause();drag={x:e.clientX,initial:frame,id:e.pointerId};
   film.setPointerCapture(e.pointerId);
  });
  film.addEventListener('pointermove',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const target=drag.initial+Math.round((drag.x-e.clientX)/film.clientWidth*count);
   if(((target%count)+count)%count!==frame)choose(target);
  });
  film.addEventListener('lostpointercapture',()=>{drag=null});
 }
 function show(name,trigger){
  const d=modalByName(name);
  if(!d||d.open)return;
  hideTags();clearDrops();
  if(name==='zoom')alignZoom();
  if(name==='spin')prepareTurn(trigger);
  d.showModal();
  d.scrollTop=0;
  if(name==='search'){one('#query').focus();one('#query').select()}
  if(name==='film'){
   const v=one('video',d);
   if(v.dataset.poster&&!v.poster)v.poster=v.dataset.poster;
   v.play().catch(()=>{v.controls=true});
  }
  if(name==='model')openViewer(d);
 }
 all('[data-open]').forEach(trigger=>trigger.addEventListener('click',()=>show(trigger.dataset.open,trigger)));
 all('dialog').forEach(d=>{
  const close=one('[data-dismiss]',d);
  if(close)close.addEventListener('click',()=>d.close());
  d.addEventListener('click',e=>{
   if(e.target!==d)return;
   const box=d.getBoundingClientRect();
   if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)d.close();
  });
  d.addEventListener('close',()=>{
   one('video',d)?.pause();
   if(d.id==='model')loadViewer?.then(v=>v?.pause()).catch(()=>{});
   if(d.id==='zoom')one('.zoom-frame',d).classList.remove('magnified');
  });
 });
 all('video').forEach(v=>v.addEventListener('play',()=>{
  all('video').forEach(other=>{if(v!==other)other.pause()});
 }));
 // Búsqueda sin envío de consultas.
 const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
 const query=one('#query'),rows=all('#search [data-tags]');
 function filterResults(){
  const terms=normalize(query.value).split(/\s+/).filter(Boolean);
  const keywords=terms.filter(s=>!['a','an','the','for','with','of','and','de','del','el','la','los','las','un','una','con','para','y'].includes(s));
  const words=keywords.length?keywords:terms;
  let count=0;
  for(const row of rows){
   const searchable=normalize(row.textContent+' '+row.dataset.tags);
   row.hidden=!words.every(word=>searchable.includes(word));
   if(!row.hidden)count++;
  }
  one('#no-results').hidden=!!count;
  one('#matches').textContent=words.length?count+' '+(count===1?t('result','resultado'):t('results','resultados')):t('Products & help','Productos y ayuda');
 }
 query.addEventListener('input',filterResults);
 query.addEventListener('keydown',e=>{
  if(e.key==='Enter'||e.key==='ArrowDown'){
   const link=one('.results [data-tags]:not([hidden]) a,.results a[data-tags]:not([hidden])');
   if(link){e.preventDefault();e.key==='Enter'?link.click():link.focus()}
  }
 });
 filterResults();
 // La lista se guarda localmente. El sitio funciona incluso si el navegador bloquea el almacenamiento.
 const key='nandeeko.saved.v1', saveControls=all('[data-save]'), favorites=one('.favorites');
 const known=new Set(all('.saved-list [data-row]').map(x=>x.dataset.row));
 const readSaved=()=>{
  try{
   const data=JSON.parse(localStorage.getItem(key)||'[]');
   if(Array.isArray(data))return new Set(data.filter(x=>known.has(x)));
  }catch{}
  return new Set();
 };
 let saved=readSaved(),toastTimer;
 const announce=message=>{
  const toast=one('#toast');
  toast.textContent=message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove('show'),2100);
 };
 function syncSaved(){
  saveControls.forEach(btn=>{
   const pressed=saved.has(btn.dataset.save);
   btn.setAttribute('aria-pressed',String(pressed));
   btn.setAttribute('aria-label',(pressed?t('Remove from saved','Quitar de favoritos'):t('Save','Guardar'))+' · '+btn.dataset.title);
  });
  all('.saved-list [data-row]').forEach(row=>{row.hidden=!saved.has(row.dataset.row)});
  one('#empty').hidden=!!saved.size;
  const count=one('.count',favorites);
  count.textContent=saved.size;count.hidden=!saved.size;
  favorites.setAttribute('aria-label',t('Saved products','Favoritos')+' ('+saved.size+')');
 }
 saveControls.forEach(btn=>btn.addEventListener('click',()=>{
  const id=btn.dataset.save;
  const had=saved.has(id);
  if(had)saved.delete(id);else saved.add(id);
  try{localStorage.setItem(key,JSON.stringify([...saved]))}
  catch{one('.storage-note').textContent=t('Storage is off. Favorites last until you leave this page.','El almacenamiento está desactivado. Los favoritos duran hasta que salgas de esta página.')}
  syncSaved();btn.classList.remove('pop');void btn.offsetWidth;btn.classList.add('pop');
  if(btn.closest('.saved-list')){
   const target=one('#saved [data-row]:not([hidden]) .save')||one('#saved .close');
   target?.focus({preventScroll:true});
  }else announce(had?t('Removed from saved products','Eliminado de favoritos'):t('Saved to your favorites','Guardado en favoritos'));
 }));
 syncSaved();
 window.addEventListener('storage',e=>{if(e.key===key||!e.key){saved=readSaved();syncSaved()}});
 window.addEventListener('pageshow',e=>{if(e.persisted){saved=readSaved();syncSaved();refreshPrice()}});
 const copier=one('[data-copy]');
 copier?.addEventListener('click',async()=>{
  const status=one('#copy-status');
  try{await navigator.clipboard.writeText(copier.dataset.copy);status.textContent=t('Email copied','Correo copiado')}
  catch{
   const range=document.createRange();range.selectNodeContents(one('.mail-actions a'));
   window.getSelection().removeAllRanges();window.getSelection().addRange(range);
   status.textContent=t('Select Copy to copy the address.','Selecciona Copiar para copiar el correo.');
  }
 });
 function swipe(el,cb){
  if(!el)return;
  let start=null;
  el.addEventListener('touchstart',e=>{
   if(e.touches.length!==1||e.target.closest('button,a,input,.magnified')){start=null;return}
   const finger=e.touches[0];start={x:finger.clientX,y:finger.clientY};
  },{passive:true});
  el.addEventListener('touchcancel',()=>{start=null},{passive:true});
  el.addEventListener('touchend',e=>{
   if(!start||e.touches.length)return;
   const finger=e.changedTouches[0];
   const dx=start.x-finger.clientX,dy=start.y-finger.clientY;start=null;
   if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)cb(dx>0?1:-1);
  },{passive:true});
 }
 function arrowKeys(el,cb){
  el.addEventListener('keydown',e=>{
   if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
   e.preventDefault();cb(e.key==='ArrowLeft'?-1:1);
  });
 }
 // Carrusel manual, sin reloj que cambie de producto durante la lectura.
 const hero=one('[data-carousel]');
 if(hero){
  const slides=all('[data-slide]',hero);
  let current=0,timer;
  function changeStep(step){
   clearTimeout(timer);
   const from=slides[current],focusInside=from.contains(document.activeElement);
   current=(current+step+slides.length)%slides.length;
   const to=slides[current],photo=one('.panorama img',to);
   // La siguiente toma se pide al cambiar de diseño, sin descargar el carrusel al entrar.
   photo.fetchPriority='high';
   photo.loading='eager';
   slides.forEach(s=>{
    s.classList.remove('leaving','active');
    s.inert=s!==to;s.hidden=s!==from&&s!==to;
   });
   from.classList.add('leaving');
   to.classList.add('active');
   if(reducedMotion())from.hidden=true;
   else timer=setTimeout(()=>{from.hidden=true;from.classList.remove('leaving')},580);
   one('[data-announce]',hero).textContent=to.getAttribute('aria-label')+' · '+one('.eyebrow',to).textContent;
   if(focusInside)one('.actions a',to).focus({preventScroll:true});
  }
  // Arrastrar la imagen con el mouse sin interferir con los enlaces ni los gestos táctiles.
  let drag=null;
  hero.addEventListener('pointerdown',e=>{
   if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('button,a'))return;
   drag={x:e.clientX,y:e.clientY};
   hero.setPointerCapture(e.pointerId);
  });
  hero.addEventListener('lostpointercapture',()=>{drag=null});
  hero.addEventListener('pointerup',e=>{
   if(!drag||e.pointerType!=='mouse')return;
   const dx=drag.x-e.clientX,dy=drag.y-e.clientY;drag=null;
   if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)changeStep(dx>0?1:-1);
  });
  swipe(hero,changeStep);arrowKeys(hero,changeStep);
  const filters=all('[data-filter]'),cards=one('#products .cards');
  function filter(v){
   filters.forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filter===v)));
   const items=all('[data-availability]',cards);
   for(const item of items)item.hidden=v!=='all'&&item.dataset.availability!==v;
   cards.classList.remove('filtered');void cards.offsetWidth;cards.classList.add('filtered');
   const n=items.filter(x=>!x.hidden).length;
   one('#filtered').textContent=n+(n===1?t(' product',' producto'):t(' products',' productos'));
  }
  filters.forEach(btn=>btn.addEventListener('click',()=>filter(btn.dataset.filter)));
  all('a[href="#products"]').forEach(a=>a.addEventListener('click',()=>filter('all')));
  const compare=one('.compare'),slider=one('input',compare);
  const before=one('.before-label',compare),after=one('.after-label',compare);
  const adjust=()=>{
   const width=compare.clientWidth,available=width*slider.valueAsNumber/100;
   const inset=window.matchMedia('(max-width:700px)').matches?13:20;
   compare.style.setProperty('--pos',slider.value+'%');
   before.hidden=available<inset+80;
   after.hidden=width-available<inset+96;
   slider.setAttribute('aria-valuetext',slider.value+t('% before, ','% antes, ')+(100-slider.value)+t('% after','% después'));
  };
  slider.addEventListener('input',adjust);
  if('ResizeObserver' in window)new ResizeObserver(adjust).observe(compare);
  else window.addEventListener('resize',adjust);
  adjust();
 }
 // Visor de la ficha con ampliación, teclado y gestos.
 const gallery=one('#gallery');
 let alignZoom=()=>{};
 if(gallery){
  const photo=one('#main-shot'),zoom=one('#zoom'),frame=one('.zoom-frame'),big=one('#zoom-image');
  const thumbs=all('[data-thumb]',gallery);
  let pos=0;
  alignZoom=()=>{
   frame.classList.remove('magnified');big.src=thumbs[pos].href;
   big.alt=photo.alt;
   one('.zoom-count',zoom).textContent=(pos+1)+' / '+thumbs.length;
  };
  function choose(idx){
   pos=(idx+thumbs.length)%thumbs.length;
   const sel=thumbs[pos];
   thumbs.forEach(x=>x.removeAttribute('aria-current'));sel.setAttribute('aria-current','true');
   photo.srcset=sel.dataset.srcset||'';photo.src=sel.href;
   photo.alt=sel.getAttribute('aria-label').replace(/^\d+\.\s*/,'');
   photo.classList.remove('switch-shot');void photo.offsetWidth;photo.classList.add('switch-shot');
   one('#gallery-note').textContent=(pos+1)+' / '+thumbs.length+' · '+photo.alt;
   if(zoom.open)alignZoom();
  }
  thumbs.forEach((thumb,idx)=>thumb.addEventListener('click',e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey)return;
   e.preventDefault();choose(idx);
  }));
  all('[data-gallery-step]').forEach(btn=>btn.addEventListener('click',()=>choose(pos+Number(btn.dataset.galleryStep))));
  photo.addEventListener('click',()=>show('zoom'));
  frame.addEventListener('click',e=>{
   if(!frame.classList.contains('magnified')){
    const box=frame.getBoundingClientRect();
    const rx=(e.clientX-box.left)/box.width,ry=(e.clientY-box.top)/box.height;
    frame.classList.add('magnified');
    frame.scrollTo(frame.scrollWidth*rx-frame.clientWidth/2,frame.scrollHeight*ry-frame.clientHeight/2);
   }else frame.classList.remove('magnified');
  });
  swipe(one('.gallery-stage'),dir=>choose(pos+dir));swipe(frame,dir=>choose(pos+dir));
  arrowKeys(gallery,dir=>choose(pos+dir));
  const units=all('[data-unit]');
  for(const btn of units)btn.addEventListener('click',()=>{
   units.forEach(x=>x.setAttribute('aria-pressed',String(btn===x)));
   all('.measure-data dd').forEach(cell=>{cell.textContent=cell.dataset[btn.dataset.unit]});
  });
  // Solo se compara el ancho. Las medidas permanecen en la página y se borran al salir.
  const fit=one('#fit');
  if(fit){
   const space=one('#free-space'),unit=one('#fit-unit'),output=one('#difference');
   const cups=one('#include-cups'),stand=one('#include-stand'),demo=one('.fit-demo');
   const size=JSON.parse(fit.dataset.measures);
   const full=size.cabinet+size.cups+size.gap+size.stand;
   let available=null;
   const factor=()=>unit.value==='in'?25.4:10;
   const format=(mm,n=1)=>Number((mm/factor()).toFixed(n)).toLocaleString(es?'es-US':'en-US',{maximumFractionDigits:n,useGrouping:false}).replace('.',es?',':'.');
   const widthText=mm=>format(mm)+' '+unit.value;
   function update(){
    const left=stand.checked?size.gap+size.stand:0;
    const needed=left+size.cabinet+(cups.checked?size.cups:0);
    demo.style.setProperty('--tray',((full-needed)/2+left)*100/full+'%');
    demo.style.setProperty('--amount',needed*100/full+'%');
    demo.classList.toggle('no-stand',!stand.checked);demo.classList.toggle('no-cups',!cups.checked);
    one('#total-width').textContent='≈ '+widthText(needed);
    const gap=widthText(size.gap);
    one('#cup-note').hidden=!cups.checked;
    one('#gap-note').textContent=stand.checked?t('The layout includes a '+gap+' gap beside the phone stand.','La propuesta deja '+gap+' junto al soporte del teléfono.'):'';
    const invalid=Number.isNaN(available);
    space.setAttribute('aria-invalid',String(invalid));
    output.classList.toggle('tight',invalid||(available!==null&&available<needed));
    if(available===null)output.textContent=t('Enter a width to see how much room is left.','Introduce un ancho para ver cuánto espacio queda libre.');
    else if(invalid)output.textContent=t('Enter a width greater than zero, without units.','Escribe un ancho mayor que cero, sin la unidad.');
    else{
     const delta=available-needed;
     if(Math.abs(delta)<3)output.textContent=t('Very close. Allow a little extra room before deciding.','Queda muy justo. Deja un poco de margen antes de decidir.');
     else if(delta>0)output.textContent=t('About '+widthText(delta)+' of width left.','Te quedan unos '+widthText(delta)+' de ancho libre.');
     else output.textContent=t('Allow about '+widthText(-delta)+' more for this layout.','Esta disposición necesita unos '+widthText(-delta)+' más.');
    }
   }
   function changeUnit(value){
    unit.value=value;
    if(Number.isFinite(available))space.value=format(available,2);
    update();
   }
   space.addEventListener('input',()=>{
    const raw=space.value.trim().replace(',','.');
    available=raw===''?null:/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)&&Number(raw)>0?Number(raw)*factor():NaN;
    update();
   });
   cups.addEventListener('change',update);stand.addEventListener('change',update);
   unit.addEventListener('change',()=>changeUnit(unit.value));
   units.forEach(btn=>btn.addEventListener('click',()=>changeUnit(btn.dataset.unit)));
   update();
  }
  const revealSize=()=>{if(location.hash==='#dimensions'&&one('#dimensions'))one('#dimensions').open=true};
  revealSize();window.addEventListener('hashchange',revealSize);
 }
})();
