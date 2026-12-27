import type { DirectionStep, ImageAsset, LocalizedText, Perk } from '@/types';
import { photos } from './images';

/** Shorthand for a fully translated string: en, fr, es, ar. */
const t = (en: string, fr: string, es: string, ar: string): LocalizedText => ({ en, fr, es, ar });

export interface PageCopy {
  /** <title> and Open Graph title. */
  metaTitle: LocalizedText;
  metaDescription: LocalizedText;
  eyebrow: LocalizedText;
  title: LocalizedText;
  intro: LocalizedText;
  image: ImageAsset;
}

export const pages = {
  home: {
    metaTitle: t(
      'Boutique riad in the Marrakech medina',
      'Riad de charme dans la médina de Marrakech',
      'Riad boutique en la medina de Marrakech',
      'رياض فاخر في مدينة مراكش العتيقة',
    ),
    metaDescription: t(
      'Six rooms around a courtyard of orange trees, a rooftop plunge pool and a kitchen run by Fatima. Book direct for our best rate and breakfast included.',
      'Six chambres autour d’un patio d’orangers, un bassin sur le toit et la cuisine de Fatima. Réservez en direct : meilleur tarif et petit-déjeuner inclus.',
      'Seis habitaciones en torno a un patio de naranjos, piscina en la azotea y la cocina de Fatima. Reserva directo: mejor tarifa y desayuno incluido.',
      'ست غرف حول فناء من أشجار البرتقال، ومسبح على السطح، ومطبخ فاطمة. احجز مباشرة لأفضل سعر مع الإفطار.',
    ),
    eyebrow: t('Riad · Marrakech', 'Riad · Marrakech', 'Riad · Marrakech', 'رياض · مراكش'),
    title: t('Riad Dar Nour', 'Riad Dar Nour', 'Riad Dar Nour', 'رياض دار نور'),
    intro: t('', '', '', ''),
    image: photos.fountain,
  },
  rooms: {
    metaTitle: t('Rooms & suites', 'Chambres & suites', 'Habitaciones y suites', 'الغرف والأجنحة'),
    metaDescription: t(
      'Six rooms and suites, each with its own colour and story — from a rooftop suite facing the Atlas to a family suite around a cobalt-blue salon.',
      'Six chambres et suites, chacune avec sa couleur et son histoire — d’une suite face à l’Atlas à une suite familiale autour d’un salon bleu cobalt.',
      'Seis habitaciones y suites, cada una con su color y su historia: desde una suite frente al Atlas hasta una suite familiar en torno a un salón azul.',
      'ست غرف وأجنحة لكل منها لونها وحكايتها، من جناح يطل على الأطلس إلى جناح عائلي حول صالون أزرق.',
    ),
    eyebrow: t('Rooms & suites', 'Chambres & suites', 'Habitaciones y suites', 'الغرف والأجنحة'),
    title: t(
      'Six rooms, six colours of the medina',
      'Six chambres, six couleurs de la médina',
      'Seis habitaciones, seis colores de la medina',
      'ست غرف، ستة ألوان من المدينة',
    ),
    intro: t(
      'Each room is named for a colour of Morocco and dressed by hand — tadelakt walls, cedar doors, linen woven in the Atlas.',
      'Chaque chambre porte le nom d’une couleur du Maroc et a été habillée à la main : tadelakt, portes en cèdre, lin tissé dans l’Atlas.',
      'Cada habitación lleva el nombre de un color de Marruecos y está vestida a mano: tadelakt, puertas de cedro, lino tejido en el Atlas.',
      'تحمل كل غرفة اسم لون من ألوان المغرب وقد أُثثت يدوياً: جدران التادلاكت، أبواب الأرز، وكتان منسوج في الأطلس.',
    ),
    image: photos.roomWarm,
  },
  experiences: {
    metaTitle: t('Experiences in Marrakech', 'Expériences à Marrakech', 'Experiencias en Marrakech', 'تجارب في مراكش'),
    metaDescription: t(
      'Hammam rituals, cooking with Fatima, hidden medina walks and journeys to the Atlas and the Sahara, arranged by our team.',
      'Rituels de hammam, cuisine avec Fatima, médina secrète, escapades dans l’Atlas et au Sahara, organisés par notre équipe.',
      'Rituales de hammam, cocina con Fatima, la medina oculta y viajes al Atlas y al Sáhara, organizados por nuestro equipo.',
      'طقوس الحمام، الطبخ مع فاطمة، جولات في المدينة الخفية، ورحلات إلى الأطلس والصحراء ينظمها فريقنا.',
    ),
    eyebrow: t('Experiences', 'Expériences', 'Experiencias', 'التجارب'),
    title: t(
      'Marrakech, the way we know it',
      'Marrakech, telle que nous la connaissons',
      'Marrakech, tal como la conocemos',
      'مراكش كما نعرفها',
    ),
    intro: t(
      'Small moments and long journeys, arranged by people who were born here.',
      'Petits moments et grands voyages, imaginés par ceux qui sont nés ici.',
      'Pequeños momentos y grandes viajes, organizados por quienes nacieron aquí.',
      'لحظات صغيرة ورحلات طويلة، ينظمها أناس وُلدوا هنا.',
    ),
    image: photos.kasbah,
  },
  dining: {
    metaTitle: t('Dining at the riad', 'La table du riad', 'Gastronomía en el riad', 'المائدة في الرياض'),
    metaDescription: t(
      'Breakfast on the roof and a four-course Moroccan dinner in the courtyard, cooked by Fatima with produce from the morning market.',
      'Petit-déjeuner sur la terrasse et dîner marocain en quatre plats dans le patio, cuisiné par Fatima avec les produits du marché.',
      'Desayuno en la azotea y cena marroquí de cuatro platos en el patio, cocinada por Fatima con productos del mercado.',
      'إفطار على السطح وعشاء مغربي من أربعة أطباق في الفناء، تطهوه فاطمة من منتجات السوق الصباحي.',
    ),
    eyebrow: t('Dining', 'La table', 'Gastronomía', 'المائدة'),
    title: t('Fatima’s table', 'La table de Fatima', 'La mesa de Fatima', 'مائدة فاطمة'),
    intro: t(
      'Everything is cooked the slow way, with what the market had that morning.',
      'Tout est cuisiné lentement, avec ce que le marché offrait le matin même.',
      'Todo se cocina despacio, con lo que el mercado ofrecía esa mañana.',
      'كل شيء يُطهى على مهل، بما جاد به السوق ذلك الصباح.',
    ),
    image: photos.dinner,
  },
  about: {
    metaTitle: t('Our story', 'Notre histoire', 'Nuestra historia', 'حكايتنا'),
    metaDescription: t(
      'A 1920s family house in the Mouassine quarter, restored over three years by Moroccan craftsmen and opened as a six-room riad.',
      'Une maison familiale des années 1920 dans le quartier Mouassine, restaurée pendant trois ans par des artisans marocains.',
      'Una casa familiar de los años veinte en el barrio de Mouassine, restaurada durante tres años por artesanos marroquíes.',
      'بيت عائلي من عشرينيات القرن الماضي في حي المواسين، رممه حرفيون مغاربة على مدى ثلاث سنوات.',
    ),
    eyebrow: t('Our story', 'Notre histoire', 'Nuestra historia', 'حكايتنا'),
    title: t(
      'A house that waited for the light',
      'Une maison qui attendait la lumière',
      'Una casa que esperaba la luz',
      'بيت كان ينتظر النور',
    ),
    intro: t(
      'Dar Nour means “house of light”. It took three years, forty craftsmen and a great deal of mint tea to earn the name.',
      'Dar Nour signifie « maison de lumière ». Il a fallu trois ans, quarante artisans et beaucoup de thé à la menthe pour mériter ce nom.',
      'Dar Nour significa «casa de luz». Hicieron falta tres años, cuarenta artesanos y mucho té a la menta para merecer el nombre.',
      'دار نور تعني «بيت النور». وقد استغرق الأمر ثلاث سنوات وأربعين حرفياً والكثير من الشاي بالنعناع لنستحق هذا الاسم.',
    ),
    image: photos.arches,
  },
  gallery: {
    metaTitle: t('Gallery', 'Galerie', 'Galería', 'المعرض'),
    metaDescription: t(
      'Photographs of Riad Dar Nour: the courtyard, our rooms, the rooftop, Fatima’s kitchen and the medina around us.',
      'Photographies du Riad Dar Nour : le patio, les chambres, la terrasse, la cuisine de Fatima et la médina.',
      'Fotografías del Riad Dar Nour: el patio, las habitaciones, la azotea, la cocina de Fatima y la medina.',
      'صور رياض دار نور: الفناء والغرف والسطح ومطبخ فاطمة والمدينة العتيقة من حولنا.',
    ),
    eyebrow: t('Gallery', 'Galerie', 'Galería', 'المعرض'),
    title: t('Light, shadow, stillness', 'Lumière, ombre, silence', 'Luz, sombra, quietud', 'نور وظل وسكينة'),
    intro: t(
      'A wander through the house, from the first coffee to the last lantern.',
      'Une promenade dans la maison, du premier café à la dernière lanterne.',
      'Un paseo por la casa, del primer café al último farol.',
      'جولة في البيت، من أول فنجان قهوة إلى آخر فانوس.',
    ),
    image: photos.blueCourtyard,
  },
  location: {
    metaTitle: t('Location & directions', 'Accès & itinéraire', 'Ubicación y cómo llegar', 'الموقع والوصول'),
    metaDescription: t(
      'In the Mouassine quarter, eight minutes’ walk from Jemaa el-Fna. Step-by-step photo directions to find the riad in the medina.',
      'Dans le quartier Mouassine, à huit minutes à pied de Jemaa el-Fna. Itinéraire en photos, étape par étape.',
      'En el barrio de Mouassine, a ocho minutos a pie de Jemaa el-Fna. Indicaciones con fotos paso a paso.',
      'في حي المواسين، على بعد ثماني دقائق سيراً من ساحة جامع الفنا. إرشادات مصورة خطوة بخطوة.',
    ),
    eyebrow: t('Location', 'Accès', 'Ubicación', 'الموقع'),
    title: t('Hidden in plain sight', 'Caché au cœur de tout', 'Escondido a la vista de todos', 'مختبئ في قلب كل شيء'),
    intro: t(
      'Deep enough in the medina to be quiet, close enough to walk everywhere.',
      'Assez loin dans la médina pour le calme, assez près pour tout faire à pied.',
      'Lo bastante dentro de la medina para ser tranquilo, lo bastante cerca para ir a pie a todas partes.',
      'في عمق المدينة بما يكفي للهدوء، وقريب بما يكفي للتجول سيراً.',
    ),
    image: photos.koutoubia,
  },
  offers: {
    metaTitle: t('Special offers', 'Offres spéciales', 'Ofertas especiales', 'العروض الخاصة'),
    metaDescription: t(
      'Book direct for 10% off with breakfast included, stay four nights for the price of three, or celebrate with our honeymoon package.',
      'Réservez en direct pour -10 % avec petit-déjeuner, quatre nuits pour le prix de trois, ou notre forfait lune de miel.',
      'Reserva directo con un 10 % de descuento y desayuno, cuatro noches por tres, o nuestro paquete luna de miel.',
      'احجز مباشرة بخصم 10٪ مع الإفطار، أو أربع ليالٍ بسعر ثلاث، أو باقة شهر العسل.',
    ),
    eyebrow: t('Offers', 'Offres', 'Ofertas', 'العروض'),
    title: t(
      'Reasons to stay a little longer',
      'De bonnes raisons de rester',
      'Razones para quedarse un poco más',
      'أسباب للبقاء أطول قليلاً',
    ),
    intro: t(
      'Our offers are only available here, never on booking platforms.',
      'Nos offres sont disponibles uniquement ici, jamais sur les plateformes.',
      'Nuestras ofertas solo están disponibles aquí, nunca en las plataformas.',
      'عروضنا متاحة هنا فقط، ولا تجدها على منصات الحجز.',
    ),
    image: photos.fountain,
  },
  contact: {
    metaTitle: t('Contact & availability', 'Contact & disponibilités', 'Contacto y disponibilidad', 'اتصل بنا والتوفر'),
    metaDescription: t(
      'Check availability or ask a question. We reply personally within a few hours.',
      'Vérifiez les disponibilités ou posez une question. Réponse personnelle en quelques heures.',
      'Consulta disponibilidad o haz una pregunta. Respondemos personalmente en pocas horas.',
      'تحقق من التوفر أو اطرح سؤالاً. نرد شخصياً خلال ساعات.',
    ),
    eyebrow: t('Contact', 'Contact', 'Contacto', 'اتصل بنا'),
    title: t(
      'The door is always open',
      'La porte est toujours ouverte',
      'La puerta siempre está abierta',
      'الباب مفتوح دائماً',
    ),
    intro: t(
      'Write, call or send a voice note — whatever feels easiest. A real person will answer.',
      'Écrivez, appelez ou envoyez un message vocal — comme vous préférez. Une vraie personne vous répondra.',
      'Escribe, llama o envía una nota de voz, lo que te resulte más fácil. Te responderá una persona real.',
      'اكتب أو اتصل أو أرسل رسالة صوتية، كما يناسبك. سيرد عليك شخص حقيقي.',
    ),
    image: photos.blueCourtyard,
  },
  faq: {
    metaTitle: t('Frequently asked questions', 'Questions fréquentes', 'Preguntas frecuentes', 'الأسئلة الشائعة'),
    metaDescription: t(
      'Arrival in the medina, airport transfers, check-in times, children, payment and dinner at Riad Dar Nour.',
      'Arrivée dans la médina, transferts, horaires, enfants, paiement et dîner au Riad Dar Nour.',
      'Llegada a la medina, traslados, horarios, niños, pagos y cenas en el Riad Dar Nour.',
      'الوصول إلى المدينة العتيقة، النقل من المطار، المواعيد، الأطفال، الدفع والعشاء في رياض دار نور.',
    ),
    eyebrow: t('Good to know', 'Bon à savoir', 'Bueno saber', 'معلومات مفيدة'),
    title: t('Questions, answered', 'Vos questions, nos réponses', 'Tus preguntas, respondidas', 'أسئلتكم وإجاباتنا'),
    intro: t(
      'Everything guests usually ask us before they arrive.',
      'Tout ce que nos hôtes nous demandent avant d’arriver.',
      'Todo lo que nuestros huéspedes suelen preguntar antes de llegar.',
      'كل ما يسألنا عنه الضيوف عادة قبل وصولهم.',
    ),
    image: photos.fountain,
  },
} satisfies Record<string, PageCopy>;

