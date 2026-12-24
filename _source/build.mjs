// Regenera los HTML públicos sin dependencias externas. Compatible con GitHub Pages.
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {context,escape} from './layout.mjs';
import {checkAmazonButtons} from './amazon.mjs';
import {origin,paths,support,storefront,price} from './catalog.mjs';
import {home} from './home.mjs';
import {product} from './products.mjs';
import {canNotify} from './launch.mjs';
import {ideas,story,helpPage,privacy} from './pages.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
// Al cambiar una toma también cambia su URL en el navegador y en los enlaces compartidos.
// Las rutas directas anteriores siguen sirviendo la vista actual.
const revisions=new Map();
function versioned(file){
 if(!revisions.has(file))revisions.set(file,createHash('sha256').update(readFileSync(resolve(root,file))).digest('hex').slice(0,12));
 return file+'?v='+revisions.get(file);
}
function write(rel,data){
 if(rel.endsWith('.html'))data=data.replace(/assets\/(?:media\/[a-z0-9-]+\.(?:webp|avif|jpg)|studio\/viewer\.js)(?=["' ,])/g,versioned);
 const file=resolve(root,rel);mkdirSync(dirname(file),{recursive:true});writeFileSync(file,data.trim().replace(/[ \t]+$/gm,'')+'\n','utf8');
}
const pages={home,ideas,story,help:helpPage,privacy};
function render(id,locale){
 const ctx=context(id,locale);
 const {t,c,p,es,prefix,url,header,footer,dialogs,mediaDialogs,browse}=ctx;
 const missing=id==='404';
 const title=(p?p.name+(p.live?'':t(' · In development',' · En desarrollo')):({
  home:t('Bamboo Desk Organizers & Workspace Accessories','Organizadores de bambú y accesorios de escritorio'),
  ideas:t('Desk Ideas for Small Workspaces','Ideas para escritorios pequeños'),
  story:t('Our Story','Nuestra historia'),
  help:t('Product Support & Setup Guide','Ayuda y guía de montaje'),
  privacy:t('Privacy','Privacidad'),
  404:'Page not found'
 })[id])+' | NANDEEKO';
 const description=p?(p.live?'':t('Design in development. ','Diseño en desarrollo. '))+p.desc:({
  home:t('Explore NANDEEKO’s bamboo desk organizer with magnetic pen holders and a phone stand. See new desk accessories in development.','Descubre el organizador de bambú NANDEEKO con portalápices magnéticos y soporte para teléfono. Explora los nuevos diseños en desarrollo.'),
  ideas:t('Explore an interactive home office and practical ways to organize a writing desk, computer station or small workspace.','Explora un escritorio interactivo con ideas para organizar tus útiles, dispositivos y espacios pequeños.'),
  story:t('Discover how a small workspace informs the details of NANDEEKO bamboo and walnut desk accessories.','Conoce los detalles que inspiran los accesorios de escritorio de bambú y nogal de NANDEEKO.'),
  help:t('Watch the setup video, download the visual manual or get help with your NANDEEKO desk organizer and accessories.','Mira el video de montaje, descarga el manual ilustrado y resuelve tus dudas sobre el organizador NANDEEKO.'),
  privacy:t('How the NANDEEKO catalog works, including saved products, search and order links.','Cómo funciona el catálogo NANDEEKO, los favoritos, las búsquedas y los enlaces de compra.'),
  404:'Return to the NANDEEKO collection.'
 })[id];
 const canonical=missing?origin+'/404.html':url(id);
 const social=origin+'/assets/media/'+(p?.social||'desk')+'-social.jpg';
 const schema={'@context':'https://schema.org','@type':'WebPage',name:title,inLanguage:locale,url:canonical,description};
 if(id==='home'){
  schema['@type']='CollectionPage';
  schema.publisher={'@type':'Organization',name:'NANDEEKO',url:origin+'/',logo:origin+'/assets/nandeeko-logo.png',email:support};
  schema.mainEntity={'@type':'ItemList',itemListElement:c.map((x,j)=>({'@type':'ListItem',position:j+1,url:url(x.id),name:x.name}))};
 }
 if(p?.live){
  schema.mainEntity={'@type':'Product',name:p.name,brand:{'@type':'Brand',name:'NANDEEKO'},description:p.desc,
  image:[social,...p.gallery.slice(0,3).map(([k])=>origin+'/assets/media/'+k+'.webp')],material:t('Bamboo','Bambú'),asin:storefront.split('/').pop(),
  width:{'@type':'QuantitativeValue',value:24.5,unitCode:'CMT'},height:{'@type':'QuantitativeValue',value:13.3,unitCode:'CMT'},depth:{'@type':'QuantitativeValue',value:15.5,unitCode:'CMT'},sameAs:storefront};
 }
 const main=missing?`<section class="wrap missing"><p class="eyebrow">404</p><h1>We can’t find that page.</h1>${browse}</section>`:(pages[id]||product)(ctx);
 const links=missing?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${canonical}">
 <link rel="alternate" hreflang="en" href="${url(id,false)}">
 <link rel="alternate" hreflang="es" href="${url(id,true)}">
 <link rel="alternate" hreflang="x-default" href="${url(id,false)}">`;
 const hasMedia=id==='home'||p?.live;
 return `<!doctype html>
<html lang="${locale}" id="top">
<head>
 <meta charset="utf-8">
 <meta name="viewport" content="width=device-width, initial-scale=1">
 <meta name="theme-color" content="#fcfbf7">
 <meta name="referrer" content="strict-origin-when-cross-origin">
 <title>${escape(title)}</title>
 <meta name="description" content="${escape(description)}">
 ${links}
 <meta property="og:url" content="${canonical}">
 <meta property="og:site_name" content="NANDEEKO">
 <meta property="og:type" content="website">
 <meta property="og:locale" content="${t('en_US','es_US')}">
 <meta property="og:title" content="${escape(title)}">
 <meta property="og:description" content="${escape(description)}">
 <meta property="og:image" content="${social}">
 <meta property="og:image:alt" content="${escape((p||c[0]).alt)}">
 <meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
 <meta name="twitter:card" content="summary_large_image">
 <link rel="icon" type="image/png" sizes="32x32" href="${prefix}assets/favicon-32x32.png">
 <link rel="stylesheet" href="${prefix}${versioned('styles.css')}">
 <script src="${prefix}${versioned('script.js')}" defer></script>${canNotify(p)?`
 <link rel="stylesheet" href="${prefix}${versioned('assets/launch.css')}">
 <script src="${prefix}${versioned('assets/launch.js')}" defer></script>`:''}
 <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
 <noscript><style>.js,[data-price]{display:none!important}.before-pic,.before-label,.after-label{display:none}</style></noscript>
</head>
<body data-page="${id}" data-price-date="${price.date}">
 ${header}
 <main id="main" tabindex="-1">${main}</main>
 ${footer}
 ${dialogs}
 ${hasMedia?mediaDialogs:''}
 ${id==='home'||p&&!p.live?ctx.turntable:''}
 <div role="status" class="toast" id="toast"></div>
</body>
</html>`;
}
const entries=[];
for(const [id,pair] of Object.entries(paths)){
 pair.forEach((f,j)=>{
  const locale=j?'es':'en',html=render(id,locale);
  checkAmazonButtons(html,id,locale);
  write(f,html);
 });
 const urls=pair.map(x=>origin+'/'+x.replace(/index\.html$/,''));
 for(const u of urls)entries.push(` <url><loc>${u}</loc><xhtml:link rel="alternate" hreflang="en" href="${urls[0]}"/><xhtml:link rel="alternate" hreflang="es" href="${urls[1]}"/></url>`);
}
write('404.html',render('404','en'));
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>`);
write('robots.txt',`User-agent: *
Allow: /
Sitemap: ${origin}/sitemap.xml`);
const jump=(target,title)=>`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="referrer" content="no-referrer"><meta http-equiv="refresh" content="0;url=${escape(target)}"><title>${title}</title></head><body><a href="${escape(target)}">${title}</a></body></html>`;
write('renders.html',jump('desk-ideas.html','NANDEEKO | Desk ideas'));
// El QR impreso en la tarjeta de FBA-0032 abre /review/fba-0032: no cambiar ni borrar esa ruta. Cada producto lleva la suya.
write('review/fba-0032/index.html',jump('https://www.amazon.com/review/create-review?asin='+storefront.split('/').pop(),'Review your NANDEEKO organizer on Amazon'));
write('review/index.html',jump('/','NANDEEKO'));
console.log('Páginas del catálogo generadas',entries.length);
