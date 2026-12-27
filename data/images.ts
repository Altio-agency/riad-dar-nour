import type { ImageAsset } from '@/types';
import sizes from './image-sizes.json';

type PhotoName = keyof typeof sizes;

/**
 * Photo library. These are placeholder photos: replace the originals in
 * assets-src/photos, run `npm run images`, and describe what each new photo
 * really shows. Sources are listed in CREDITS.md.
 */
const photo = (name: PhotoName, en: string, fr: string, es: string, ar: string): ImageAsset => ({
  src: `/images/${name}.webp`,
  alt: { en, fr, es, ar },
  width: sizes[name][0],
  height: sizes[name][1],
});

export const photos = {
  fountain: photo(
    'fountain',
    'Mosaic fountain with three carved arches',
    'Fontaine en mosaïque aux trois arcs sculptés',
    'Fuente de mosaico con tres arcos tallados',
    'نافورة من الفسيفساء بثلاثة أقواس منقوشة',
  ),
  arches: photo(
    'arches',
    'A long row of red horseshoe arches with sunlight on the floor',
    'Une longue suite d’arcs outrepassés rouges, le soleil au sol',
    'Una larga hilera de arcos de herradura rojos con sol en el suelo',
    'صف طويل من الأقواس الحدوية الحمراء وضوء الشمس على الأرض',
  ),
  blueCourtyard: photo(
    'blueCourtyard',
    'Blue-painted courtyard with potted plants, a low table and an arched door',
    'Cour peinte en bleu avec plantes en pot, table basse et porte en arc',
    'Patio pintado de azul con macetas, una mesa baja y una puerta en arco',
    'فناء مطلي بالأزرق مع نباتات وطاولة منخفضة وباب مقوس',
  ),
  whiteArches: photo(
    'whiteArches',
    'A woman in a yoga pose under a row of white arches',
    'Une femme en posture de yoga sous une rangée d’arcs blancs',
    'Una mujer en una postura de yoga bajo una fila de arcos blancos',
    'امرأة في وضعية يوغا تحت صف من الأقواس البيضاء',
  ),
  medinaAlley: photo(
    'medinaAlley',
    'A narrow old-town street with a rider on a mule',
    'Une rue étroite de vieille ville avec un cavalier sur une mule',
    'Una calle estrecha de casco antiguo con un jinete en mula',
    'شارع ضيق في مدينة قديمة وراكب على بغل',
  ),
  koutoubia: photo(
    'koutoubia',
    'The Koutoubia minaret with the snowy Atlas mountains behind',
    'Le minaret de la Koutoubia devant l’Atlas enneigé',
    'El minarete de la Koutoubia con el Atlas nevado detrás',
    'صومعة الكتبية وخلفها جبال الأطلس المكسوة بالثلوج',
  ),
  jemaa: photo(
    'jemaa',
    'Jemaa el-Fna square full of people at sunset',
    'La place Jemaa el-Fna pleine de monde au coucher du soleil',
    'La plaza Jemaa el-Fna llena de gente al atardecer',
    'ساحة جامع الفنا مزدحمة بالناس عند الغروب',
  ),
  kasbah: photo(
    'kasbah',
    'Earth-built houses beside a palm grove with mountains behind',
    'Maisons en terre au bord d’une palmeraie, montagnes au loin',
    'Casas de adobe junto a un palmeral con montañas al fondo',
    'بيوت طينية بجانب واحة نخيل وخلفها الجبال',
  ),
  plungePool: photo(
    'plungePool',
    'A pool with palm trees and white buildings at dusk',
    'Une piscine, des palmiers et des bâtiments blancs au crépuscule',
    'Una piscina con palmeras y edificios blancos al anochecer',
    'مسبح مع نخيل ومبانٍ بيضاء عند الغسق',
  ),
  salon: photo(
    'salon',
    'A sitting room with leather sofas, a wooden table and large windows',
    'Un salon avec canapés en cuir, table en bois et grandes fenêtres',
    'Una sala con sofás de cuero, mesa de madera y grandes ventanas',
    'غرفة جلوس بأرائك جلدية وطاولة خشبية ونوافذ كبيرة',
  ),
  hammam: photo(
    'hammam',
    'Hands pouring massage oil',
    'Des mains versant de l’huile de massage',
    'Manos vertiendo aceite de masaje',
    'يدان تسكبان زيت التدليك',
  ),
  tagine: photo(
    'tagine',
    'Vegetable couscous in a hand-painted dish',
    'Couscous aux légumes dans un plat peint à la main',
    'Cuscús de verduras en un plato pintado a mano',
    'كسكس بالخضر في صحن مرسوم باليد',
  ),
  mezze: photo(
    'mezze',
    'A bowl of chickpeas, salad and flatbread on a wooden table',
    'Un bol de pois chiches, salade et pain plat sur une table en bois',
    'Un cuenco de garbanzos, ensalada y pan plano en una mesa de madera',
    'وعاء من الحمص والسلطة والخبز على طاولة خشبية',
  ),
  dinner: photo(
    'dinner',
    'A plated dish and wine glasses on a dinner table',
    'Une assiette dressée et des verres à vin sur une table',
    'Un plato servido y copas de vino en una mesa',
    'طبق مقدَّم وكؤوس على مائدة العشاء',
  ),
  plates: photo(
    'plates',
    'Three plates of grilled meat with herbs and a small bowl of sauce',
    'Trois assiettes de viande grillée, herbes et bol de sauce',
    'Tres platos de carne a la parrilla con hierbas y un cuenco de salsa',
    'ثلاثة أطباق من اللحم المشوي مع الأعشاب ووعاء صلصة',
  ),
  roomWarm: photo(
    'roomWarm',
    'A bedroom with a low bed, wood-panelled walls and garden doors',
    'Une chambre au lit bas, murs lambrissés et portes sur le jardin',
    'Un dormitorio con cama baja, paredes de madera y puertas al jardín',
    'غرفة نوم بسرير منخفض وجدران خشبية وأبواب على الحديقة',
  ),
  roomElegant: photo(
    'roomElegant',
    'A bedroom with a sofa, red cushions and tall curtains',
    'Une chambre avec canapé, coussins rouges et hauts rideaux',
    'Un dormitorio con sofá, cojines rojos y cortinas altas',
    'غرفة نوم بأريكة ووسائد حمراء وستائر عالية',
  ),
  roomBright: photo(
    'roomBright',
    'A sunny bedroom with white sheets and a wooden bench',
    'Une chambre ensoleillée, draps blancs et banc en bois',
    'Un dormitorio soleado con sábanas blancas y un banco de madera',
    'غرفة نوم مشمسة بأغطية بيضاء ومقعد خشبي',
  ),
  roomTwin: photo(
    'roomTwin',
    'A room with two beds and blue throws',
    'Une chambre à deux lits avec plaids bleus',
    'Una habitación con dos camas y mantas azules',
    'غرفة بسريرين وأغطية زرقاء',
  ),
  roomCalm: photo(
    'roomCalm',
    'A bedroom with a cream headboard, grey cushions and two lamps',
    'Une chambre, tête de lit crème, coussins gris et deux lampes',
    'Un dormitorio con cabecero crema, cojines grises y dos lámparas',
    'غرفة نوم بلوح سرير كريمي ووسائد رمادية ومصباحين',
  ),
  roomBoho: photo(
    'roomBoho',
    'A bedroom with plants, orange cushions and a woven lamp',
    'Une chambre avec plantes, coussins orange et lampe tressée',
    'Un dormitorio con plantas, cojines naranjas y una lámpara trenzada',
    'غرفة نوم بنباتات ووسائد برتقالية ومصباح منسوج',
  ),
  roomStyled: photo(
    'roomStyled',
    'White bedding with blue patterned cushions and a bedside lamp',
    'Linge de lit blanc, coussins bleus à motifs et lampe de chevet',
    'Ropa de cama blanca con cojines azules y una lámpara de noche',
    'أغطية بيضاء ووسائد زرقاء مزخرفة ومصباح جانبي',
  ),
} satisfies Record<PhotoName, ImageAsset>;

export type PhotoKey = keyof typeof photos;
