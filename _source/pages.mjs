import {icon as i} from './icons.mjs';
import {support} from './catalog.mjs';
import {accordion} from './products.mjs';

export function ideas(ctx){
 const {t,c,a,img,navi,link,live,soon,dollars}=ctx;
 const title=t('Desk ideas','Ideas para tu escritorio');
 // Solo se señalan los productos que aparecen en la imagen del escritorio.
 const pictured=['headphones','rack','organizer'].map(id=>c.find(item=>item.id===id));
 const captions={
  writing:t('An open notebook in front of the laptop, with the bamboo drawers and pen holders to the right.','Cuaderno abierto frente al portátil, con la cajonera de bambú y los portalápices a la derecha.'),
  screen:t('A phone to the left of the monitor and a bamboo organizer on the right leave the keyboard area clear.','Teléfono a la izquierda del monitor y organizador de bambú a la derecha, con el espacio del teclado despejado.'),
  small:t('An open notebook next to a closed laptop, with the phone stand set apart from the drawers.','Cuaderno abierto junto al portátil cerrado, con el soporte del teléfono separado de la cajonera.')
 };
 const uses=[
  ['writing',t('Keep the writing side clear','Deja espacio para escribir'),t('Put the drawer unit in the back corner of your desk. Attach both pen holders on the side closest to your writing hand, then give your open notebook the space in front of you.','Coloca la cajonera en una esquina del fondo. Fija los dos portalápices del lado de tu mano dominante y reserva el frente para abrir el cuaderno.')],
  ['screen',t('Give the screen some space','Despeja el espacio frente a la pantalla'),t('Leave the area between your keyboard and monitor free. Move small cables into a drawer and set the phone stand to one side so a notification won’t cover what you’re reading.','Despeja el área entre el teclado y el monitor. Guarda los cables pequeños en un cajón y coloca el teléfono a un lado para que no tape lo que estás leyendo.')],
  ['small',t('Make a small desk do double duty','Aprovecha un escritorio pequeño'),t('Switch from computer to paper by keeping chargers and pens together at the back. The separate phone stand can move with you when you change seats.','Guarda cargadores y lápices en un solo sitio al fondo para pasar de la computadora al papel. Puedes mover el soporte independiente cuando cambies de asiento.')]
 ];
 return `<div class="wrap">${navi(title)}
  <div class="page-heading"><h1>${t('A desk to <em>make yours.</em>','Un escritorio <em>a tu manera.</em>')}</h1>
   <p>${t('Explore the pieces in this workspace. The headphone and device stands are design previews.','Explora las piezas de este escritorio. Los soportes para auriculares y dispositivos siguen en desarrollo.')}</p>
  </div>
  <div class="lookbook">
   ${img('office',t('AirPods Max on the walnut stand, a tablet in the bamboo rack and a charging phone next to the desk organizer.','AirPods Max en el soporte de nogal, una tableta en el soporte de bambú y el teléfono cargando junto al organizador.'),'','94vw',true)}
   ${pictured.map((x,j)=>`<div class="hotspot js spot-${x.id}"><button type="button" class="hot-target" aria-label="${x.name}" aria-controls="spot-${j}" aria-expanded="false">${i('plus',18)}</button>
    <a class="hot-info" href="${link(x.id)}" id="spot-${j}"><span><strong>${x.name}</strong><small>${x.live?`<span class="available-label">${live}</span>`:soon}</small></span>${i('arrow',18)}</a></div>`).join('')}
  </div>
  <div class="lookbook-list">${pictured.map(x=>a(x.id,`${img(x.id,'','','90px')}<span>${x.name}<small>${x.live?`<span class="available-label">${live}</span>`:soon}</small></span>${i('next',16)}`,'idea-link')).join('')}</div>
  <details class="scene-credit">
   <summary>${t('Scene credits','Créditos de la escena')}${i('down',16)}</summary>
   <p>${t('Headphones and devices are shown for scale and are not included.','Los auriculares y dispositivos sirven de referencia para apreciar el tamaño y no se incluyen.')} ${t('The','El modelo')} <a href="https://sketchfab.com/3d-models/airpod-max-c8e1ae5e992844fc82bcf9be3038c7cf" rel="external noopener noreferrer">Airpod MAX</a> ${t('model by','de')} nuokenuoke (lyf890428) ${t('is licensed under','se distribuye bajo la licencia')} <a href="https://creativecommons.org/licenses/by/4.0/" rel="license noopener noreferrer">CC BY 4.0</a>. ${t('We adjusted the scale, headband fit and materials.','Adaptamos la escala, el apoyo de la diadema y los materiales.')}</p>
   <p>${t('The phone and laptop show','En las pantallas del teléfono y del portátil se ve')} <em>Yosemite</em>, ${t('photographed by Nils Rasmusson on Unsplash.','una fotografía de Nils Rasmusson publicada en Unsplash.')}</p>
  </details>
  <section class="feature-list" data-reveal><h2>${t('Three ways to make space','Tres maneras de ganar espacio')}</h2>
   <div class="cards">${uses.map(([key,name,detail])=>`<article class="feature idea">${img(key,captions[key],'','(max-width: 700px) 90vw, 31vw')}<h3>${name}</h3><p>${detail}</p></article>`).join('')}</div>
   <div class="center-action">${a('organizer',t('Explore the organizer','Ver el organizador')+i('arrow',18),'btn')}</div>
  </section>
 </div>`;
}