export type PageKey = keyof typeof pages;

export const hero = {
  eyebrow: t(
    'A riad in the Marrakech medina',
    'Un riad dans la médina de Marrakech',
    'Un riad en la medina de Marrakech',
    'رياض في مدينة مراكش العتيقة',
  ),
  title: t(
    'From the noise of the souk, into light',
    'Du tumulte du souk, vers la lumière',
    'Del bullicio del zoco, hacia la luz',
    'من صخب السوق… إلى النور',
  ),
  subtitle: t(
    'Six rooms around a courtyard of orange trees, a fountain that never stops singing and a rooftop that belongs to the sky.',
    'Six chambres autour d’un patio d’orangers, une fontaine qui ne cesse de chanter et une terrasse qui appartient au ciel.',
    'Seis habitaciones en torno a un patio de naranjos, una fuente que nunca deja de cantar y una azotea que pertenece al cielo.',
    'ست غرف حول فناء من أشجار البرتقال، ونافورة لا تكف عن الغناء، وسطح ينتمي إلى السماء.',
  ),
  scrollHint: t('Step inside', 'Entrez', 'Entra', 'تفضّل بالدخول'),
  image: photos.fountain,
  /** Optional muted background video (MP4). Leave empty to use the image. */
  video: '',
};

export const story = {
  eyebrow: t('Welcome to Dar Nour', 'Bienvenue à Dar Nour', 'Bienvenidos a Dar Nour', 'مرحباً بكم في دار نور'),
  title: t(
    'A house built around its light',
    'Une maison construite autour de sa lumière',
    'Una casa construida en torno a su luz',
    'بيت شُيّد حول نوره',
  ),
  paragraphs: [
    t(
      'Behind an unmarked cedar door in the Mouassine quarter, the alley falls away. What remains is a courtyard of orange trees, the trickle of a zellige fountain and light that moves across the plaster walls like a slow clock.',
      'Derrière une porte de cèdre anonyme du quartier Mouassine, la ruelle s’efface. Reste un patio d’orangers, le murmure d’une fontaine en zellige et une lumière qui glisse sur les murs comme une horloge lente.',
      'Tras una puerta de cedro sin letrero en el barrio de Mouassine, el callejón desaparece. Queda un patio de naranjos, el murmullo de una fuente de zellige y una luz que recorre las paredes como un reloj lento.',
      'خلف باب من خشب الأرز بلا لافتة في حي المواسين، يتلاشى الزقاق. ولا يبقى سوى فناء من أشجار البرتقال، وخرير نافورة من الزليج، وضوء يتحرك على الجدران كساعة بطيئة.',
    ),
    t(
      'We are a family house first and a riad second: six rooms, a team of eleven, and a kitchen that smells of cumin and orange blossom from seven in the morning.',
      'Nous sommes d’abord une maison de famille, ensuite un riad : six chambres, une équipe de onze personnes et une cuisine qui sent le cumin et la fleur d’oranger dès sept heures.',
      'Somos primero una casa familiar y después un riad: seis habitaciones, un equipo de once personas y una cocina que huele a comino y azahar desde las siete de la mañana.',
      'نحن بيت عائلي أولاً ورياض ثانياً: ست غرف، وفريق من أحد عشر شخصاً، ومطبخ تفوح منه رائحة الكمون وزهر البرتقال منذ السابعة صباحاً.',
    ),
  ],
  signature: t(
    '— Leïla & Karim, your hosts',
    '— Leïla & Karim, vos hôtes',
    '— Leïla y Karim, vuestros anfitriones',
    '— ليلى وكريم، مضيفاكم',
  ),
  stats: [
    { value: '6', label: t('rooms & suites', 'chambres & suites', 'habitaciones y suites', 'غرف وأجنحة') },
    {
      value: '1924',
      label: t('year the house was built', 'année de construction', 'año de construcción', 'سنة بناء البيت'),
    },
    {
      value: '8′',
      label: t('walk to Jemaa el-Fna', 'à pied de Jemaa el-Fna', 'a pie de Jemaa el-Fna', 'سيراً إلى جامع الفنا'),
    },
  ],
  images: [photos.arches, photos.blueCourtyard] as ImageAsset[],
  cta: t('Read our story', 'Lire notre histoire', 'Leer nuestra historia', 'اقرأ حكايتنا'),
};

