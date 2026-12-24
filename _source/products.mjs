import {icon as i} from './icons.mjs';
import {escape} from './layout.mjs';
import {price,footprint} from './catalog.mjs';

export const accordion=(name,body,expanded=false,extra='')=>`<details class="fold" ${extra} ${expanded?'open':''}><summary>${name}${i('plus',18)}</summary><div class="fold-body">${body}</div></details>`;
function planner({t,es,close}){
 return `<dialog class="media-dialog planner" id="fit" aria-labelledby="fit-title" data-measures="${escape(JSON.stringify(footprint))}">
  <div class="panel-head"><h2 id="fit-title">${t('How much space do I need?','¿Cuánto espacio necesito?')}</h2>${close}</div>
  <div class="fit-demo">
   <div class="elevation" aria-hidden="true">
    <i class="piece stand"></i><i class="piece drawers"></i><i class="piece holders"></i>
   </div>
   <div class="dimension-line"><b id="total-width"></b></div>
  </div>
  <div class="fit-settings">
   <div class="options" role="group" aria-label="${t('Include accessories','Incluir accesorios')}">
    <label><input id="include-cups" type="checkbox" checked>${t('Pen holders','Portalápices')}</label>
    <label><input id="include-stand" type="checkbox" checked>${t('Phone stand','Soporte para teléfono')}</label>
   </div>
   <div class="width-field">
    <label for="free-space">${t('Available width on your desk','Ancho libre en tu escritorio')}</label>
    <div><input id="free-space" type="text" inputmode="decimal" autocomplete="off" maxlength="8" aria-describedby="difference" placeholder="${t('Optional','Opcional')}">
     <select id="fit-unit" aria-label="${t('Units','Unidades')}"><option value="in" ${es?'':'selected'}>in</option><option value="cm" ${es?'selected':''}>cm</option></select></div>
   </div>
   <p role="status" id="difference"></p>
   <p class="fit-note">${t('Approximate width.','Ancho aproximado.')} <span id="cup-note">${t('Both pen holders sit on the same side.','Ambos portalápices van del mismo lado.')}</span>
    <span id="gap-note"></span> ${t('Allow space in front to open the drawers.','Deja espacio delante para abrir los cajones.')}</p>
  </div>
 </dialog>`;
}
function sizeTable({t,es,p}){
 const options=[['in',t('Inches','Pulgadas')],['cm',t('Centimeters','Centímetros')]];
 const labels=[t('Width','Ancho'),t('Depth','Fondo'),t('Height','Alto')];
 const decimal=new Intl.NumberFormat(es?'es-ES':'en-US',{maximumFractionDigits:1});
 const selector=`<div role="group" class="units js" aria-label="${t('Units','Unidades')}">${options.map(([unit,name],k)=>`<button type="button" aria-label="${unit} · ${name}" data-unit="${unit}" aria-pressed="${!!k===es}">${unit}</button>`).join('')}</div>`;
 const measure=(mm,j)=>{
  const inch=decimal.format(mm/25.4)+' in',cm=decimal.format(mm/10)+' cm';
  return `<div><dt>${labels[j]}</dt><dd data-in="${inch}" data-cm="${cm}">${es?cm:inch}</dd></div>`;
 };
 const specs=p.measures.map(([title,...sizes],j)=>`<div class="unit-head"><strong>${title}</strong>${j?'':selector}</div>
  <dl aria-live="polite" aria-label="${title}" class="measure-data">${sizes.map(measure).join('')}</dl>`).join('');
 const note=p.live?`<p>${t('Approximate outside measurements of the drawer unit only. Leave extra space for the holders, the phone stand and the drawers to open.','Medidas exteriores aproximadas de la cajonera. Reserva espacio adicional para los portalápices, el soporte y la apertura de los cajones.')}</p>
  <button class="text-btn fit-trigger js" data-open="fit" type="button">${i('ruler',20)}${t('Check your desk space','Calcula el espacio necesario')}${i('arrow',17)}</button>`:
  `<p>${t('Approximate outside dimensions of each piece in the current design. Leave room in front to open the drawers. Folders and stationery are shown for scale.','Medidas exteriores aproximadas de cada pieza del prototipo. Deja espacio delante para abrir los cajones. Las carpetas y los útiles se muestran como referencia de tamaño.')}</p>`;
 return `<div class="measurements">${specs}${note}</div>`;
}
function information(ctx){
 const {t,p,a,manual,film}=ctx;
 if(p.live)return [
  accordion(t('Dimensions','Medidas'),sizeTable(ctx),true,'id="dimensions"'),
  accordion(t('What’s included','Qué incluye'),`<ul>${[
   t('One bamboo organizer with two sliding drawers','Una cajonera de bambú con dos cajones deslizantes'),
   t('Two detachable magnetic pen holders','Dos portalápices magnéticos desmontables'),
   t('One two-piece bamboo phone stand','Un soporte de bambú de dos piezas para el teléfono'),
   t('Spare adhesive covers for the magnets','Adhesivos de repuesto para cubrir los imanes')
  ].map(text=>`<li>${text}</li>`).join('')}</ul><p>${t('Phone, stationery and decorative items are for illustration only.','El teléfono, los útiles y los objetos decorativos no están incluidos.')}</p>`),
  accordion(t('Setup & instructions','Montaje e instrucciones'),`<p>${t('Open both drawers to find the accessories. The holders attach with magnets. The spare stickers are only for covering exposed magnets inside.','Abre ambos cajones para encontrar los accesorios. Los portalápices se sujetan con imanes. Usa los adhesivos de repuesto solo para cubrir imanes expuestos en el interior.')}</p><div class="inline-actions">${film}${manual}</div>${a('help',t('All setup instructions','Ver todas las instrucciones')+i('arrow',17),'text-btn','#setup')}`),
  accordion(t('Shipping & returns','Envíos y devoluciones'),`<p>${t('The purchase takes place on Amazon US. Check the listing for current delivery estimates, pricing and return options for your address.','La compra se realiza en Amazon EE. UU. En la ficha puedes consultar el precio, los plazos de entrega y las opciones de devolución para tu dirección.')}</p>${a('help',t('Order help','Ayuda con pedidos')+i('arrow',16),'text-btn','#questions')}`)
 ].join('');
 const overview=p.measures?accordion(t('Prototype dimensions','Medidas del prototipo'),sizeTable(ctx),true,'id="dimensions"'):
  accordion(t('Design details','Detalles del diseño'),p.id==='headphones'
  ?`<ul><li>${t('Walnut base with a shallow accessory tray','Base de nogal con bandeja para accesorios')}</li><li>${t('Black aluminum upright with an open center','Columna de aluminio negro con apertura central')}</li><li>${t('Curved wooden rest with a felt lining','Cuna de madera curva con fieltro')}</li></ul><p>${t('Headphones and adapter shown for scale.','Los auriculares y el adaptador se muestran como referencia de tamaño.')}</p>`
  :`<ul><li>${t('Five spaces between graduated bamboo dividers','Cinco espacios entre paneles escalonados de bambú')}</li><li>${t('Openings on both sides for your own cables','Salidas a ambos lados para tus propios cables')}</li><li>${t('No electronics or built-in charging','Sin electrónica ni carga integrada')}</li></ul><p>${t('Devices and cables shown for illustration. Final fit is still being evaluated.','Los cables y dispositivos se muestran a modo de ejemplo. Aún se están evaluando los tamaños compatibles.')}</p>`,true);
 return overview+accordion(t('When will it be available?','¿Cuándo estará disponible?'),`<p>${t('We’re working on this design. There is no confirmed release date or price, and we are not taking preorders.','Estamos trabajando en este diseño. Todavía no hay precio ni fecha de lanzamiento confirmados y no aceptamos reservas.')}</p>`);
}
function gallery({t,p,img,imageSet,prefix,close,model,rotate}){
 const controls=`<button type="button" class="round prev js" data-gallery-step="-1" aria-label="${t('Previous photo','Foto anterior')}">${i('back',20)}</button>
   <button type="button" class="round next js" data-gallery-step="1" aria-label="${t('Next photo','Foto siguiente')}">${i('arrow',20)}</button>`;
 return `<div id="gallery" aria-label="${t('Product photos','Fotos del producto')}" role="region">
   <div class="gallery-stage">
    ${img(p.gallery[0][0],p.gallery[0][1],'id="main-shot"','(max-width: 860px) 96vw, 55vw',true)}
    <button class="zoom-opener icon-btn js" type="button" data-open="zoom" aria-label="${t('Enlarge photo','Ampliar foto')}">${i('expand',19)}</button>
    ${controls}${p.live?model:rotate(p)}
   </div>
   <div class="thumbs">${p.gallery.map(([k,desc],idx)=>`<a href="${prefix}assets/media/${k}.webp" data-thumb="${idx}" data-srcset="${imageSet(k)}" aria-label="${idx+1}. ${escape(desc)}" ${idx?'':'aria-current="true"'}><img alt="" src="${prefix}assets/media/${k}-sm.webp" width="100" height="80"></a>`).join('')}</div>
   <p role="status" class="sr" id="gallery-note"></p>
   <dialog id="zoom" class="zoom" aria-label="${t('Enlarged product images','Imágenes ampliadas')}">${close}<div class="zoom-frame"><img alt="" id="zoom-image"></div>${controls}<span class="zoom-count" aria-live="polite"></span></dialog>
 </div>`;
}
export function product(ctx){
 const {t,c,p,a,navi,label,dollars,buy,card,img,savedBtn}=ctx;
 const date=new Intl.DateTimeFormat(t('en-US','es-US'),{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(price.date+'T00:00:00Z'));
 const availability=p.live?`<div class="prices"><span class="detail-price" data-price>${dollars}</span><span>${t('Amazon US','Amazon EE. UU.')}</span></div>
  <div class="product-actions">${buy(p)}${savedBtn(p)}</div>
  <p class="fine"><span data-price>${t('Price checked','Precio consultado el')} <time datetime="${price.date}">${date}</time>. </span>${t('Current price and delivery at Amazon checkout.','Confirma precio y entrega en Amazon antes de pagar.')}</p>`
  :`<div class="prototype"><h2>${t('Design preview','Vista previa del diseño')}</h2><p>${t('This product is in development and unavailable for purchase. The final design may change.','Este producto está en desarrollo y todavía no está a la venta. El diseño final puede cambiar.')}</p></div>
  <div class="product-actions">${a('home',t('See the full collection','Ver la colección')+i('arrow',18),'btn outline','#products')}${savedBtn(p)}</div>`;
 return `<div class="wrap">${navi(p.name)}
  <section class="product-layout">${gallery(ctx)}
    <div class="product-text">
     ${label(p)}
     <h1>${p.name}</h1>
     <p class="finish"><span class="sample ${p.id}"></span>${p.finish}</p>
     <p class="desc">${p.desc}</p>
     ${availability}
     <div class="folds">${information(ctx)}</div>
    </div>
  </section>
  ${p.live?planner(ctx):''}
  <section class="feature-list" data-reveal><h2>${t('A closer look','De cerca')}</h2>
   <div class="cards ${p.live?'':'pair'}">${p.features.map(([key,title,copy,alt=title])=>`<article class="feature"${key==='charging'?' id="charging"':''}>${img(key,alt,'',p.live?'(max-width: 700px) 90vw, 31vw':'(max-width: 700px) 90vw, 46vw')}<h3>${title}</h3><p>${copy}</p></article>`).join('')}</div>
  </section>
  <section class="related" data-reveal><h2>${t('More from the collection','También en la colección')}</h2>
   <div class="cards">${c.filter(x=>x.id!==p.id).map(card).join('')}</div>
  </section>
 </div>`;
}
