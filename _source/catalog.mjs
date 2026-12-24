// Fuente única del catálogo. La disponibilidad comercial se verifica antes de publicar.
export const storefront='https://www.amazon.com/dp/B0HFTSMHWN';
export const origin='https://nandeeko.com';
export const support='info@nandeeko.com';
export const price={amount:'35.99',date:'2026-12-23'};
// Dimensiones exteriores en mm. gap es una separación sugerida para esta disposición.
export const footprint={cabinet:245,cups:47.7,stand:80,gap:20};
export const paths={
 home:['index.html','es/index.html'],
 organizer:['bamboo-desk-organizer.html','es/organizador-de-escritorio.html'],
 duo:['bamboo-drawers-and-file-sorter.html','es/cajonera-y-clasificador.html'],
 headphones:['walnut-headphone-stand.html','es/soporte-para-auriculares.html'],
 rack:['bamboo-device-stand.html','es/soporte-para-dispositivos.html'],
 ideas:['desk-ideas.html','es/ideas.html'],
 story:['about.html','es/nosotros.html'],
 help:['support.html','es/ayuda.html'],
 privacy:['privacy.html','es/privacidad.html']
};
export function catalog(t){
 return [
  {
   id:'organizer',live:true,scene:'daylight',social:'desk',
   measures:[[t('Drawer unit','Cajonera'),footprint.cabinet,155,133]],
   name:t('Bamboo Desk Organizer','Organizador de escritorio'),
   type:t('Desk organization','Organización'),
   finish:t('Natural bamboo','Bambú natural'),
   tag:t('Bamboo desk organizer','Organizador de bambú'),
   head:t(['A place for','everything.'],['Todo en','su lugar.']),
   lead:t('Two drawers, magnetic pen holders and a phone stand, all in natural bamboo.','Dos cajones, portalápices magnéticos y un soporte para el teléfono en bambú natural.'),
   desc:t('Give the small things a home. Keep pens close, tuck away loose cables and prop up your phone at either of two angles.','Guarda los cables sueltos, deja los lápices a mano y apoya el teléfono en uno de los dos ángulos.'),
   search:'bamboo bambú organizer organizador storage cajonera cajones drawers desk desktop escritorio lapices pens pencils cup holders magnetic imanes portalapices soporte telefono celular phone mobile cell stand office oficina',
   alt:t('A bamboo organizer on a sunlit desk, with a phone stand on the left and two pen holders on the right.','Organizador de bambú con el soporte del teléfono a la izquierda y dos portalápices a la derecha.'),
   gallery:[
    ['organizer',t('Complete set with two drawers, two pen holders and a phone stand.','Conjunto con dos cajones, dos portalápices y soporte para teléfono.')],
    ['open',t('Bottom drawer pulled forward to show the usable space.','Cajón inferior abierto para ver su interior.')],
    ['left',t('Both pen holders on the left and the phone stand on the right.','Los dos portalápices a la izquierda y el soporte a la derecha.')],
    ['pencils',t('Close-up of the separate pen holders sitting against the side.','Detalle de los dos portalápices junto al costado.')],
    ['writing',t('Organizer beside a laptop on a small writing desk.','Organizador junto a una portátil en un escritorio pequeño.')],
    ['inside',t('The base and inner edges of the open bamboo drawer.','Fondo y bordes interiores del cajón de bambú abierto.')],
    ['phone',t('A close look at the two slots and the ledge on the phone stand.','Detalle de las dos ranuras y el apoyo del soporte para teléfono.')],
    ['grain',t('Bamboo drawer with a semicircular finger pull.','Detalle de la abertura semicircular del cajón.')]
   ],
   features:[
    ['inside',t('Room for the little things','Espacio para lo pequeño'),t('Put the items you reach for first in the top drawer. Use the lower drawer for spare cords, sticky notes and small supplies.','Reserva el cajón superior para lo que usas a diario. En el inferior puedes guardar cables, notas adhesivas y otros accesorios.')],
    ['pencils',t('Left or right? You decide.','¿Izquierda o derecha? Tú eliges.'),t('The two pen holders attach magnetically to the side of the drawer unit. Move both to the hand you write with.','Los portalápices se sujetan a los costados con imanes. Coloca los dos del lado de tu mano dominante.')],
    ['charging',t('Tuck the cable away','El cable queda detrás'),t('Run your cable through the notch between the feet and plug it in from below. The two slots in the back let you choose the angle of your screen.','Pasa el cable por el hueco entre las patas y conéctalo al teléfono por debajo. Las dos ranuras del respaldo te permiten elegir la inclinación de la pantalla.'),t('A braided charging cable curves into the bottom notch of the bamboo stand beneath the phone.','Primer plano del cable trenzado que se curva bajo el teléfono y pasa por la abertura inferior del soporte de bambú.')]
   ]
  },
  {
   id:'duo',live:false,scene:'paperwork',social:'paperwork',
   name:t('Desk Drawers and File Sorter','Cajonera y clasificador'),
   type:t('Paper organization','Organización de documentos'),
   finish:t('Natural bamboo','Bambú natural'),
   tag:t('In development','En desarrollo'),
   head:t(['Paperwork,','sorted.'],['Papeles','en orden.']),
   lead:t('A freestanding file sorter for your paperwork and two wide drawers for smaller supplies.','Un clasificador para tus documentos y dos cajones anchos para los útiles de escritorio.'),
   desc:t('Keep folders upright and tuck pens and sticky notes into two wide drawers. The pieces stand on their own, so you can place them together or at opposite ends of your desk.','Guarda las carpetas en vertical y deja los lápices y las notas en los dos cajones. La cajonera y el clasificador son independientes. Puedes ponerlos juntos o en extremos opuestos del escritorio.'),
   search:'bamboo bambú desk escritorio organizer organizador organización papeles papel archivos documentos cartas bandeja carpetas clasificador cajonera cajones drawers file sorter letters folders paper paperwork mail storage office oficina',
   alt:t('A pair of bamboo drawers and a separate file sorter with folders on a sunlit desk.','Cajonera de bambú y clasificador con carpetas en un escritorio iluminado por el sol.'),
   gallery:[
    ['duo',t('Two wide bamboo drawers beside a freestanding file sorter.','Cajonera de bambú de dos cajones junto al clasificador independiente.')],
    ['folders',t('Folders and a notebook in the sorter beside the open bottom drawer.','Carpetas y un cuaderno en el clasificador junto al cajón inferior abierto.')],
    ['sorter',t('Four graduated bamboo panels fitted into two slotted feet.','Cuatro paneles escalonados de bambú encajados en dos bases ranuradas.')],
    ['stationery',t('Pens, clips and a pad of notes inside the bottom drawer.','Bolígrafos, clips y un bloc de notas en el cajón inferior.')],
    ['flatpack',t('The two feet and four panels of the unassembled sorter inside the lower drawer.','Las dos bases y los cuatro paneles del clasificador desmontado dentro del cajón inferior.')],
    ['letterdesk',t('The two pieces side by side on an oak desk.','Las dos piezas juntas sobre un escritorio de roble.')]
   ],
   features:[
    ['sorter',t('Three places for paperwork','Tres espacios para tus papeles'),t('Four panels step up from front to back. Keep the notes you need today in front and taller folders behind them.','Los cuatro paneles aumentan de altura hacia el fondo. Deja las notas de hoy delante y las carpetas más altas detrás.')],
    ['flatpack',t('A sorter that packs away','Un clasificador desmontable'),t('The panels slide into two slotted feet. Take them apart and the six pieces fit inside the bottom drawer.','Los paneles encajan en las ranuras de dos bases. Al desmontar el clasificador, puedes guardar las seis piezas en el cajón inferior.')]
   ],
   measures:[
    [t('Drawer unit','Cajonera'),330,190,160],
    [t('File sorter','Clasificador'),286,150,146]
   ]
  },
  {
   id:'headphones',live:false,scene:'listening',social:'audio',
   name:t('Walnut Headphone Stand','Soporte para auriculares'),
   type:t('Audio accessories','Accesorios de audio'),
   finish:t('Walnut & aluminum','Nogal y aluminio'),
   tag:t('In development','En desarrollo'),
   head:t(['Between','listens.'],['Entre','canciones.']),
   lead:t('A walnut headphone stand with a tray for your audio adapter.','Un soporte de nogal con bandeja para el adaptador de tus auriculares.'),
   desc:t('A curved, felt-lined rest holds the headband above a low walnut base. The shallow tray below keeps a small adapter in sight.','Una cuna curva con fieltro sostiene la diadema por encima de la base de nogal. Una pequeña bandeja deja el adaptador a la vista.'),
   search:'audio listen sound music música headset headphones auriculares audifonos cascos soporte walnut nogal aluminio aluminum stand holder adapter adaptador',
   alt:t('Over-ear headphones on a walnut and black aluminum stand beside a speaker.','Auriculares sobre un soporte de nogal y aluminio negro junto a un altavoz.'),
   gallery:[
    ['headphones',t('Prototype with a square walnut base, black upright and curved rest.','Prototipo con base cuadrada de nogal, columna negra y cuna curva.')],
    ['cradle',t('Curved rest with a layer of felt.','Cuna curva con una capa de fieltro.')],
    ['base',t('Recess in the walnut base for a small accessory.','Hueco en la base de nogal para guardar un accesorio pequeño.')],
    ['evening',t('Walnut and aluminum stand under low studio lighting.','Soporte de nogal y aluminio con iluminación tenue.')]
   ],
   features:[
    ['walnut',t('A gentler curve','Una curva suave'),t('A strip of felt follows the curve of the walnut cradle where the headband rests.','Una tira de fieltro sigue la curva de la madera donde se apoya la diadema.')],
    ['base',t('One spot for the adapter','Un lugar para el adaptador'),t('A recess in the base gives a small jack adapter a place to land after the last song.','La base tiene un hueco para dejar el adaptador al terminar de escuchar música.')]
   ]
  },
  {
   id:'rack',live:false,scene:'unplug',social:'devices',
   name:t('Bamboo Device Stand','Soporte para dispositivos'),
   type:t('Device storage','Organización de dispositivos'),
   finish:t('Natural bamboo','Bambú natural'),
   tag:t('In development','En desarrollo'),
   head:t(['One spot.','Five slots.'],['Un lugar.','Cinco espacios.']),
   lead:t('A bamboo stand for phones and tablets. Route cables on either side.','Teléfonos y tabletas en orden, con espacio para tus cables a ambos lados.'),
   desc:t('Five slots step up from front to back so each device has its own space. Route your own cables underneath. The stand has no built-in charger.','Cinco espacios escalonados separan los dispositivos. Los cables pasan por debajo del soporte. No incluye cargador ni electrónica.'),
   search:'tablet tablets tabletas ipad smartphone devices dock stand phone mobile cables bamboo bambú moviles teléfonos dispositivos celulares soporte organizador 5 cinco five',
   alt:t('A tablet and phone resting in two of the five slots on the stepped bamboo stand.','Una tableta y un teléfono ocupan dos de los cinco espacios del soporte escalonado de bambú.'),
   gallery:[
    ['rack',t('Six bamboo panels form five spaces for devices.','Seis paneles de bambú forman cinco espacios para dispositivos.')],
    ['profile',t('Front lip and stepped dividers of the bamboo stand.','Frente y separadores escalonados del soporte de bambú.')],
    ['pads',t('Close-up of the pads on the bamboo panels.','Detalle de las almohadillas sobre el bambú.')],
    ['side',t('Sample cables exiting one side of the prototype.','Ejemplo de cables que salen por un lado del prototipo.')],
    ['cables',t('Underside of the concept with example cable paths.','Base del prototipo con ejemplos de salidas para los cables.')]
   ],
   features:[
    ['pads',t('A stepped profile','Separadores escalonados'),t('Six rounded bamboo panels create five slots. The dividers rise toward the back, leaving smaller devices in view up front.','Seis paneles redondeados forman cinco espacios. Los separadores aumentan de altura hacia atrás para dejar los dispositivos pequeños a la vista.')],
    ['cables',t('Choose a side for each cable','Una salida para cada cable'),t('The underside has a shared channel with openings on both sides. Cables and a separate power source would be needed for charging.','La base tiene un canal común con salidas a ambos lados. Para cargar dispositivos se necesitan cables y una fuente de alimentación externa.')]
   ]
  }
 ];
}