export const restoration = {
  eyebrow: t('The restoration', 'La restauration', 'La restauración', 'الترميم'),
  title: t(
    'Forty craftsmen, three years, one courtyard',
    'Quarante artisans, trois ans, un patio',
    'Cuarenta artesanos, tres años, un patio',
    'أربعون حرفياً، ثلاث سنوات، فناء واحد',
  ),
  paragraphs: [
    t(
      'When Karim’s grandmother left the house in 1987, the courtyard was given to the pigeons. We found it again in 2019: roof fallen, fountain dry, the painted ceilings hidden under five layers of whitewash.',
      'Quand la grand-mère de Karim a quitté la maison en 1987, le patio a été abandonné aux pigeons. Nous l’avons retrouvé en 2019 : toit effondré, fontaine sèche, plafonds peints cachés sous cinq couches de chaux.',
      'Cuando la abuela de Karim dejó la casa en 1987, el patio quedó para las palomas. Lo reencontramos en 2019: tejado caído, fuente seca y techos pintados ocultos bajo cinco capas de cal.',
      'عندما غادرت جدة كريم البيت عام 1987، تُرك الفناء للحمام. وجدناه مجدداً عام 2019: السقف منهار، والنافورة جافة، والأسقف المرسومة مخبأة تحت خمس طبقات من الجير.',
    ),
    t(
      'Zellige masters from Fès cut every tile by hand, plasterers from Marrakech carved the arches, and the tadelakt was polished with river stones and black soap, the way it has been for a thousand years.',
      'Les maîtres zelligeurs de Fès ont taillé chaque carreau à la main, les plâtriers de Marrakech ont sculpté les arcs, et le tadelakt a été poli au galet et au savon noir, comme depuis mille ans.',
      'Maestros del zellige de Fez cortaron cada pieza a mano, yeseros de Marrakech tallaron los arcos y el tadelakt se pulió con cantos rodados y jabón negro, como se hace desde hace mil años.',
      'قطع معلمو الزليج من فاس كل قطعة يدوياً، ونقش جبّاسو مراكش الأقواس، وصُقل التادلاكت بحجارة الوادي والصابون البلدي كما يُصنع منذ ألف عام.',
    ),
  ],
  signature: t('', '', '', ''),
  stats: [
    { value: '40', label: t('craftsmen', 'artisans', 'artesanos', 'حرفياً') },
    { value: '3', label: t('years of restoration', 'ans de restauration', 'años de restauración', 'سنوات من الترميم') },
    {
      value: '11',
      label: t('people on our team', 'personnes dans l’équipe', 'personas en el equipo', 'فرداً في فريقنا'),
    },
  ],
  images: [photos.fountain, photos.blueCourtyard] as ImageAsset[],
  cta: t('Meet the rooms', 'Découvrir les chambres', 'Conocer las habitaciones', 'تعرّف على الغرف'),
};