export function story(ctx){
 const {t,a,img,navi,browse}=ctx;
 return `<div class="wrap">${navi(t('Our story','Nuestra historia'))}
  <section class="story-intro">
   <div class="editorial">
    <p class="eyebrow"><span></span>${t('Our story','Nuestra historia')}</p>
    <h1>${t('A little room <em>to work.</em>','Un poco de espacio <em>para trabajar.</em>')}</h1>
    <p>${t('An open notebook, a phone and a cup of pens can fill a small desk before the work even begins. At NANDEEKO, that’s the problem we design around.','Un cuaderno abierto, un teléfono y un vaso de lápices pueden ocupar toda la mesa antes de empezar a trabajar. En NANDEEKO diseñamos para resolver ese problema.')}</p>
   </div>
   ${img('writing',t('A tidy bamboo organizer beside a silver laptop.','Organizador de bambú junto a una portátil.'),'','(max-width:720px) 94vw, 48vw',true)}
  </section>
  <section class="story-chapter" data-reveal>
    ${img('pencils',t('The end grain above two bamboo pen holders.','Detalle de la veta sobre dos portalápices de bambú.'))}
    <div class="editorial"><h2>${t('Small choices, <em>made visible.</em>','Detalles <em>que se notan.</em>')}</h2>
    <p>${t('A curved opening on each drawer takes the place of a handle. Two separate pen holders move from one side to the other. The phone stand sits wherever you want it, even on a different table.','Una abertura curva en cada cajón sustituye al tirador. Los dos portalápices se pueden pasar de un lado al otro. El soporte del teléfono cabe donde lo necesites, incluso en otra mesa.')}</p>
    ${a('organizer',t('See the bamboo organizer','Conoce el organizador')+i('arrow',18),'underline-link')}</div>
  </section>
  <section class="story-chapter reversed" data-reveal>
    ${img('walnut',t('The rounded walnut cradle of the headphone stand design.','Cuna de nogal del diseño para auriculares.'))}
    <div class="editorial"><h2>${t('On the <em>drawing board.</em>','En la <em>mesa de diseño.</em>')}</h2>
    <p>${t('Where do the headphones go after the last call? How can several devices share a corner? We’re exploring both questions in walnut and bamboo. The concept images show our current designs. Details may change before release.','¿Dónde dejar los auriculares después de una llamada? ¿Cómo compartir una esquina entre varios dispositivos? Estamos explorando ambas preguntas con nogal y bambú. Los diseños en desarrollo pueden cambiar.')}</p>
    ${browse}</div>
  </section>
 </div>`;
}

