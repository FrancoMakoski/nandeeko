// Amazon Attribution, EE. UU. Se mide el botón de compra del organizador.
// Las claves son las páginas de origen. El ASIN de destino es siempre el del producto a la venta.
// Los enlaces de pedidos, las reseñas y los datos estructurados usan sus URL originales.
import {storefront} from './catalog.mjs';

const placements={
 organizer:{en:'634FC6CEE865F48E263F03B237A1383F',es:'18ECA517495351194696BF986B3F012F'},
 home:{en:'04A8863136946730EFABE9E0B38C772C',es:'2E9B754C01FCB740DE99DB586DFFDB32'},
 duo:{en:'DE13D6BB138576FF19C050EE88BE3671',es:'B7D73DDA4FA88F8590DF2E356B3E1073'},
 headphones:{en:'737F1E77B6A9722BF0B6FCE0CA416B64',es:'D42CE00DE035E519F622CA124484D016'},
 rack:{en:'E315930342040716061496217B3CDD34',es:'C183FF34EBFA0041B5F4B6D2613DF3A0'},
 help:{en:'0A55E93AC94AA2B8D6427A575ADCF878',es:'7F2553345D446E2E62830EB2D5B90EC1'}
};

// Cada posición y cada idioma se deben poder distinguir en los informes de Amazon.
const codes=Object.values(placements).flatMap(pair=>[pair.en,pair.es]);
if(codes.some(code=>!/^[A-F0-9]{32}$/.test(code))||new Set(codes).size!==codes.length){
 throw Error('Amazon Attribution requiere una etiqueta oficial distinta por ubicación e idioma.');
}

export function amazonLink(page,locale,product){
 const tag=placements[page]?.[locale];
 if(!product?.live||product.id!=='organizer'||storefront!=='https://www.amazon.com/dp/B0HFTSMHWN'||!tag){
  throw Error('Revisar el producto o la etiqueta de Amazon Attribution en '+page+' ('+locale+')');
 }
 return destination(tag);
}

function destination(tag){
 const url=new URL(storefront);
 url.searchParams.set('maas','maas_adg_'+tag+'_afap_abs');
 url.searchParams.set('ref_','aa_maas');
 url.searchParams.set('tag','maas');
 return url.href;
}

// Solo se inspeccionan enlaces clicables. El ASIN sin etiqueta se conserva en los datos estructurados.
export function checkAmazonButtons(html,page,locale){
 const expected=placements[page]?.[locale];
 const links=[...html.matchAll(/<a\b[^>]*\bhref="(https:\/\/www\.amazon\.com\/dp\/[^"]+)"/g)];
 const buttons=html.match(/\bdata-amazon="/g)||[];
 if(links.length!==(expected?1:0)||buttons.length!==links.length||
    (expected&&links[0][1].replaceAll('&amp;','&')!==destination(expected))){
  throw Error('Falta o sobra un botón de compra con su etiqueta de Amazon Attribution en '+page+' ('+locale+').');
 }
}
