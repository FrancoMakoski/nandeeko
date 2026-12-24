import {icon as i} from './icons.mjs';

// Solo la dirección pública. Ninguna clave de servicio pertenece al sitio estático.
const origin=process.env.NANDEEKO_ALERTS_ORIGIN?.trim()??'https://nandeeko-avisos.nandeeko.workers.dev';
if(origin){
 const u=new URL(origin);
 if(u.origin!==origin||u.protocol!=='https:'||u.port||
    !(u.hostname==='avisos.nandeeko.com'||/^nandeeko-avisos\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.workers\.dev$/.test(u.hostname))){
  throw Error('Origen de avisos no válido. Usa el origen HTTPS del servicio de NANDEEKO, sin ruta ni credenciales.');
 }
}
const designs=new Set(['duo','headphones','rack']);
export const canNotify=p=>!!p&&!p.live&&designs.has(p.id);

export function launchActions({p,t,savedBtn,a,link}){
 const collection=a('home',t('See the full collection','Ver la colección')+i('arrow',18),'btn outline view-range','#products');
 if(!canNotify(p))return `<div class="product-actions">${collection}${savedBtn(p)}</div>`;
 return `<div class="product-actions launch" data-notify="${p.id}" data-service="${origin}">
  <button type="button" class="btn launch-toggle" aria-expanded="false" aria-controls="launch-panel" hidden>
   ${i('bell',20)}<span>${t('Notify me when available','Avisarme cuando esté disponible')}</span><span hidden>${t('Launch notification','Aviso de lanzamiento')}</span>${i('close',18)}
  </button>
  ${savedBtn(p)}
  <div id="launch-panel" hidden>
   <form id="launch-form" method="post" novalidate aria-label="${t('Get a launch notification','Recibir un aviso de lanzamiento')}">
    <div class="launch-field">
     <label for="launch-email">${t('Email address','Correo electrónico')}</label>
     <input id="launch-email" type="email" name="email" required autocomplete="email" autocapitalize="none" inputmode="email" spellcheck="false" maxlength="254" aria-describedby="launch-email-error">
     <span id="launch-email-error" class="launch-invalid" hidden></span>
    </div>
    <div class="launch-field">
     <label for="launch-name">${t('First name','Nombre')} <span>${t('(optional)','(opcional)')}</span></label>
     <input id="launch-name" type="text" name="name" autocomplete="given-name" maxlength="60" aria-describedby="launch-name-error">
     <span id="launch-name-error" class="launch-invalid" hidden></span>
    </div>
    <div hidden><label for="launch-site">Website</label><input id="launch-site" name="website" type="text" tabindex="-1" autocomplete="off"></div>
    <p class="launch-info">${t('We’ll email you a confirmation link and one alert when this product is available.','Te enviaremos un enlace de confirmación y un único aviso cuando este producto esté disponible.')}
     <a class="inline-link" href="${link('privacy','#launch-privacy')}" target="_blank" rel="noopener noreferrer">${t('Privacy','Privacidad')}</a></p>
    <p class="launch-invalid" role="alert" hidden></p>
    <button class="btn launch-send" type="submit"><span>${t('Send confirmation link','Enviar enlace')}</span>${i('arrow',18)}</button>
   </form>
   <div class="launch-done" tabindex="-1" hidden>
    ${i('mail',27)}<div><h2>${t('Check your inbox','Revisa tu correo')}</h2>
    <p>${t('Follow the link to confirm your request. If you’ve already confirmed, you’re all set.','Abre el enlace para confirmar el aviso. Si ya lo confirmaste, está todo listo.')}</p>
    <button type="button" class="text-btn launch-another">${t('Use another email','Usar otro correo')}</button></div>
   </div>
  </div>
  ${collection}
 </div>`;
}
