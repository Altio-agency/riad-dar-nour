import type { Experience } from '@/types';
import { photos } from './images';

export const experiences: Experience[] = [
  {
    slug: 'hammam-ritual',
    title: { en: 'The hammam ritual', fr: 'Le rituel du hammam', es: 'El ritual del hammam', ar: 'طقوس الحمام' },
    summary: {
      en: 'Black soap, eucalyptus steam and a kessa scrub in our private marble hammam, followed by an argan-oil massage and mint tea.',
      fr: 'Savon noir, vapeur d’eucalyptus et gommage au kessa dans notre hammam privé en marbre, suivis d’un massage à l’argan et d’un thé à la menthe.',
      es: 'Jabón negro, vapor de eucalipto y exfoliación con kessa en nuestro hammam privado de mármol, seguidos de un masaje con argán y té a la menta.',
      ar: 'صابون بلدي وبخار الأوكالبتوس وتقشير بالكيس في حمامنا الرخامي الخاص، يليه تدليك بزيت الأركان وشاي بالنعناع.',
    },
    duration: { en: '90 minutes', fr: '90 minutes', es: '90 minutos', ar: '90 دقيقة' },
    price: 65,
    image: photos.hammam,
    category: { en: 'Wellbeing', fr: 'Bien-être', es: 'Bienestar', ar: 'العناية' },
  },
  {
    slug: 'cooking-with-fatima',
    title: { en: 'Cooking with Fatima', fr: 'Cuisiner avec Fatima', es: 'Cocinar con Fatima', ar: 'الطبخ مع فاطمة' },
    summary: {
      en: 'Shop the spice souk with our head cook, then learn her lamb tagine, zaalouk and msemen in the riad kitchen — and eat everything you make.',
      fr: 'Faites le marché aux épices avec notre cheffe, puis apprenez son tajine d’agneau, son zaalouk et ses msemen — et dégustez tout ce que vous préparez.',
      es: 'Recorre el zoco de especias con nuestra cocinera y aprende su tajín de cordero, zaalouk y msemen en la cocina del riad — y cómete todo lo que prepares.',
      ar: 'تسوّق في سوق التوابل مع طاهيتنا، ثم تعلّم طاجين اللحم والزعلوك والمسمن في مطبخ الرياض، وتذوّق كل ما تحضّره.',
    },
    duration: { en: 'Half day', fr: 'Une demi-journée', es: 'Medio día', ar: 'نصف يوم' },
    price: 75,
    image: photos.tagine,
    category: { en: 'Culinary', fr: 'Gastronomie', es: 'Gastronomía', ar: 'الطبخ' },
  },
  {
    slug: 'medina-walk',
    title: { en: 'The hidden medina', fr: 'La médina secrète', es: 'La medina oculta', ar: 'المدينة العتيقة الخفية' },
    summary: {
      en: 'A morning with Youssef, born three alleys away: craftsmen’s workshops, a 16th-century fondouk and the best msemen stall in town.',
      fr: 'Une matinée avec Youssef, né trois ruelles plus loin : ateliers d’artisans, fondouk du XVIᵉ siècle et le meilleur stand de msemen de la ville.',
      es: 'Una mañana con Youssef, nacido a tres callejones de aquí: talleres de artesanos, un fondouk del siglo XVI y el mejor puesto de msemen de la ciudad.',
      ar: 'صباح مع يوسف المولود على بعد ثلاثة أزقة: ورشات الحرفيين، وفندق من القرن السادس عشر، وأشهى مسمن في المدينة.',
    },
    duration: { en: '3 hours', fr: '3 heures', es: '3 horas', ar: '3 ساعات' },
    price: 40,
    image: photos.medinaAlley,
    category: { en: 'Culture', fr: 'Culture', es: 'Cultura', ar: 'الثقافة' },
  },
  {
    slug: 'atlas-day',
    title: { en: 'A day in the Atlas', fr: 'Une journée dans l’Atlas', es: 'Un día en el Atlas', ar: 'يوم في الأطلس' },
    summary: {
      en: 'Leave the city at dawn for Berber villages, terraced valleys and lunch with a family in Imlil, back by sunset.',
      fr: 'Quittez la ville à l’aube pour les villages berbères et les vallées en terrasses, déjeunez en famille à Imlil, retour au coucher du soleil.',
      es: 'Sal de la ciudad al alba hacia aldeas bereberes y valles en terrazas, almuerza con una familia en Imlil y vuelve al atardecer.',
      ar: 'غادر المدينة فجراً نحو القرى الأمازيغية والوديان المدرجة، وتناول الغداء مع عائلة في إمليل، والعودة عند الغروب.',
    },
    duration: { en: 'Full day', fr: 'Journée complète', es: 'Día completo', ar: 'يوم كامل' },
    price: 95,
    image: photos.koutoubia,
    category: { en: 'Excursion', fr: 'Excursion', es: 'Excursión', ar: 'رحلة' },
  },
  {
    slug: 'sahara-nights',
    title: {
      en: 'Three nights to the Sahara',
      fr: 'Trois nuits vers le Sahara',
      es: 'Tres noches hacia el Sáhara',
      ar: 'ثلاث ليالٍ إلى الصحراء',
    },
    summary: {
      en: 'Over the Tizi n’Tichka pass to Aït Benhaddou and the Dadès gorges, then a night under the stars in a private camp at Erg Chebbi.',
      fr: 'Par le col du Tizi n’Tichka jusqu’à Aït Benhaddou et les gorges du Dadès, puis une nuit sous les étoiles dans un camp privé de l’Erg Chebbi.',
      es: 'Por el puerto de Tizi n’Tichka hasta Aït Benhaddou y las gargantas del Dadès, y una noche bajo las estrellas en un campamento privado en Erg Chebbi.',
      ar: 'عبر ممر تيزي نتيشكا إلى آيت بن حدو ومضايق دادس، ثم ليلة تحت النجوم في مخيم خاص بعرق الشبي.',
    },
    duration: { en: '3 nights', fr: '3 nuits', es: '3 noches', ar: '3 ليالٍ' },
    price: 420,
    image: photos.kasbah,
    category: { en: 'Journey', fr: 'Voyage', es: 'Viaje', ar: 'رحلة طويلة' },
  },
  {
    slug: 'rooftop-yoga',
    title: {
      en: 'Sunrise yoga on the roof',
      fr: 'Yoga au lever du soleil',
      es: 'Yoga al amanecer en la azotea',
      ar: 'يوغا الشروق على السطح',
    },
    summary: {
      en: 'A gentle hour of movement as the call to prayer drifts over the rooftops, then fresh orange juice by the plunge pool.',
      fr: 'Une heure de mouvement doux tandis que l’appel à la prière flotte sur les toits, puis un jus d’orange frais au bord du bassin.',
      es: 'Una hora de movimiento suave mientras la llamada a la oración flota sobre los tejados, y después zumo de naranja junto a la piscina.',
      ar: 'ساعة من الحركة اللطيفة بينما يتردد الأذان فوق الأسطح، ثم عصير برتقال طازج بجانب المسبح.',
    },
    duration: { en: '60 minutes', fr: '60 minutes', es: '60 minutos', ar: '60 دقيقة' },
    image: photos.whiteArches,
    category: { en: 'Wellbeing', fr: 'Bien-être', es: 'Bienestar', ar: 'العناية' },
  },
];
