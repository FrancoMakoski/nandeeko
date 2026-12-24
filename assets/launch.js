// Lista de lanzamiento. El sitio conserva solo el producto, el idioma y la URL pública.
(()=>{
 'use strict';
 const box=document.querySelector('[data-notify]');
 if(!box||!window.fetch||!window.AbortController)return;
 const local=location.protocol==='http:'&&location.port==='4778'&&['127.0.0.1','localhost'].includes(location.hostname);
 const api=local?'http://127.0.0.1:4779':box.dataset.service;
 if(!api||!local&&location.origin!=='https://nandeeko.com')return;
 const es=document.documentElement.lang==='es',t=(en,esText)=>es?esText:en;
 const find=key=>box.querySelector(key);
 const toggle=find('.launch-toggle'),panel=find('#launch-panel'),form=find('form'),done=find('.launch-done');
 const email=find('#launch-email'),name=find('#launch-name'),send=find('.launch-send'),alert=find('[role=alert]');
 const buttonText=send.querySelector('span'),initialText=buttonText.textContent;
 const fields=[email,name];
 const errors=new Map([
  [email,t('Enter a valid email address.','Escribe un correo electrónico válido.')],
  [name,t('Enter your first name or leave it blank.','Escribe tu nombre o deja el campo vacío.')]
 ]);
 function problem(field,invalid){
  const detail=find('#'+field.id+'-error');
  detail.textContent=invalid?errors.get(field):'';detail.hidden=!invalid;
  if(invalid)field.setAttribute('aria-invalid','true');else field.removeAttribute('aria-invalid');
 }
 function reveal(field){
  field.focus({preventScroll:true});
  const focusArea=field===done?done:form;
  const rect=focusArea.getBoundingClientRect();
  const head=document.querySelector('body>header')?.getBoundingClientRect().bottom||0;
  if(rect.bottom>window.innerHeight-12||rect.top<head){
   box.scrollIntoView({block:'start',behavior:'instant'});
  }
 }
 function show(open){
  panel.hidden=!open;
  toggle.setAttribute('aria-expanded',String(open));
  const labels=toggle.querySelectorAll('span');
  labels[0].hidden=open;labels[1].hidden=!open;
  if(!open)toggle.focus();
  else reveal(done.hidden?email:done);
 }
 function notice(message=''){
  alert.textContent=message;alert.hidden=!message;
 }
 function pending(active){
  form.setAttribute('aria-busy',String(active));
  send.disabled=active;
  fields.forEach(input=>{input.readOnly=active});
  buttonText.textContent=active?t('Sending…','Enviando…'):initialText;
 }
 function reset(){
  form.reset();form.hidden=false;done.hidden=true;
  notice();fields.forEach(field=>problem(field,false));
 }
 toggle.addEventListener('click',()=>show(panel.hidden));
 box.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();show(false)}});
 find('.launch-another').addEventListener('click',()=>{reset();reveal(email)});
 fields.forEach(field=>field.addEventListener('input',()=>{notice();problem(field,false)}));
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(send.disabled||form.hidden||panel.hidden)return;
  notice();
  email.value=email.value.trim();
  const host=email.value.split('@')[1]||'';
  const idn=/[^\x00-\x7f]/.test(host)&&/^[\p{L}\p{N}\p{M}.-]+$/u.test(host);
  const validMail=(email.validity.valid||idn)&&email.value.length<=254&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/u.test(email.value);
  const validName=name.value.trim().length<=60&&!/[\p{Cc}<>]/u.test(name.value);
  problem(email,!validMail);problem(name,!validName);
  if(!validMail||!validName){(!validMail?email:name).focus();return}
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),12000);
  pending(true);
  try{
   const res=await fetch(api+'/v1/requests',{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',
    referrerPolicy:'no-referrer',signal:controller.signal,headers:{'Content-Type':'application/json'},
    body:JSON.stringify({product:box.dataset.notify,lang:es?'es':'en',email:email.value,name:name.value.trim(),website:find('#launch-site').value})
   });
   const response=await res.json().catch(()=>({}));
   if(res.status===202&&response.accepted===true){
    form.reset();form.hidden=true;done.hidden=false;
    if(!panel.hidden)reveal(done);
   }else if(res.status===422&&['name','email'].includes(response.field)){
    const input=response.field==='name'?name:email;problem(input,true);if(!panel.hidden)input.focus();
   }else if(res.status===429)notice(t('Please try again in a few minutes.','Vuelve a intentarlo en unos minutos.'));
   else if(res.status===410)notice(t('This list has closed. Refresh the page to see the latest details.','La lista ya cerró. Actualiza la página para ver las novedades.'));
   else throw Error('request');
  }catch{
   notice(t('We couldn’t send the link. Please try again.','No pudimos enviar el enlace. Vuelve a intentarlo.'));
  }finally{clearTimeout(timer);pending(false)}
 });
 window.addEventListener('pagehide',()=>{reset();panel.hidden=true;toggle.setAttribute('aria-expanded','false');
  const labels=toggle.querySelectorAll('span');labels[0].hidden=false;labels[1].hidden=true});
 if(local){
  const inbox=document.createElement('a');
  inbox.className='text-btn demo-inbox';
  inbox.href=api+'/demo#bandeja';inbox.target='_blank';inbox.rel='noopener noreferrer';
  inbox.textContent=t('Open test inbox','Abrir bandeja de prueba');
  find('.launch-another').before(inbox);
 }
 const collection=find('.view-range');
 collection.classList.remove('btn','outline');collection.classList.add('text-btn');
 box.classList.add('launch-ready');
 toggle.hidden=false;
})();
