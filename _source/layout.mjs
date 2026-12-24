import {readFileSync} from 'node:fs';
import {catalog,paths,price,origin,support} from './catalog.mjs';
import {amazonLink} from './amazon.mjs';
import {icon as i} from './icons.mjs';
const vtt=code=>'data:text/vtt;charset=utf-8;base64,'+readFileSync(new URL('../assets/guides/setup-'+code+'.vtt',import.meta.url)).toString('base64');
export const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function context(id,locale){
 const es=locale==='es', t=(en,esText)=>es?esText:en;
 const c=catalog(t),p=c.find(p=>p.id===id);
 const prefix=id==='404'?'/':es?'../':'';
 const link=(key,hash='')=>(key===id&&hash?'':prefix+paths[key][Number(es)])+hash;
 const url=(key,other=es)=>origin+'/'+paths[key][Number(other)].replace(/index\.html$/,'');
 const a=(key,txt,cls='',hash='')=>`<a href="${link(key,hash)}" class="${cls}">${txt}</a>`;
 const imageSet=key=>{
  const src=prefix+'assets/media/'+key;
  const wide=key==='office'?2400:['writing','small','screen','before','after','charging'].includes(key)?1920:['organizer','open','left','pencils','inside','phone','grain','duo','folders','sorter','stationery','flatpack','letterdesk'].includes(key)?2048:1440;
  return [src+'-sm.webp 660w',...(wide>1440?[src+'-md.webp 1180w']:[]),src+'.webp '+wide+'w'].join(', ');
 };
 const img=(key,alt,props='',sizes='(max-width: 720px) 94vw, 46vw',now=false)=>{
  const src=prefix+'assets/media/'+key;
  const square=['writing','small','screen','walnut','evening'].includes(key);
  const ratio=square?[1,1]:['setup','office'].includes(key)?[16,9]:[5,4];
  return `<img ${props} src="${src}.webp" ${key==='setup'?'':`srcset="${imageSet(key)}" sizes="${sizes}"`} width="${ratio[0]*100}" height="${ratio[1]*100}" alt="${escape(alt)}" ${now?'fetchpriority="high"':'loading="lazy" decoding="async"'}>`;
 };
 const live=t('Available now','Disponible'),soon=t('In development','En desarrollo');
 const dollars=t('$'+price.amount,'US$'+price.amount.replace('.',','));
 const buy=(item,cls='btn buy')=>{
  const text=t('Shop on Amazon','Comprar en Amazon');
  return `<a href="${escape(amazonLink(id,locale,item))}" class="${cls}" data-amazon="${item.id}" aria-label="${text} · ${escape(item.name)}" target="_blank" rel="noopener noreferrer">${text} ${i('external',cls==='btn buy'?18:15)}</a>`;
 };
 const brand=`<a class="brand" href="${link('home')}" aria-label="NANDEEKO · ${t('Home','Inicio')}"><img width="1865" height="193" src="${prefix}assets/nandeeko-logo.png" alt="NANDEEKO"></a>`;
 const savedBtn=(x,cls='')=>`<button type="button" class="save icon-btn ${cls} js" data-save="${x.id}" data-title="${escape(x.name)}" aria-label="${t('Save','Guardar')} ${x.name}" aria-pressed="false">${i('heart',21)}</button>`;
 const label=x=>`<span class="status ${x.live?'live':''}">${x.live?live:soon}</span>`;
 const compact=(x,withSave=false)=>`<div class="small-product" data-row="${x.id}" data-tags="${escape(x.search)}">
    <a href="${link(x.id)}">${img(x.id,'','','84px')}<span><b>${x.name}</b><small>${x.live?x.finish+'<span data-price> · '+dollars+'</span>':soon}</small></span>${withSave?'':i('next',16)}</a>${withSave?savedBtn(x):''}
   </div>`;
 const close=`<button type="button" class="icon-btn close" data-dismiss aria-label="${t('Close','Cerrar')}">${i('close',23)}</button>`;
 const menuLinks=[['ideas',t('Desk ideas','Inspiración')],['story',t('Our story','Nuestra historia')],['help',t('Support','Ayuda')]];
 const navLinks=menuLinks.map(([key,text])=>`<a href="${link(key)}" ${key===id?'aria-current="page"':''}>${text}</a>`).join('');
 const shop=t('Shop','Productos'),all=t('All products','Ver todos los productos'),help=t('Support','Ayuda'),contact=t('Contact','Contacto');
 const language=t('Language','Idioma');
 const langs=['en','es'].map((l,idx)=>`<a lang="${l}" hreflang="${l}" href="${prefix+paths[id==='404'?'home':id][idx]}" ${locale===l?'aria-current="true"':''}>${idx?'Español':'English'}${locale===l?i('tick',16):''}</a>`).join('');
 const header=`<a class="skip" href="#main" tabindex="0">${t('Skip to content','Ir al contenido')}</a>
 <header class="mast">
 <div class="mast-inner wrap">
  <button class="mobile-nav icon-btn js" type="button" data-open="navigation" aria-label="${t('Open menu','Abrir menú')}">${i('menu',24)}</button>
  ${brand}
  <nav class="major" aria-label="${t('Main','Principal')}">
   <details class="drop shop-drop"><summary>${shop} ${i('down',15)}</summary>
    <div class="shop-panel panel">
     ${a('home',all+i('arrow',18),'panel-link','#products')}
     ${c.map(x=>compact(x)).join('')}
    </div>
   </details>${navLinks}
  </nav>
  <div class="utilities">
   <button type="button" class="icon-btn js" data-open="search" aria-label="${t('Search','Buscar')}">${i('search',23)}</button>
   <button type="button" class="icon-btn js favorites" data-open="saved" aria-label="${t('Saved products','Favoritos')}">${i('heart',22)}<span class="count" hidden>0</span></button>
   <details class="drop lang-drop"><summary aria-label="${locale.toUpperCase()} · ${language}">${i('globe',20)} ${locale.toUpperCase()} ${i('down',13)}</summary><div class="panel langs">${langs}</div></details>
  </div>
 </div>
 </header>
 <noscript><nav class="wrap plain-menu">${a('home',shop,'','#products')}${navLinks}${langs}</nav></noscript>`;
 const panel=(name,title,content)=>`<dialog class="drawer" id="${name}" aria-labelledby="${name}-heading">
  <div class="panel-head"><h2 id="${name}-heading">${title}</h2>${close}</div>
  <div class="panel-body">${content}</div>
 </dialog>`;
 const searchLinks=[[ 'help','#setup',t('Setup video & manual','Video y manual de montaje'),'manual video instructions videos tutorial how guide setup montaje guia pdf assembly instrucciones ayuda'],
   ['organizer','#dimensions',t('Organizer dimensions','Medidas del organizador'),'size dimensions medidas tamaño inches cm alto wide ancho width deep drawer cajones'],
   ['help','#contact',t('Contact us','Contáctanos'),'help email mail returns support contacto ayuda pedido devolución envío envios shipping orders'],
   ['ideas','',t('Desk ideas','Ideas para tu escritorio'),'ideas inspiration inspiración trabajo workspace writing laptop oficina']];
 const browse=a('home',t('Explore the collection','Explorar la colección')+i('arrow',18),'btn','#products');
 const dialogs= [
  panel('navigation',t('Menu','Menú'),`<nav class="mobile-links">${a('home',all+i('arrow',18),'','#products')}${c.map(x=>compact(x)).join('')}${navLinks}</nav><div class="mobile-langs langs">${langs}</div>`),
  panel('search',t('Search','Buscar'),`<label class="searchbox">${i('search',21)}<input type="search" id="query" aria-label="${t('Search products and help','Buscar productos y ayuda')}" placeholder="${t('Search products and help','Buscar productos y ayuda')}" autocomplete="off"></label>
   <div role="status" id="matches" class="secondary"></div><div class="results">${c.map(x=>compact(x)).join('')}
   ${searchLinks.map(([key,hash,text,tags])=>`<a class="result-link" href="${link(key,hash)}" data-tags="${tags}">${text}${i('arrow',18)}</a>`).join('')}</div>
   <div id="no-results" hidden><p>${t('Try “bamboo”, “headphones” or “setup”.','Prueba con “bambú”, “auriculares” o “montaje”.')}</p>${browse}</div>`),
  panel('saved',t('Saved products','Favoritos'),`<div class="saved-list">${c.map(x=>compact(x,true)).join('')}</div>
   <div id="empty" class="empty"><span>${i('heart',33)}</span><h3>${t('Save a favorite','Guarda tus favoritos')}</h3><p>${t('Tap the heart on a product to find it here later.','Toca el corazón de un producto para encontrarlo aquí después.')}</p>${browse}</div>
   <p class="secondary storage-note">${t('Saved in this browser only.','Se guardan solo en este navegador.')}</p>`)
 ].join('');
 const footer=`<footer id="footer"><div class="wrap">
  <div class="foot-grid">
   <div class="foot-intro">${brand}<p>${t('Desk essentials in bamboo and walnut.','Accesorios de escritorio en bambú y nogal.')}</p></div>
   <div><h2>${shop}</h2>${c.map(x=>a(x.id,x.name)).join('')}</div>
   <div><h2>${t('Explore','Explorar')}</h2>${navLinks}${a('help',t('Setup guide','Guía de montaje'),'','#setup')}</div>
   <div id="sourcing"><h2>${contact}</h2><a href="mailto:${support}">${support} ${i('external',15)}</a>${a('help',t('Product & order help','Productos y pedidos'),'','#questions')}<a href="mailto:${support}?subject=NANDEEKO%20%7C%20Business">${t('Business inquiries','Consultas comerciales')} ${i('external',15)}</a></div>
  </div>
  <div class="foot-base"><span>© ${new Date().getFullYear()} NANDEEKO</span>${a('privacy',t('Privacy','Privacidad'))}<a href="#top" class="to-top">${t('Back to top','Volver arriba')} ${i('up',17)}</a></div>
 </div></footer>`;
 const navi=(txt)=>`<nav aria-label="${t('Breadcrumbs','Ubicación')}" class="crumbs">${a('home',t('Home','Inicio'))} ${i('next',13)} ${p?a('home',t('Collection','Colección'),'','#products')+i('next',13):''} <span aria-current="page">${txt}</span></nav>`;
 const cardSizes=id==='home'?'(max-width: 459px) 91vw, (max-width: 860px) 45vw, 29vw':'(max-width: 700px) 90vw, 31vw';
 const card=(x)=>`<article class="card" data-availability="${x.live?'now':'next'}">
   <div class="card-media">
    ${img(x.id,x.gallery[0][1],'class="still"',cardSizes)}
    ${img(x.gallery[1][0],'','class="hover-shot"',cardSizes)}
    ${label(x)}${savedBtn(x)}
   </div>
   <div class="card-info"><div><h3>${a(x.id,x.name,'card-link')}</h3><p>${x.finish}</p></div>
    ${x.live?`<span class="price" data-price>${dollars}</span>`:`<span class="forward">${i('arrow',21)}</span>`}
   </div>
   ${x.live?buy(x,'btn card-buy'):''}
  </article>`;
 const film=`<button class="text-btn js" type="button" data-open="film"><span class="play">${i('play',16)}</span> ${t('Watch setup','Ver montaje')}</button>`;
 const model=`<button type="button" class="model-open js" data-open="model">${i('cube',19)}${t('View in 3D','Ver en 3D')}</button>`;
 const rotate=x=>`<button type="button" class="model-open js" data-open="spin" data-video="${prefix}assets/studio/${x.id}-360.mp4" data-product="${escape(x.name)}" data-still="${prefix}assets/media/${x.id}.webp" data-target="${link(x.id,'#gallery')}">${i('pan',20)}${t('View in 360°','Ver en 360°')}</button>`;
 const turntable=`<dialog class="media-dialog turntable" id="spin" aria-labelledby="turn-title">
  <div class="panel-head"><h2 id="turn-title">360°</h2>${close}</div>
  <div class="spin-stage">
    <video id="turn-video" muted playsinline loop preload="none" width="1080" height="864" disablepictureinpicture aria-hidden="true"></video>
    <div class="spin-hint">${i('slide',20)}${t('Drag to rotate','Arrastra para girar')}</div>
  </div>
  <div class="spin-control">
    <button class="icon-btn spin-toggle" type="button" aria-label="${t('Play rotation','Iniciar giro')}">${i('play',18)}${i('pause',18)}</button>
    <button class="icon-btn" type="button" data-spin="-1" aria-label="${t('Rotate left','Girar a la izquierda')}">${i('back',20)}</button>
    <input type="range" min="0" max="119" step="1" value="0" id="turn-position" aria-label="${t('Viewing angle','Ángulo de visión')}">
    <button class="icon-btn" type="button" data-spin="1" aria-label="${t('Rotate right','Girar a la derecha')}">${i('arrow',20)}</button>
    <span class="turn-value" aria-hidden="true">0°</span>
  </div>
  <p class="turn-error" hidden>${t('This device can’t play the rotation.','El dispositivo no puede reproducir el giro.')} <a class="inline-link" href="${link('home','#products')}">${t('View photos','Ver fotos')}</a></p>
  <p class="turn-note">${t('Design in development. Not yet for sale.','Diseño en desarrollo. Todavía no está a la venta.')}</p>
 </dialog>`;
 const manual=`<a class="text-btn" href="${prefix}assets/guides/setup-${locale}.pdf" target="_blank" rel="noopener">${i('download',19)} ${t('Setup guide (PDF)','Guía de montaje (PDF)')}</a>`;
 const vid=`<video controls playsinline preload="none" ${id==='help'?'poster':'data-poster'}="${prefix}assets/media/setup.webp" aria-label="${t('Bamboo organizer setup','Montaje del organizador de bambú')}">
   <source src="${prefix}assets/guides/setup.mp4" type="video/mp4">
   <track label="English" kind="captions" srclang="en" src="${vtt('en')}">
   <track label="Español" kind="subtitles" srclang="es" src="${vtt('es')}" ${es?'default':''}>
   <a href="${prefix}assets/guides/setup.mp4">${t('Download video','Descargar video')}</a></video>`;
 const mediaDialogs=`<dialog class="media-dialog film" id="film" aria-labelledby="film-title"><div class="panel-head"><h2 id="film-title">${t('Bamboo organizer setup','Montaje del organizador')}</h2>${close}</div>
  ${vid}<div class="bottom-actions">${manual}${a('help',t('Step-by-step guide','Guía paso a paso')+i('arrow',17),'text-btn','#setup')}</div></dialog>
  <dialog class="media-dialog" id="model" aria-labelledby="model-title" data-source="${prefix}assets/studio/viewer.js">
   <div class="panel-head"><h2 id="model-title">${c[0].name} · 3D</h2>${close}</div>
   <div class="studio"><p role="status">${t('Loading the 3D model…','Cargando el modelo 3D…')}</p>
    <div class="model-fallback" hidden>${img('open',c[0].gallery[1][1])}<p>${t('3D is unavailable on this device. Explore the product photos instead.','El visor 3D no está disponible en este dispositivo. Puedes ver las fotos del producto.')}</p>${a('organizer',t('View photos','Ver fotos'),'text-btn','#gallery')}</div>
   </div>
   <div class="model-tools" hidden><div class="rotate-tools">
    <button class="icon-btn" type="button" data-action="rotateL" aria-label="${t('Rotate left','Girar a la izquierda')}">${i('back',19)}</button>
    <span>${t('Drag to rotate','Arrastra para girar')}</span>
    <button class="icon-btn" type="button" data-action="rotateR" aria-label="${t('Rotate right','Girar a la derecha')}">${i('arrow',19)}</button>
    <button class="icon-btn" type="button" data-action="zoomOut" aria-label="${t('Zoom out','Alejar')}">${i('minus',18)}</button>
    <button class="icon-btn" type="button" data-action="zoomIn" aria-label="${t('Zoom in','Acercar')}">${i('plus',18)}</button>
    <button class="icon-btn" type="button" data-action="reset" aria-label="${t('Reset view','Restablecer vista')}">${i('reset',18)}</button>
   </div>
   <div class="component-tools">
    <button data-action="top" aria-pressed="false">${t('Top drawer','Cajón superior')}</button>
    <button data-action="bottom" aria-pressed="false">${t('Bottom drawer','Cajón inferior')}</button>
    <button data-action="swap" aria-pressed="false">${t('Switch sides','Cambiar de lado')}</button>
   </div></div></dialog>`;
 return {id,es,locale,c,p,t,link,url,prefix,a,img,imageSet,live,soon,dollars,buy,brand,savedBtn,label,close,navLinks,menuLinks,header,dialogs,footer,navi,card,film,model,rotate,turntable,manual,vid,mediaDialogs,help,contact,browse};
}
