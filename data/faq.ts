import type { FaqItem } from '@/types';

export const faq: FaqItem[] = [
  {
    id: 'find-riad',
    category: 'arrival',
    question: {
      en: 'Can a taxi drop us at the door?',
      fr: 'Un taxi peut-il nous déposer devant la porte ?',
      es: '¿Puede un taxi dejarnos en la puerta?',
      ar: 'هل يمكن لسيارة الأجرة إيصالنا إلى الباب؟',
    },
    answer: {
      en: 'Cars cannot enter the medina’s narrow alleys. Your driver stops at the Mouassine car park, four minutes’ walk away, where one of our team meets you with a cart for your luggage. Our photo directions show every turn.',
      fr: 'Les voitures ne peuvent pas entrer dans les ruelles de la médina. Votre chauffeur s’arrête au parking de Mouassine, à quatre minutes à pied, où un membre de l’équipe vous accueille avec un chariot pour vos bagages. Nos indications en photos montrent chaque virage.',
      es: 'Los coches no pueden entrar en los estrechos callejones de la medina. Tu conductor se detiene en el aparcamiento de Mouassine, a cuatro minutos a pie, donde alguien del equipo te recibe con un carro para el equipaje. Nuestras indicaciones con fotos muestran cada giro.',
      ar: 'لا يمكن للسيارات دخول أزقة المدينة الضيقة. يتوقف السائق في موقف المواسين على بعد أربع دقائق سيراً، حيث يستقبلك أحد أفراد فريقنا بعربة للأمتعة. وتوضح إرشاداتنا المصورة كل منعطف.',
    },
  },
  {
    id: 'airport-transfer',
    category: 'arrival',
    question: {
      en: 'Do you arrange airport transfers?',
      fr: 'Organisez-vous les transferts depuis l’aéroport ?',
      es: '¿Organizáis traslados desde el aeropuerto?',
      ar: 'هل توفرون النقل من المطار وإليه؟',
    },
    answer: {
      en: 'Yes. A private driver meets you in arrivals with your name for €20 per car (up to four guests), day or night. Just send us your flight number.',
      fr: 'Oui. Un chauffeur privé vous attend aux arrivées avec votre nom pour 20 € par véhicule (jusqu’à quatre personnes), de jour comme de nuit. Envoyez-nous simplement votre numéro de vol.',
      es: 'Sí. Un conductor privado te espera en llegadas con tu nombre por 20 € por coche (hasta cuatro personas), de día o de noche. Solo envíanos tu número de vuelo.',
      ar: 'نعم. يستقبلك سائق خاص في صالة الوصول حاملاً اسمك مقابل 20 يورو للسيارة (حتى أربعة ضيوف)، ليلاً أو نهاراً. فقط أرسل لنا رقم رحلتك.',
    },
  },
  {
    id: 'check-in',
    category: 'stay',
    question: {
      en: 'What are the check-in and check-out times?',
      fr: 'Quels sont les horaires d’arrivée et de départ ?',
      es: '¿Cuál es el horario de entrada y salida?',
      ar: 'ما هي أوقات تسجيل الوصول والمغادرة؟',
    },
    answer: {
      en: 'Rooms are ready from 2 pm and we ask you to leave them by noon. Arriving early or flying late? Leave your bags with us, use the hammam showers and enjoy the roof. Direct bookings get a late check-out whenever possible.',
      fr: 'Les chambres sont prêtes dès 14 h et à libérer avant midi. Arrivée matinale ou vol tardif ? Laissez vos bagages, profitez des douches du hammam et de la terrasse. Les réservations directes bénéficient d’un départ tardif dès que possible.',
      es: 'Las habitaciones están listas desde las 14:00 y deben dejarse antes del mediodía. ¿Llegas pronto o vuelas tarde? Deja tus maletas, usa las duchas del hammam y disfruta de la azotea. Las reservas directas tienen salida tardía siempre que sea posible.',
      ar: 'تكون الغرف جاهزة ابتداءً من الثانية ظهراً، ونرجو إخلاءها قبل الظهر. هل تصل مبكراً أو تغادر متأخراً؟ اترك أمتعتك لدينا واستخدم حمامات الحمّام واستمتع بالسطح. الحجوزات المباشرة تحظى بمغادرة متأخرة كلما أمكن.',
    },
  },
  {
    id: 'children',
    category: 'stay',
    question: {
      en: 'Are children welcome?',
      fr: 'Les enfants sont-ils les bienvenus ?',
      es: '¿Se admiten niños?',
      ar: 'هل الأطفال مرحب بهم؟',
    },
    answer: {
      en: 'Very welcome. The Majorelle Family Suite sleeps four, cots are free, and Fatima makes a mean chocolate msemen. Please note the riad has open stairs and a rooftop plunge pool, so little ones need a watchful eye.',
      fr: 'Très bienvenus. La Suite Familiale Majorelle accueille quatre personnes, les lits bébé sont gratuits et Fatima prépare de délicieux msemen au chocolat. Le riad a des escaliers ouverts et un bassin sur le toit : les petits doivent être surveillés.',
      es: 'Muy bienvenidos. La Suite Familiar Majorelle es para cuatro, las cunas son gratuitas y Fatima prepara unos msemen de chocolate irresistibles. El riad tiene escaleras abiertas y una piscina en la azotea, así que los pequeños necesitan supervisión.',
      ar: 'مرحب بهم جداً. يتسع جناح ماجوريل العائلي لأربعة أشخاص، وأسرّة الرضع مجانية، وتحضّر فاطمة مسمناً بالشوكولاتة لذيذاً. يرجى الانتباه إلى أن الرياض يحتوي على أدراج مفتوحة ومسبح على السطح.',
    },
  },
  {
    id: 'accessibility',
    category: 'stay',
    question: {
      en: 'Is the riad accessible?',
      fr: 'Le riad est-il accessible ?',
      es: '¿Es accesible el riad?',
      ar: 'هل الرياض مهيأ لذوي الاحتياجات الخاصة؟',
    },
    answer: {
      en: 'Suite Nour is on the ground floor with a single small step from the courtyard. Other rooms are reached by traditional stairs and there is no lift. Tell us what you need and we will plan around it.',
      fr: 'La Suite Nour est au rez-de-chaussée, avec une seule petite marche depuis le patio. Les autres chambres sont accessibles par des escaliers traditionnels, sans ascenseur. Dites-nous vos besoins, nous nous organiserons.',
      es: 'La Suite Nour está en la planta baja, con un solo escalón desde el patio. Al resto se accede por escaleras tradicionales y no hay ascensor. Cuéntanos lo que necesitas y lo organizaremos.',
      ar: 'يقع جناح نور في الطابق الأرضي بدرجة صغيرة واحدة من الفناء. أما بقية الغرف فيُصعد إليها عبر أدراج تقليدية ولا يوجد مصعد. أخبرنا باحتياجاتك وسنرتب كل شيء.',
    },
  },
  {
    id: 'payment',
    category: 'booking',
    question: {
      en: 'How do payment and cancellation work?',
      fr: 'Comment fonctionnent le paiement et l’annulation ?',
      es: '¿Cómo funcionan el pago y la cancelación?',
      ar: 'كيف يتم الدفع والإلغاء؟',
    },
    answer: {
      en: 'We hold your booking with a 30% deposit and you settle the balance on departure by card or cash (euros or dirhams). Cancel free of charge up to 14 days before arrival.',
      fr: 'Nous confirmons votre réservation avec un acompte de 30 %, le solde se règle au départ par carte ou en espèces (euros ou dirhams). Annulation gratuite jusqu’à 14 jours avant l’arrivée.',
      es: 'Confirmamos tu reserva con un depósito del 30 % y el resto se paga a la salida con tarjeta o en efectivo (euros o dírhams). Cancelación gratuita hasta 14 días antes de la llegada.',
      ar: 'نؤكد حجزك بعربون قدره 30٪، ويُسدد الباقي عند المغادرة بالبطاقة أو نقداً (يورو أو درهم). الإلغاء مجاني حتى 14 يوماً قبل الوصول.',
    },
  },
  {
    id: 'book-direct',
    category: 'booking',
    question: {
      en: 'Why book directly with you?',
      fr: 'Pourquoi réserver directement chez vous ?',
      es: '¿Por qué reservar directamente con vosotros?',
      ar: 'لماذا الحجز المباشر معكم؟',
    },
    answer: {
      en: 'It is always cheaper than the booking platforms, and it includes breakfast, a welcome mint tea and a late check-out whenever we can. You also talk to us, not a call centre.',
      fr: 'C’est toujours moins cher que sur les plateformes, et cela inclut le petit-déjeuner, un thé de bienvenue et un départ tardif dès que possible. Et c’est à nous que vous parlez, pas à un centre d’appels.',
      es: 'Siempre es más barato que en las plataformas e incluye desayuno, té de bienvenida y salida tardía siempre que podamos. Además, hablas con nosotros, no con un centro de llamadas.',
      ar: 'إنه دائماً أرخص من منصات الحجز، ويشمل الإفطار وشاي الترحيب والمغادرة المتأخرة كلما أمكن. وتتحدث معنا مباشرة، لا مع مركز اتصال.',
    },
  },
  {
    id: 'dinner',
    category: 'dining',
    question: {
      en: 'Can we have dinner at the riad?',
      fr: 'Peut-on dîner au riad ?',
      es: '¿Podemos cenar en el riad?',
      ar: 'هل يمكننا تناول العشاء في الرياض؟',
    },
    answer: {
      en: 'Yes — Fatima cooks a four-course Moroccan dinner each evening, served in the courtyard or on the roof. Let us know by noon. Vegetarian, vegan and gluten-free menus are a pleasure, and wine is available.',
      fr: 'Oui — Fatima prépare chaque soir un dîner marocain en quatre plats, servi dans le patio ou sur la terrasse. Prévenez-nous avant midi. Menus végétarien, végan et sans gluten avec plaisir, et vins disponibles.',
      es: 'Sí: Fatima cocina cada noche una cena marroquí de cuatro platos, servida en el patio o en la azotea. Avísanos antes del mediodía. Menús vegetarianos, veganos y sin gluten con gusto, y hay vino disponible.',
      ar: 'نعم، تطهو فاطمة كل مساء عشاءً مغربياً من أربعة أطباق يقدَّم في الفناء أو على السطح. أخبرنا قبل الظهر. يسعدنا تحضير قوائم نباتية وخالية من الغلوتين.',
    },
  },
];