export function helpPage(ctx){
 const {t,c,a,navi,vid,manual,buy}=ctx;
 const steps=[
  [t('Open both drawers','Abre los dos cajones'),t('Take the two pen holders out of the bottom drawer. Look in the top drawer for the back panel, base and spare stickers.','En el cajón inferior están los dos portalápices. Busca el respaldo, la base y los adhesivos de repuesto en el superior.')],
  [t('Attach the pen holders','Coloca los portalápices'),t('Set the holders against either side of the drawer unit, with the bottom edges aligned. The magnets hold them in place. Pull straight away to move them.','Apoya los portalápices contra el costado que prefieras y alinea los bordes inferiores. Los imanes los mantienen sujetos. Tira hacia afuera para cambiarlos de lugar.')],
  [t('Set the phone angle','Elige la inclinación'),t('Turn the wide end of the base toward you. Slide its narrow end through the lower slot for a more upright angle or the upper slot for more tilt. Remove the phone and base before switching.','Orienta el extremo ancho de la base hacia ti. Pasa el estrecho por la ranura inferior para una posición más vertical o por la superior para inclinar más el teléfono. Retira el teléfono y la base antes de cambiar de ranura.')]
 ];
 const faqs=[
  [t('What are the round stickers for?','¿Para qué sirven los adhesivos redondos?'),t('They’re spare covers for exposed magnets inside the drawer unit or pen holders. You don’t need them to attach the holders.','Son repuestos para cubrir imanes expuestos en el interior de la cajonera o de los portalápices. Los portalápices se sujetan con imanes.')],
  [t('How big is the organizer?','¿Cuánto mide el organizador?'),t('The drawer unit is about 9.6 in wide, 6.1 in deep and 5.2 in tall. Allow extra space for the holders and phone stand.','La cajonera mide aproximadamente 24,5 cm de ancho, 15,5 cm de fondo y 13,3 cm de alto. Deja espacio adicional para los portalápices y el soporte.')+' '+a('organizer',t('View dimensions','Ver medidas'),'inline-link','#dimensions')],
  [t('Where can I buy NANDEEKO products?','¿Dónde puedo comprar productos NANDEEKO?'),t('Our bamboo desk organizer is available on Amazon US. The other designs are still in development.','El organizador de escritorio de bambú está disponible en Amazon EE. UU. Los demás diseños siguen en desarrollo.')+' '+buy(c.find(x=>x.id==='organizer'),'inline-link')],
  [t('How do I track or return an order?','¿Cómo hago el seguimiento o la devolución?'),t('Open Your Orders on Amazon, select your NANDEEKO order and review the delivery or return options shown for that purchase.','Abre Mis pedidos en Amazon, selecciona tu pedido de NANDEEKO y consulta las opciones de entrega o devolución disponibles para esa compra.')+` <a class="inline-link" target="_blank" rel="noopener noreferrer" href="https://www.amazon.com/gp/your-account/order-history">${t('Your Orders','Mis pedidos')} ${i('external',14)}</a>`]
 ];
 return `<div class="wrap">${navi(t('Support','Ayuda'))}
  <div class="page-heading"><h1>${t('Product <em>support.</em>','Estamos para <em>ayudarte.</em>')}</h1>
   <div class="jump-links">${a('help',t('Setup','Montaje'),'text-btn','#setup')}${a('help',t('FAQs','Preguntas'),'text-btn','#questions')}${a('help',t('Contact us','Contacto'),'text-btn','#contact')}</div>
  </div>
  <section class="setup" id="setup">
   <div class="guide-player">${vid}<div class="bottom-actions">${manual}<span>${t('Video · 1 min 03 sec','Video · 1 min 03 s')}</span></div></div>
   <div class="steps"><h2>${t('Bamboo organizer setup','Montaje del organizador')}</h2>
    <ol>${steps.map(([name,detail])=>`<li><h3>${name}</h3><p>${detail}</p></li>`).join('')}</ol>
   </div>
  </section>
  <section class="questions" id="questions"><h2>${t('Common questions','Preguntas frecuentes')}</h2>
   <div>${faqs.map(([name,detail])=>accordion(name,`<p>${detail}</p>`)).join('')}</div>
  </section>
  <section class="contact-panel" id="contact"><div><h2>${t('Still need a hand?','¿Necesitas ayuda?')}</h2><p>${t('For product questions, parts or business inquiries, email our team.','Escríbenos por dudas sobre productos, piezas o consultas comerciales.')}</p></div>
    <div class="mail-actions"><a class="btn" href="mailto:${support}">${i('mail',20)}${support}</a>
    <button class="icon-btn copy js" type="button" aria-label="${t('Copy email address','Copiar correo')}" data-copy="${support}">${i('copy',20)}</button>
    <span role="status" id="copy-status"></span></div>
  </section>
 </div>`;
}