export const sections = {
  rooms: {
    eyebrow: t('Stay', 'Séjourner', 'Alojarse', 'الإقامة'),
    title: t(
      'Rooms that hold the quiet',
      'Des chambres qui gardent le silence',
      'Habitaciones que guardan el silencio',
      'غرف تحفظ السكينة',
    ),
    intro: t(
      'Cedar, tadelakt and linen; no two alike, all of them made for long afternoons.',
      'Cèdre, tadelakt et lin ; aucune ne se ressemble, toutes faites pour les longs après-midi.',
      'Cedro, tadelakt y lino; ninguna igual, todas hechas para tardes largas.',
      'خشب الأرز والتادلاكت والكتان؛ لا تشبه غرفة أخرى، وكلها صُنعت لأمسيات طويلة.',
    ),
  },
  experiences: {
    eyebrow: t('Experiences', 'Expériences', 'Experiencias', 'التجارب'),
    title: t(
      'Beyond the courtyard walls',
      'Au-delà des murs du patio',
      'Más allá de los muros del patio',
      'ما وراء جدران الفناء',
    ),
    intro: t(
      'From a steam-filled hammam to a night in the dunes, we arrange it all ourselves.',
      'Du hammam embué à une nuit dans les dunes, nous organisons tout nous-mêmes.',
      'Del hammam lleno de vapor a una noche en las dunas, lo organizamos todo nosotros.',
      'من الحمام المليء بالبخار إلى ليلة بين الكثبان، ننظم كل شيء بأنفسنا.',
    ),
  },
  dining: {
    eyebrow: t('Dining', 'La table', 'Gastronomía', 'المائدة'),
    title: t(
      'Breakfast on the roof, dinner by lantern light',
      'Petit-déjeuner sur le toit, dîner aux lanternes',
      'Desayuno en la azotea, cena a la luz de los faroles',
      'إفطار على السطح وعشاء على ضوء الفوانيس',
    ),
    text: t(
      'Fatima has cooked in this house for twenty-two years. Mornings bring msemen, amlou and Atlas honey; evenings, slow tagines and couscous served in the courtyard as the lanterns are lit.',
      'Fatima cuisine dans cette maison depuis vingt-deux ans. Le matin : msemen, amlou et miel de l’Atlas ; le soir, tajines mijotés et couscous servis dans le patio à l’heure où l’on allume les lanternes.',
      'Fatima lleva veintidós años cocinando en esta casa. Por la mañana, msemen, amlou y miel del Atlas; por la noche, tajines lentos y cuscús servidos en el patio cuando se encienden los faroles.',
      'تطهو فاطمة في هذا البيت منذ اثنين وعشرين عاماً. في الصباح مسمن وأملو وعسل الأطلس، وفي المساء طواجن على نار هادئة وكسكس يقدَّم في الفناء حين تُضاء الفوانيس.',
    ),
    images: [photos.tagine, photos.mezze, photos.plates] as ImageAsset[],
    menuTitle: t('Tonight’s menu', 'Le menu du soir', 'El menú de esta noche', 'قائمة الليلة'),
    menu: [
      {
        course: t('To begin', 'Pour commencer', 'Para empezar', 'للبداية'),
        dish: t(
          'Seven Moroccan salads, warm khobz',
          'Sept salades marocaines, khobz chaud',
          'Siete ensaladas marroquíes, khobz caliente',
          'سبع سلطات مغربية وخبز ساخن',
        ),
      },
      {
        course: t('Soup', 'Soupe', 'Sopa', 'الحساء'),
        dish: t(
          'Harira with dates and chebakia',
          'Harira, dattes et chebakia',
          'Harira con dátiles y chebakia',
          'حريرة بالتمر والشباكية',
        ),
      },
      {
        course: t('Main', 'Plat', 'Principal', 'الطبق الرئيسي'),
        dish: t(
          'Lamb tagine with prunes and toasted almonds',
          'Tajine d’agneau aux pruneaux et amandes grillées',
          'Tajín de cordero con ciruelas y almendras',
          'طاجين لحم بالبرقوق واللوز المحمص',
        ),
      },
      {
        course: t('Sweet', 'Dessert', 'Postre', 'الحلو'),
        dish: t(
          'Orange blossom pastilla, mint tea',
          'Pastilla à la fleur d’oranger, thé à la menthe',
          'Pastela de azahar, té a la menta',
          'بسطيلة بماء الزهر وشاي بالنعناع',
        ),
      },
    ],
    hours: [
      {
        label: t('Breakfast', 'Petit-déjeuner', 'Desayuno', 'الإفطار'),
        value: t('7:30 – 11:00 · rooftop', '7 h 30 – 11 h · terrasse', '7:30 – 11:00 · azotea', '7:30 – 11:00 · السطح'),
      },
      {
        label: t('Dinner', 'Dîner', 'Cena', 'العشاء'),
        value: t(
          '19:30 – 22:00 · courtyard',
          '19 h 30 – 22 h · patio',
          '19:30 – 22:00 · patio',
          '19:30 – 22:00 · الفناء',
        ),
      },
    ],
    price: 38,
    cta: t('Reserve a table', 'Réserver une table', 'Reservar mesa', 'احجز طاولة'),
  },
  reviews: {
    eyebrow: t('Kind words', 'Mots doux', 'Palabras amables', 'كلمات طيبة'),
    title: t(
      'What our guests carry home',
      'Ce que nos hôtes emportent',
      'Lo que nuestros huéspedes se llevan',
      'ما يحمله ضيوفنا معهم',
    ),
  },
  location: {
    eyebrow: t('Location', 'Accès', 'Ubicación', 'الموقع'),
    title: t(
      'In the heart of the old city',
      'Au cœur de la vieille ville',
      'En el corazón de la ciudad vieja',
      'في قلب المدينة القديمة',
    ),
    text: t(
      'Mouassine is the medina’s quiet, artistic quarter: fountains, galleries and the city’s finest craftsmen. Everything worth seeing is a short walk away.',
      'Mouassine est le quartier calme et artistique de la médina : fontaines, galeries et les meilleurs artisans. Tout ce qui compte est à quelques pas.',
      'Mouassine es el barrio tranquilo y artístico de la medina: fuentes, galerías y los mejores artesanos. Todo lo que merece la pena está a un paseo.',
      'المواسين هو الحي الهادئ والفني في المدينة العتيقة: نوافير ومعارض وأمهر الحرفيين. وكل ما يستحق الزيارة على بعد خطوات.',
    ),
    distances: [
      {
        place: t('Le Jardin Secret', 'Le Jardin Secret', 'Le Jardin Secret', 'الحديقة السرية'),
        time: t('3 min walk', '3 min à pied', '3 min a pie', '3 دقائق سيراً'),
      },
      {
        place: t('Jemaa el-Fna', 'Jemaa el-Fna', 'Jemaa el-Fna', 'جامع الفنا'),
        time: t('8 min walk', '8 min à pied', '8 min a pie', '8 دقائق سيراً'),
      },
      {
        place: t('Ben Youssef Madrasa', 'Médersa Ben Youssef', 'Madrasa Ben Youssef', 'مدرسة ابن يوسف'),
        time: t('10 min walk', '10 min à pied', '10 min a pie', '10 دقائق سيراً'),
      },
      {
        place: t('Majorelle Garden', 'Jardin Majorelle', 'Jardín Majorelle', 'حديقة ماجوريل'),
        time: t('12 min by taxi', '12 min en taxi', '12 min en taxi', '12 دقيقة بسيارة الأجرة'),
      },
      {
        place: t(
          'Marrakech Menara Airport',
          'Aéroport de Marrakech-Ménara',
          'Aeropuerto de Marrakech-Menara',
          'مطار مراكش المنارة',
        ),
        time: t('20 min by car', '20 min en voiture', '20 min en coche', '20 دقيقة بالسيارة'),
      },
    ],
    image: photos.jemaa,
    cta: t('How to find us', 'Comment nous trouver', 'Cómo encontrarnos', 'كيف تجدنا'),
  },
  gallery: {
    eyebrow: t('Gallery', 'Galerie', 'Galería', 'المعرض'),
    title: t('A day at Dar Nour', 'Une journée à Dar Nour', 'Un día en Dar Nour', 'يوم في دار نور'),
  },
  offers: {
    eyebrow: t('Offers', 'Offres', 'Ofertas', 'العروض'),
    title: t(
      'Only when you book with us',
      'Uniquement en direct',
      'Solo reservando con nosotros',
      'حصرياً عند الحجز معنا',
    ),
    intro: t(
      'Seasonal invitations, never found on booking platforms.',
      'Des invitations de saison, introuvables sur les plateformes.',
      'Invitaciones de temporada que nunca encontrarás en las plataformas.',
      'دعوات موسمية لا تجدها على منصات الحجز.',
    ),
  },
  bookDirect: {
    eyebrow: t('Book direct', 'Réservez en direct', 'Reserva directo', 'احجز مباشرة'),
    title: t(
      'Book with us, not with a platform',
      'Réservez chez nous, pas sur une plateforme',
      'Reserva con nosotros, no con una plataforma',
      'احجز معنا لا مع منصة',
    ),
    text: t(
      'Booking platforms take up to 18% of every stay. When you book directly, we give that back to you — as a better price and a few things we love to share.',
      'Les plateformes prélèvent jusqu’à 18 % de chaque séjour. En réservant en direct, nous vous le rendons : un meilleur prix et quelques attentions que nous aimons partager.',
      'Las plataformas se quedan hasta un 18 % de cada estancia. Si reservas directamente, te lo devolvemos: mejor precio y algunos detalles que nos encanta compartir.',
      'تقتطع منصات الحجز حتى 18٪ من كل إقامة. عندما تحجز معنا مباشرة نعيد إليك ذلك: سعراً أفضل وبعض اللمسات التي نحب مشاركتها.',
    ),
    perks: [
      {
        icon: 'tea',
        title: t('Welcome mint tea', 'Thé de bienvenue', 'Té de bienvenida', 'شاي الترحيب'),
        text: t(
          'Poured from a height, with almond briouats, the moment you arrive.',
          'Servi de haut, avec des briouates aux amandes, dès votre arrivée.',
          'Servido desde lo alto, con briouats de almendra, nada más llegar.',
          'يُسكب من علٍ مع بريوات اللوز لحظة وصولك.',
        ),
      },
      {
        icon: 'sun',
        title: t('Breakfast included', 'Petit-déjeuner inclus', 'Desayuno incluido', 'الإفطار مشمول'),
        text: t(
          'Fatima’s rooftop breakfast every morning, on us.',
          'Le petit-déjeuner de Fatima sur la terrasse, offert chaque matin.',
          'El desayuno de Fatima en la azotea, invitamos nosotros.',
          'إفطار فاطمة على السطح كل صباح، على حسابنا.',
        ),
      },
      {
        icon: 'clock',
        title: t('Late check-out', 'Départ tardif', 'Salida tardía', 'مغادرة متأخرة'),
        text: t(
          'Keep your room until 3 pm whenever we can.',
          'Gardez votre chambre jusqu’à 15 h dès que possible.',
          'Quédate en tu habitación hasta las 15:00 siempre que podamos.',
          'احتفظ بغرفتك حتى الثالثة عصراً كلما أمكن.',
        ),
      },
      {
        icon: 'gift',
        title: t('Best price, guaranteed', 'Meilleur prix garanti', 'Mejor precio garantizado', 'أفضل سعر مضمون'),
        text: t(
          'Find it cheaper elsewhere and we will match it — and add a hammam.',
          'Moins cher ailleurs ? Nous alignons le prix et offrons un hammam.',
          '¿Más barato en otro sitio? Igualamos el precio y añadimos un hammam.',
          'وجدت سعراً أقل؟ نطابقه ونهديك جلسة حمام.',
        ),
      },
    ] satisfies Perk[],
  },
  cta: {
    eyebrow: t('Your room is waiting', 'Votre chambre vous attend', 'Tu habitación te espera', 'غرفتك في انتظارك'),
    title: t('Come and find the light', 'Venez trouver la lumière', 'Ven a encontrar la luz', 'تعالَ واعثر على النور'),
    text: t(
      'Tell us your dates. We will take care of the rest — from the airport to the last glass of mint tea.',
      'Donnez-nous vos dates. Nous nous occupons du reste, de l’aéroport au dernier verre de thé.',
      'Dinos tus fechas. Nosotros nos ocupamos del resto, del aeropuerto al último vaso de té.',
      'أخبرنا بتواريخك، وسنهتم بالباقي من المطار حتى آخر كأس شاي.',
    ),
    image: photos.plungePool,
  },
  faq: {
    eyebrow: t('Good to know', 'Bon à savoir', 'Bueno saber', 'معلومات مفيدة'),
    title: t('Before you arrive', 'Avant votre arrivée', 'Antes de llegar', 'قبل وصولك'),
  },
  contact: {
    eyebrow: t('Enquire', 'Demande', 'Consulta', 'استفسار'),
    title: t('Ask us anything', 'Posez-nous vos questions', 'Pregúntanos lo que quieras', 'اسألنا ما تشاء'),
    intro: t(
      'Send your dates and we will reply by email.',
      'Envoyez vos dates, nous répondrons par e-mail.',
      'Envíanos tus fechas y te responderemos por correo.',
      'أرسل تواريخك وسنرد عبر البريد الإلكتروني.',
    ),
  },
  directions: {
    eyebrow: t('Finding us', 'Nous trouver', 'Cómo encontrarnos', 'كيف تجدنا'),
    title: t(
      'Five turns from the car park to our door',
      'Cinq virages du parking à notre porte',
      'Cinco giros del aparcamiento a nuestra puerta',
      'خمسة منعطفات من الموقف إلى بابنا',
    ),
    intro: t(
      'Every medina riad is a small adventure to find. Follow these photos — or let us meet you at the car park.',
      'Chaque riad de la médina est une petite aventure à trouver. Suivez ces photos, ou laissez-nous vous attendre au parking.',
      'Encontrar un riad en la medina es una pequeña aventura. Sigue estas fotos o deja que te esperemos en el aparcamiento.',
      'العثور على أي رياض في المدينة العتيقة مغامرة صغيرة. اتبع هذه الصور، أو دعنا ننتظرك في الموقف.',
    ),
    steps: [
      {
        title: t(
          'Arrive at the Mouassine car park',
          'Arrivez au parking de Mouassine',
          'Llega al aparcamiento de Mouassine',
          'الوصول إلى موقف المواسين',
        ),
        text: t(
          'Ask your driver for “Parking Mouassine, Rue Fatima Zohra”. Our porter waits here with a cart when you send us your arrival time.',
          'Demandez au chauffeur « Parking Mouassine, rue Fatima Zohra ». Notre porteur vous y attend avec un chariot si vous nous indiquez votre heure d’arrivée.',
          'Pide al conductor «Parking Mouassine, Rue Fatima Zohra». Nuestro mozo te espera aquí con un carro si nos envías tu hora de llegada.',
          'اطلب من السائق «موقف المواسين، شارع فاطمة الزهراء». ينتظرك حمّالنا هنا بعربة إذا أرسلت لنا وقت وصولك.',
        ),
        image: photos.koutoubia,
      },
      {
        title: t('Walk under the arches', 'Passez sous les arcades', 'Pasa bajo los arcos', 'امشِ تحت الأقواس'),
        text: t(
          'Facing the medina wall, pass through the arched gate on your right and continue straight for 100 metres.',
          'Face au rempart, franchissez la porte en arc sur votre droite et continuez tout droit sur 100 mètres.',
          'Frente a la muralla, cruza la puerta en arco a tu derecha y sigue recto 100 metros.',
          'مواجهاً للسور، ادخل من البوابة المقوسة على يمينك وتابع مستقيماً 100 متر.',
        ),
        image: photos.arches,
      },
      {
        title: t(
          'Turn left at the spice stall',
          'À gauche au marchand d’épices',
          'A la izquierda en el puesto de especias',
          'انعطف يساراً عند بائع التوابل',
        ),
        text: t(
          'When you reach the stall piled with cumin and paprika, turn left into Derb el Ma. The alley narrows — you are on the right track.',
          'Au marchand d’épices aux pyramides de cumin et de paprika, tournez à gauche dans le Derb el Ma. La ruelle se resserre : vous êtes sur la bonne voie.',
          'Al llegar al puesto con montañas de comino y pimentón, gira a la izquierda en Derb el Ma. El callejón se estrecha: vas bien.',
          'عند الكشك المكدس بالكمون والفلفل الأحمر، انعطف يساراً إلى درب الماء. يضيق الزقاق، فأنت على الطريق الصحيح.',
        ),
        image: photos.medinaAlley,
      },
      {
        title: t('Pass the blue fountain', 'Passez la fontaine bleue', 'Pasa la fuente azul', 'تجاوز النافورة الزرقاء'),
        text: t(
          'Continue past the small public fountain with blue tiles. Our door is the fourth on your right after it.',
          'Dépassez la petite fontaine publique aux carreaux bleus. Notre porte est la quatrième sur votre droite.',
          'Sigue después de la pequeña fuente pública de azulejos azules. Nuestra puerta es la cuarta a tu derecha.',
          'تابع بعد النافورة العامة الصغيرة ذات البلاط الأزرق. بابنا هو الرابع على يمينك.',
        ),
        image: photos.blueCourtyard,
      },
      {
        title: t(
          'Knock on the cedar door',
          'Frappez à la porte de cèdre',
          'Llama a la puerta de cedro',
          'اطرق باب الأرز',
        ),
        text: t(
          'Look for the brass hand-of-Fatima knocker and the small plaque “Dar Nour — 12”. Knock twice. Mint tea is already brewing.',
          'Cherchez le heurtoir en laiton en forme de main de Fatma et la petite plaque « Dar Nour — 12 ». Frappez deux fois. Le thé infuse déjà.',
          'Busca la aldaba de latón en forma de mano de Fátima y la placa «Dar Nour — 12». Llama dos veces. El té ya está en el fuego.',
          'ابحث عن مطرقة الباب النحاسية على شكل خميسة واللوحة الصغيرة «دار نور — 12». اطرق مرتين، فالشاي يُحضَّر بالفعل.',
        ),
        image: photos.fountain,
      },
    ] satisfies DirectionStep[],
  },
};

export const footer = {
  story: t(
    'A six-room riad in the Mouassine quarter of Marrakech, built around a courtyard of light.',
    'Un riad de six chambres dans le quartier Mouassine de Marrakech, construit autour d’un patio de lumière.',
    'Un riad de seis habitaciones en el barrio de Mouassine de Marrakech, construido en torno a un patio de luz.',
    'رياض من ست غرف في حي المواسين بمراكش، شُيّد حول فناء من نور.',
  ),
};
