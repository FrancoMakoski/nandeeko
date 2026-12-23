import {icon as i} from './icons.mjs';
import {escape} from './layout.mjs';

export const crop=(x,prefix,first=true)=>{
 const root=prefix+'assets/media/'+x.scene;
 return `<picture class="panorama">
  <source type="image/avif" media="(max-width: 700px)" srcset="${root}-tall-sm.avif 680w, ${root}-tall.avif 1024w, ${root}-tall-xl.avif 1440w" sizes="100vw">
  <source media="(max-width: 700px)" srcset="${root}-tall-sm.webp 680w, ${root}-tall.webp 1024w, ${root}-tall-xl.webp 1440w" sizes="100vw">
  <source type="image/avif" srcset="${root}-sm.avif 1280w, ${root}.avif 1920w, ${root}-xl.avif 2880w" sizes="100vw">
  <img src="${root}.webp" srcset="${root}-sm.webp 1280w, ${root}.webp 1920w, ${root}-xl.webp 2880w" sizes="100vw" width="1920" height="817" alt="${escape(x.alt)}" ${first?'fetchpriority="high"':'loading="lazy" decoding="async" fetchpriority="low"'}>
 </picture>`;
};
export function home(ctx){
 const {t,c,prefix,model,rotate,film,card,a,link,live,soon,dollars,img}=ctx;
 const slides=c.map((x,idx)=>`<div class="slide ${x.id}" data-slide="${idx}" aria-roledescription="${t('slide','diapositiva')}" aria-label="${idx+1} / 3" role="group" ${idx?'hidden inert':''}>
   ${crop(x,prefix,idx===0)}
   <div class="hero-copy wrap">
    <div class="hero-titles">
     <p class="eyebrow"><span></span>${x.tag}</p>
     <h2 class="display">${x.head[0]}<br><em>${x.head[1]}</em></h2>
     <p class="lede">${x.lead}</p>
     <div class="actions">${a(x.id,(idx?t('Preview design','Ver diseño'):t('Shop the organizer','Ver organizador'))+i('arrow',20),'btn')}${idx?'':film}</div>
    </div>
   </div>
   <div class="hotspot js">
    <button class="hot-target" type="button" aria-expanded="false" aria-label="${t('Quick look','Vista rápida')} · ${x.name}" aria-controls="tag-${idx}">${i('plus',18)}</button>
    <a class="hot-info" id="tag-${idx}" href="${link(x.id)}"><span><strong>${x.name}</strong><small>${idx?soon:`<span data-price>${dollars}</span>`}</small></span>${i('arrow',18)}</a>
   </div>
   ${idx?rotate(x):model}
  </div>`).join('');
 return `<h1 class="sr">${t('NANDEEKO desk organizers and accessories','Organizadores y accesorios de escritorio NANDEEKO')}</h1>
  <section aria-label="${t('Featured designs','Diseños destacados')}" aria-roledescription="${t('carousel','carrusel')}" class="hero" data-carousel>
   <div class="slides">${slides}</div>
   <div class="hero-tools js">
    <button type="button" class="round" data-step="-1" aria-label="${t('Previous design','Diseño anterior')}">${i('back',20)}</button>
    <button type="button" class="round" data-step="1" aria-label="${t('Next design','Siguiente diseño')}">${i('arrow',20)}</button>
    <span class="meter" aria-hidden="true"><span class="index">01</span><span class="line"><span></span></span>03</span>
   </div>
   <span role="status" class="sr" data-announce></span>
  </section>
  <section class="collection wrap" id="products" aria-labelledby="products-heading">
   <div class="section-top">
    <h2 id="products-heading">${t('The desk collection','La colección de escritorio')}</h2>
    <div class="filters js" role="group" aria-label="${t('Filter by availability','Filtrar por disponibilidad')}">
     <button type="button" data-filter="all" aria-pressed="true">${t('All','Todo')}</button>
     <button type="button" data-filter="now" aria-pressed="false">${live}</button>
     <button type="button" data-filter="next" aria-pressed="false">${soon}</button>
    </div>
   </div>
   <div class="cards">${c.map(card).join('')}</div>
   <span class="sr" role="status" id="filtered"></span>
  </section>
  <section class="workspace wrap" aria-labelledby="workspace-title" data-reveal>
    <div class="compare" style="--pos:42%">
     ${img('after',t('An open workspace with pens in the holders and a phone on its stand.','Un escritorio despejado, con los lápices en sus vasos y el teléfono en el soporte.'))}
     <div class="before-pic">${img('before',t('The same desk with a phone, pencils and a cable spread out.','El mismo escritorio con un teléfono, lápices y un cable sobre la mesa.'))}</div>
     <span class="before-label">${t('Before','Antes')}</span><span class="after-label">${t('After','Después')}</span>
     <div class="handle js">${i('slide',23)}</div>
     <input class="js" type="range" min="0" max="100" value="42" aria-label="${t('Compare before and after','Comparar antes y después')}">
    </div>
    <div class="editorial">
     <div class="eyebrow"><span></span>${t('Desk ideas','Inspiración')}</div>
     <h2 id="workspace-title">${t('Make room <br>for <em>your work.</em>','Más espacio <br>para <em>crear.</em>')}</h2>
     <p>${t('Start with what you use every day. Put the pens on your writing side, give cables a drawer and leave the middle of the desk open.','Empieza por lo que usas a diario. Pon los lápices del lado con el que escribes, guarda los cables en un cajón y deja libre el centro del escritorio.')}</p>
     ${a('ideas',t('Explore desk ideas','Ver ideas para tu escritorio')+i('arrow',19),'underline-link')}
    </div>
  </section>
  <section class="material-strip" data-reveal>
   <div class="wrap"><div class="editorial">
    <p class="eyebrow"><span></span>${t('Inside NANDEEKO','Somos NANDEEKO')}</p>
    <h2>${t('It starts with <br><em>the grain.</em>','Todo empieza <br><em>en la veta.</em>')}</h2>
    <p>${t('The fine lines of bamboo run across the drawer fronts. A small curved opening lets you pull each one out without a handle.','Las líneas del bambú recorren el frente de los cajones. Una abertura curva te permite abrirlos sin tiradores.')}</p>
    ${a('story',t('Our story','Nuestra historia')+i('arrow',18),'underline-link')}
   </div></div>${img('grain',t('Fine horizontal grain and a rounded cutout in bamboo.','Vetas horizontales y abertura redondeada en el bambú.'))}
  </section>
  <section class="help-band wrap" id="contact"><div><h2>${t('Unpacking your organizer?','¿Llegó tu organizador?')}</h2><p>${t('See where the parts are packed and how they fit together.','Descubre dónde están las piezas y cómo se montan.')}</p></div>${a('help',t('Setup & support','Montaje y ayuda')+i('arrow',18),'btn outline','#setup')}</section>`;
}
