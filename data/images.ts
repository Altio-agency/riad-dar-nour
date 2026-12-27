import type { ImageAsset, LocalizedText } from '@/types';

/**
 * Photo library. Placeholder photos come from Unsplash; for a real property,
 * drop files into /public/images and use paths such as '/images/courtyard.jpg'.
 */
const unsplash = (id: string, w = 2000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const photo = (id: string, alt: LocalizedText, width = 2000, height = 1333): ImageAsset => ({
  src: unsplash(id, width),
  alt,
  width,
  height,
});

export const photos = {
  fountain: photo('photo-1539020140153-e479b8c22e70', {
    en: 'Zellige fountain set beneath carved plaster arches in the courtyard',
    fr: 'Fontaine en zellige sous des arcs en plâtre sculpté dans le patio',
    es: 'Fuente de zellige bajo arcos de yeso tallado en el patio',
    ar: 'نافورة من الزليج تحت أقواس من الجبس المنقوش في الفناء',
  }),
  arches: photo('photo-1549140600-78c9b8275e9d', {
    en: 'A long gallery of terracotta horseshoe arches washed in afternoon light',
    fr: 'Une longue galerie d’arcs outrepassés couleur terre cuite baignée de lumière',
    es: 'Una larga galería de arcos de herradura color terracota bañada por la luz',
    ar: 'رواق طويل من الأقواس الحدوية بلون الطين يغمره ضوء الظهيرة',
  }),
  blueCourtyard: photo('photo-1564507004663-b6dfb3c824d5', {
    en: 'Indigo-washed patio with potted plants, lanterns and a carved wooden door',
    fr: 'Patio peint d’indigo, plantes en pot, lanternes et porte en bois sculpté',
    es: 'Patio pintado de añil con macetas, faroles y una puerta de madera tallada',
    ar: 'فناء مطلي بالنيلي مع نباتات وفوانيس وباب خشبي منقوش',
  }),
  whiteArches: photo('photo-1603988363607-e1e4a66962c6', {
    en: 'Morning yoga beneath whitewashed arches on the terrace',
    fr: 'Yoga du matin sous les arcs blanchis à la chaux de la terrasse',
    es: 'Yoga matinal bajo los arcos encalados de la terraza',
    ar: 'يوغا صباحية تحت الأقواس البيضاء على السطح',
  }),
  medinaAlley: photo('photo-1528657249085-c569d3c869e4', {
    en: 'A narrow ochre alley in the medina with a mule cart and shopkeepers',
    fr: 'Une ruelle ocre de la médina avec une charrette et des commerçants',
    es: 'Un estrecho callejón ocre de la medina con un carro y comerciantes',
    ar: 'زقاق ضيق بلون المغرة في المدينة العتيقة مع عربة وتجار',
  }),
  koutoubia: photo('photo-1597212618440-806262de4f6b', {
    en: 'The Koutoubia minaret with the snow-capped Atlas mountains behind',
    fr: 'Le minaret de la Koutoubia devant les sommets enneigés de l’Atlas',
    es: 'El minarete de la Koutoubia con el Atlas nevado al fondo',
    ar: 'صومعة الكتبية وخلفها جبال الأطلس المكسوة بالثلوج',
  }),
  jemaa: photo('photo-1587974928442-77dc3e0dba72', {
    en: 'Jemaa el-Fna square at golden hour, crowded with stalls and storytellers',
    fr: 'La place Jemaa el-Fna à l’heure dorée, animée d’étals et de conteurs',
    es: 'La plaza Jemaa el-Fna al atardecer, llena de puestos y cuentacuentos',
    ar: 'ساحة جامع الفنا عند الغروب تعج بالأكشاك والحكواتيين',
  }),
  kasbah: photo('photo-1489749798305-4fea3ae63d43', {
    en: 'An earthen kasbah above a palm valley in the foothills of the Atlas',
    fr: 'Une kasbah en terre au-dessus d’une palmeraie, au pied de l’Atlas',
    es: 'Una kasba de adobe sobre un valle de palmeras al pie del Atlas',
    ar: 'قصبة طينية فوق واحة نخيل عند سفوح الأطلس',
  }),
  desert: photo('photo-1509023464722-18d996393ca8', {
    en: 'A camel caravan crossing the dunes of Erg Chebbi',
    fr: 'Une caravane de dromadaires traversant les dunes de l’Erg Chebbi',
    es: 'Una caravana de camellos cruzando las dunas de Erg Chebbi',
    ar: 'قافلة جمال تعبر كثبان عرق الشبي',
  }),
  chefchaouen: photo('photo-1569383746724-6f1b882b8f46', {
    en: 'The blue houses of Chefchaouen climbing the Rif mountains',
    fr: 'Les maisons bleues de Chefchaouen accrochées au Rif',
    es: 'Las casas azules de Chefchaouen trepando por el Rif',
    ar: 'بيوت شفشاون الزرقاء على سفوح جبال الريف',
  }),
  plungePool: photo('photo-1551882547-ff40c63fe5fa', {
    en: 'The rooftop plunge pool and palms at dusk',
    fr: 'Le bassin et les palmiers de la terrasse au crépuscule',
    es: 'La piscina de la azotea y las palmeras al anochecer',
    ar: 'مسبح السطح وأشجار النخيل عند الغسق',
  }),
  salon: photo('photo-1545158535-c3f7168c28b6', {
    en: 'The winter salon with leather armchairs and a crackling fire',
    fr: 'Le salon d’hiver, fauteuils en cuir et feu de cheminée',
    es: 'El salón de invierno con sillones de cuero y chimenea encendida',
    ar: 'صالون الشتاء بأرائك جلدية ونار المدفأة',
  }),
  hammam: photo('photo-1544161515-4ab6ce6db874', {
    en: 'Argan oil massage after the hammam ritual',
    fr: 'Massage à l’huile d’argan après le rituel du hammam',
    es: 'Masaje con aceite de argán después del ritual de hammam',
    ar: 'تدليك بزيت الأركان بعد طقوس الحمام',
  }),
  tagine: photo('photo-1541518763669-27fef04b14ea', {
    en: 'Seven-vegetable couscous served in a hand-painted Safi dish',
    fr: 'Couscous aux sept légumes servi dans un plat peint de Safi',
    es: 'Cuscús de siete verduras servido en un plato pintado de Safi',
    ar: 'كسكس بالخضر السبع في صحن آسفي مرسوم باليد',
  }),
  mezze: photo('photo-1511690656952-34342bb7c2f2', {
    en: 'A spread of Moroccan salads, chickpeas and warm flatbread',
    fr: 'Un assortiment de salades marocaines, pois chiches et pain chaud',
    es: 'Un surtido de ensaladas marroquíes, garbanzos y pan caliente',
    ar: 'تشكيلة من السلطات المغربية والحمص والخبز الساخن',
  }),
  dinner: photo('photo-1414235077428-338989a2e8c0', {
    en: 'Candlelit dinner table set for two',
    fr: 'Table de dîner aux chandelles dressée pour deux',
    es: 'Mesa de cena a la luz de las velas para dos',
    ar: 'مائدة عشاء على ضوء الشموع لشخصين',
  }),
  plates: photo('photo-1504674900247-0877df9cc836', {
    en: 'Grilled lamb, herbs and spiced sauces from the evening menu',
    fr: 'Agneau grillé, herbes et sauces épicées du menu du soir',
    es: 'Cordero a la parrilla, hierbas y salsas especiadas del menú de la noche',
    ar: 'لحم ضأن مشوي وأعشاب وصلصات متبلة من قائمة العشاء',
  }),
  honey: photo('photo-1576675784201-0e142b423952', {
    en: 'Atlas mountain honey drizzled at breakfast',
    fr: 'Miel des montagnes de l’Atlas au petit-déjeuner',
    es: 'Miel de las montañas del Atlas en el desayuno',
    ar: 'عسل جبال الأطلس على مائدة الإفطار',
  }),
  roomWarm: photo('photo-1611892440504-42a792e24d32', {
    en: 'Suite with cedar ceilings, a low bed and doors open to the courtyard',
    fr: 'Suite aux plafonds de cèdre, lit bas et portes ouvertes sur le patio',
    es: 'Suite con techos de cedro, cama baja y puertas abiertas al patio',
    ar: 'جناح بسقف من خشب الأرز وسرير منخفض وأبواب مفتوحة على الفناء',
  }),
  roomElegant: photo('photo-1590490360182-c33d57733427', {
    en: 'Bedroom with a sitting area, silk cushions and tall shuttered windows',
    fr: 'Chambre avec coin salon, coussins de soie et hautes fenêtres à volets',
    es: 'Dormitorio con zona de estar, cojines de seda y altos ventanales',
    ar: 'غرفة نوم بركن جلوس ووسائد حريرية ونوافذ عالية',
  }),
  roomBright: photo('photo-1582719478250-c89cae4dc85b', {
    en: 'A light-filled room with linen sheets and a carved bench',
    fr: 'Une chambre lumineuse, draps de lin et banc sculpté',
    es: 'Una habitación luminosa con sábanas de lino y un banco tallado',
    ar: 'غرفة مضيئة بأغطية من الكتان ومقعد منحوت',
  }),
  roomTwin: photo('photo-1595576508898-0ad5c879a061', {
    en: 'Twin room with two beds dressed in indigo throws',
    fr: 'Chambre à lits jumeaux habillés de plaids indigo',
    es: 'Habitación con dos camas vestidas con mantas añil',
    ar: 'غرفة بسريرين منفصلين مكسوين بأغطية نيلية',
  }),
  roomCalm: photo('photo-1505693416388-ac5ce068fe85', {
    en: 'A calm bedroom with a bedside lamp and woven cushions',
    fr: 'Une chambre paisible, lampe de chevet et coussins tissés',
    es: 'Un dormitorio sereno con lámpara de noche y cojines tejidos',
    ar: 'غرفة نوم هادئة بمصباح جانبي ووسائد منسوجة',
  }),
  roomBoho: photo('photo-1615874959474-d609969a20ed', {
    en: 'Rooftop room with rattan lamp, plants and soft morning light',
    fr: 'Chambre en terrasse, lampe en rotin, plantes et lumière du matin',
    es: 'Habitación en la azotea con lámpara de ratán, plantas y luz suave',
    ar: 'غرفة على السطح بمصباح من الخيزران ونباتات وضوء صباحي ناعم',
  }),
  roomStyled: photo('photo-1522771739844-6a9f6d5f14af', {
    en: 'Crisp white bedding and hand-woven Berber cushions',
    fr: 'Linge blanc immaculé et coussins berbères tissés main',
    es: 'Ropa de cama blanca y cojines bereberes tejidos a mano',
    ar: 'أغطية بيضاء ناصعة ووسائد أمازيغية منسوجة يدوياً',
  }),
} satisfies Record<string, ImageAsset>;

export type PhotoKey = keyof typeof photos;