export function privacy({t,a,navi}){
 const title=t('Privacy','Privacidad');
 return `<div class="wrap">${navi(title)}<article class="prose"><h1>${title}</h1>
  <p>${t('This site is a product catalog. You can browse without creating an account or entering payment details.','Este sitio es un catálogo de productos. Puedes navegar sin crear una cuenta ni introducir datos de pago.')}</p>
  <h2>${t('Saved products','Favoritos')}</h2><p>${t('When you tap a heart, your browser stores the product identifier on your device. Remove it by tapping the heart again or clear site data in your browser. The list is not sent to NANDEEKO.','Al tocar un corazón, el navegador guarda el identificador de ese producto en tu dispositivo. Para eliminarlo, vuelve a tocarlo o borra los datos del sitio en el navegador. La lista no se envía a NANDEEKO.')}</p>
  <h2 id="launch-privacy">${t('Product launch alerts','Avisos de lanzamiento')}</h2>
  <p>${t('When you request an alert, we use your email, optional first name, language and chosen product to send a confirmation link and one email when the product becomes available. You can cancel each alert separately using the link in the email.','Cuando pides un aviso, usamos tu correo, nombre opcional, idioma y el producto elegido para enviarte un enlace de confirmación y un único mensaje cuando esté disponible. Puedes cancelar cada aviso por separado desde el enlace del correo.')}</p>
  <p>${t('Unconfirmed requests expire after 48 hours. A confirmed alert ends when you cancel it, we send the alert or 12 months pass, whichever comes first. We remove expired entries the next time we access the list. We use temporary identifiers for up to 24 hours to prevent duplicate messages.','Las solicitudes sin confirmar vencen a las 48 horas. Una vez confirmado, el aviso sigue activo hasta que lo canceles, te avisemos o pasen 12 meses, lo que ocurra primero. Eliminamos los registros vencidos la próxima vez que consultamos la lista. Para evitar mensajes duplicados, usamos identificadores temporales durante un máximo de 24 horas.')}</p>
  <p>${t('Cloudflare hosts our encrypted list in the European Union and can restore previous versions for up to 30 days. Resend delivers our emails and stores the messages and delivery logs in the United States for 30 days.','Cloudflare aloja la lista cifrada en la Unión Europea y permite recuperar versiones anteriores durante un máximo de 30 días. Resend envía los correos y guarda los mensajes y los registros de entrega en Estados Unidos durante 30 días.')}</p>
  <p>${t('To access, correct or delete your details, contact NANDEEKO (Makoski LLC) at ','Para consultar, corregir o eliminar tus datos, escribe a NANDEEKO (Makoski LLC) a ')}<a class="inline-link" href="mailto:${support}">${support}</a>.</p>
  <h2>${t('Site delivery','Funcionamiento del sitio')}</h2><p>${t('GitHub Pages hosts this site and may process connection data, including IP addresses. Search runs in your browser. This catalog uses no advertising pixels or analytics cookies.','GitHub Pages aloja el sitio y puede procesar datos de conexión, como direcciones IP. La búsqueda funciona en tu navegador. Este catálogo no usa píxeles publicitarios ni cookies de analítica.')}</p>
  <p><a class="inline-link" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener noreferrer">${t('GitHub privacy statement','Privacidad de GitHub')} ${i('external',15)}</a></p>
  <h2>${t('Links to Amazon','Enlaces a Amazon')}</h2><p>${t('Each shopping link contains a code for its location and language. When you follow a link, Amazon Attribution uses that code to report clicks and purchases to NANDEEKO in aggregate. The code is the same for everyone who uses that button.','Cada enlace de compra incluye un código que identifica su ubicación e idioma. Al seguir el enlace, Amazon Attribution usa ese código para informar a NANDEEKO de los clics y las compras de forma agregada. El código es el mismo para todas las personas que usan ese botón.')}</p>
  <h2>${t('Orders and email','Pedidos y correo')}</h2><p>${t('Amazon handles orders and payment on its own site, under its own privacy notice. Email links open your email app. When you contact us, we use your address and the details you share to answer your question. We may keep a private customer service record for up to 12 months after the last update. Contacting us does not sign you up for product alerts.','Amazon gestiona los pedidos y el pago en su sitio y aplica su propio aviso de privacidad. Los enlaces de correo abren tu aplicación de correo. Cuando nos escribes, usamos tu dirección y los datos que compartes para responderte. Podemos conservar una ficha privada de la consulta hasta 12 meses después de la última actualización. Escribirnos no te suscribe a los avisos de productos.')}</p>
  <a class="underline-link" href="mailto:${support}">${support} ${i('external',16)}</a></article></div>`;
}
