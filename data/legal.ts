import type { LocalizedText } from '@/types';

/**
 * Template legal pages. This is example text with [placeholders], not legal
 * advice. A lawyer must review it before a real launch.
 */
const t = (en: string, fr: string, es: string, ar: string): LocalizedText => ({ en, fr, es, ar });

export interface LegalPage {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  sections: { heading: LocalizedText; text: LocalizedText }[];
}

export const legalNotice = t(
  'Template text. Replace every [placeholder] and have a lawyer review this page before launch. This is not legal advice.',
  'Texte modèle. Remplacez chaque [élément entre crochets] et faites relire cette page par un juriste avant la mise en ligne. Ceci n’est pas un conseil juridique.',
  'Texto de plantilla. Sustituye cada [marcador] y pide a un abogado que revise esta página antes de publicarla. No es asesoramiento jurídico.',
  'نص نموذجي. استبدل كل ما بين [قوسين] واطلب من محامٍ مراجعة هذه الصفحة قبل النشر. هذا ليس استشارة قانونية.',
);

export const legalPages: LegalPage[] = [
  {
    slug: 'privacy',
    title: t('Privacy policy', 'Politique de confidentialité', 'Política de privacidad', 'سياسة الخصوصية'),
    description: t(
      'What personal data we collect, why, and how long we keep it.',
      'Les données personnelles que nous collectons, pourquoi et pendant combien de temps.',
      'Qué datos personales recogemos, por qué y cuánto tiempo los guardamos.',
      'البيانات الشخصية التي نجمعها وسبب جمعها ومدة الاحتفاظ بها.',
    ),
    sections: [
      {
        heading: t('Who is responsible', 'Qui est responsable', 'Quién es el responsable', 'الجهة المسؤولة'),
        text: t(
          '[Company name], [address], is responsible for your data. Contact: [privacy email].',
          '[Raison sociale], [adresse], est responsable de vos données. Contact : [e-mail].',
          '[Razón social], [dirección], es responsable de tus datos. Contacto: [correo].',
          '[اسم الشركة]، [العنوان]، مسؤولة عن بياناتك. للتواصل: [البريد الإلكتروني].',
        ),
      },
      {
        heading: t('What we collect', 'Ce que nous collectons', 'Qué recogemos', 'ما نجمعه'),
        text: t(
          'When you send an enquiry we receive your name, email, phone number if you give it, dates, number of guests and message.',
          'Lorsque vous envoyez une demande, nous recevons votre nom, votre e-mail, votre téléphone si vous l’indiquez, vos dates, le nombre de voyageurs et votre message.',
          'Cuando envías una consulta recibimos tu nombre, correo, teléfono si lo indicas, fechas, número de huéspedes y mensaje.',
          'عند إرسال طلب نتلقى اسمك وبريدك الإلكتروني ورقم هاتفك إن ذكرته والتواريخ وعدد الضيوف ورسالتك.',
        ),
      },
      {
        heading: t('Why and how long', 'Pourquoi et combien de temps', 'Por qué y cuánto tiempo', 'السبب والمدة'),
        text: t(
          'We use this data only to answer you and manage your stay. We delete enquiries after [number] months unless the law requires us to keep them.',
          'Nous utilisons ces données uniquement pour vous répondre et gérer votre séjour. Les demandes sont supprimées après [nombre] mois, sauf obligation légale.',
          'Usamos estos datos solo para responderte y gestionar tu estancia. Borramos las consultas a los [número] meses, salvo obligación legal.',
          'نستخدم هذه البيانات فقط للرد عليك وإدارة إقامتك. نحذف الطلبات بعد [عدد] أشهر ما لم يلزمنا القانون بالاحتفاظ بها.',
        ),
      },
      {
        heading: t('Who can see it', 'Qui peut les voir', 'Quién puede verlos', 'من يمكنه الاطلاع عليها'),
        text: t(
          'Our team and the services that run this website: [hosting provider], [database provider], [email provider]. We do not sell your data.',
          'Notre équipe et les services qui font fonctionner ce site : [hébergeur], [base de données], [service e-mail]. Nous ne vendons pas vos données.',
          'Nuestro equipo y los servicios que hacen funcionar esta web: [alojamiento], [base de datos], [correo]. No vendemos tus datos.',
          'فريقنا والخدمات التي تشغّل هذا الموقع: [مزود الاستضافة]، [مزود قاعدة البيانات]، [مزود البريد]. لا نبيع بياناتك.',
        ),
      },
      {
        heading: t('Your rights', 'Vos droits', 'Tus derechos', 'حقوقك'),
        text: t(
          'You can ask to see, correct or delete your data. You can also complain to [data protection authority].',
          'Vous pouvez demander à consulter, corriger ou supprimer vos données. Vous pouvez aussi saisir [autorité de protection des données].',
          'Puedes pedir ver, corregir o borrar tus datos. También puedes reclamar ante [autoridad de protección de datos].',
          'يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها. كما يمكنك تقديم شكوى إلى [هيئة حماية البيانات].',
        ),
      },
    ],
  },
  {
    slug: 'terms',
    title: t('Terms of use', 'Conditions d’utilisation', 'Condiciones de uso', 'شروط الاستخدام'),
    description: t(
      'The rules for using this website.',
      'Les règles d’utilisation de ce site.',
      'Las reglas de uso de este sitio web.',
      'قواعد استخدام هذا الموقع.',
    ),
    sections: [
      {
        heading: t('Using this website', 'Utilisation du site', 'Uso del sitio', 'استخدام الموقع'),
        text: t(
          'You may browse this website and send enquiries for personal use. Do not misuse it, disturb it or try to access parts that are not public.',
          'Vous pouvez consulter ce site et envoyer des demandes à titre personnel. N’en faites pas un usage abusif, ne le perturbez pas et n’essayez pas d’accéder aux parties non publiques.',
          'Puedes consultar esta web y enviar consultas para uso personal. No hagas un mal uso de ella ni intentes acceder a partes no públicas.',
          'يمكنك تصفح هذا الموقع وإرسال الطلبات للاستخدام الشخصي. لا تسئ استخدامه ولا تحاول الوصول إلى أجزاء غير عامة.',
        ),
      },
      {
        heading: t('Content', 'Contenu', 'Contenido', 'المحتوى'),
        text: t(
          'Texts and photos belong to [company name] or their authors. Ask us before you reuse them.',
          'Les textes et photos appartiennent à [raison sociale] ou à leurs auteurs. Demandez-nous avant de les réutiliser.',
          'Los textos y fotos pertenecen a [razón social] o a sus autores. Pregúntanos antes de reutilizarlos.',
          'النصوص والصور ملك لـ[اسم الشركة] أو لأصحابها. اطلب إذننا قبل إعادة استخدامها.',
        ),
      },
      {
        heading: t('Law', 'Droit applicable', 'Ley aplicable', 'القانون'),
        text: t(
          'These terms follow the law of [country]. The courts of [city] are competent, unless consumer law says otherwise.',
          'Ces conditions sont régies par le droit de [pays]. Les tribunaux de [ville] sont compétents, sauf règle contraire du droit de la consommation.',
          'Estas condiciones se rigen por la ley de [país]. Son competentes los tribunales de [ciudad], salvo que la ley de consumo disponga otra cosa.',
          'تخضع هذه الشروط لقانون [البلد]. وتختص محاكم [المدينة] ما لم ينص قانون المستهلك على خلاف ذلك.',
        ),
      },
    ],
  },
  {
    slug: 'booking-terms',
    title: t('Booking terms', 'Conditions de réservation', 'Condiciones de reserva', 'شروط الحجز'),
    description: t(
      'Deposit, payment, cancellation and house rules.',
      'Acompte, paiement, annulation et règles de la maison.',
      'Depósito, pago, cancelación y normas de la casa.',
      'العربون والدفع والإلغاء وقواعد البيت.',
    ),
    sections: [
      {
        heading: t(
          'When a booking is confirmed',
          'Confirmation de la réservation',
          'Cuándo se confirma una reserva',
          'متى يتأكد الحجز',
        ),
        text: t(
          'An enquiry is not a booking. Your booking is confirmed when we write to you to confirm it and receive the 30% deposit.',
          'Une demande n’est pas une réservation. Elle est confirmée lorsque nous vous l’écrivons et recevons l’acompte de 30 %.',
          'Una consulta no es una reserva. Se confirma cuando te lo comunicamos por escrito y recibimos el depósito del 30 %.',
          'الطلب ليس حجزاً. يتأكد حجزك عندما نؤكده لك كتابياً ونستلم عربوناً قدره 30٪.',
        ),
      },
      {
        heading: t('Payment', 'Paiement', 'Pago', 'الدفع'),
        text: t(
          'The balance is paid at the riad on departure, by card or in cash. Prices in other currencies are approximate. Tourist tax: [amount].',
          'Le solde se règle au riad au départ, par carte ou en espèces. Les prix en autres devises sont indicatifs. Taxe de séjour : [montant].',
          'El resto se paga en el riad a la salida, con tarjeta o en efectivo. Los precios en otras monedas son aproximados. Tasa turística: [importe].',
          'يُدفع الباقي في الرياض عند المغادرة بالبطاقة أو نقداً. الأسعار بالعملات الأخرى تقريبية. الضريبة السياحية: [المبلغ].',
        ),
      },
      {
        heading: t('Cancellation', 'Annulation', 'Cancelación', 'الإلغاء'),
        text: t(
          'Cancel free of charge up to 14 days before arrival. After that, we keep [amount or percentage].',
          'Annulation gratuite jusqu’à 14 jours avant l’arrivée. Ensuite, nous conservons [montant ou pourcentage].',
          'Cancelación gratuita hasta 14 días antes de la llegada. Después retenemos [importe o porcentaje].',
          'الإلغاء مجاني حتى 14 يوماً قبل الوصول. بعد ذلك نحتفظ بـ[مبلغ أو نسبة].',
        ),
      },
      {
        heading: t('House rules', 'Règles de la maison', 'Normas de la casa', 'قواعد البيت'),
        text: t(
          'Check-in from 14:00, check-out by 12:00. Children need an adult near the stairs and the pool. [Smoking, pets and noise rules].',
          'Arrivée dès 14 h, départ avant 12 h. Les enfants doivent être accompagnés près des escaliers et du bassin. [Règles tabac, animaux, bruit].',
          'Entrada desde las 14:00, salida antes de las 12:00. Los niños necesitan un adulto cerca de las escaleras y la piscina. [Tabaco, mascotas y ruido].',
          'الوصول ابتداءً من 14:00 والمغادرة قبل 12:00. يجب مرافقة الأطفال قرب الأدراج والمسبح. [قواعد التدخين والحيوانات والضوضاء].',
        ),
      },
    ],
  },
  {
    slug: 'cookies',
    title: t('Cookies and storage', 'Cookies et stockage', 'Cookies y almacenamiento', 'ملفات الارتباط والتخزين'),
    description: t(
      'This website uses no advertising or analytics cookies.',
      'Ce site n’utilise aucun cookie publicitaire ou statistique.',
      'Esta web no usa cookies publicitarias ni analíticas.',
      'لا يستخدم هذا الموقع ملفات ارتباط إعلانية أو إحصائية.',
    ),
    sections: [
      {
        heading: t('What we store', 'Ce que nous stockons', 'Qué guardamos', 'ما نخزنه'),
        text: t(
          'Your browser remembers your theme, currency, language, and whether you closed the offer window. We do not use this to follow you.',
          'Votre navigateur retient le thème, la devise, la langue et la fermeture de la fenêtre d’offre. Nous ne l’utilisons pas pour vous suivre.',
          'Tu navegador recuerda el tema, la moneda, el idioma y si cerraste la ventana de oferta. No lo usamos para seguirte.',
          'يتذكر متصفحك المظهر والعملة واللغة وإغلاق نافذة العرض. لا نستخدم ذلك لتتبعك.',
        ),
      },
      {
        heading: t('Google Maps', 'Google Maps', 'Google Maps', 'خرائط Google'),
        text: t(
          'The map loads only when you click to show it. Google may then set its own cookies.',
          'La carte ne se charge que si vous cliquez pour l’afficher. Google peut alors déposer ses propres cookies.',
          'El mapa solo se carga si haces clic para mostrarlo. Google puede entonces usar sus propias cookies.',
          'لا تُحمَّل الخريطة إلا عند النقر لعرضها. وقد يضع Google حينها ملفات الارتباط الخاصة به.',
        ),
      },
      {
        heading: t('Your choice', 'Votre choix', 'Tu elección', 'خيارك'),
        text: t(
          'You can remove this data at any time by clearing the website data in your browser. If we add analytics later, we will ask you first.',
          'Vous pouvez supprimer ces données à tout moment dans votre navigateur. Si nous ajoutons des statistiques, nous vous demanderons d’abord votre accord.',
          'Puedes borrar estos datos en cualquier momento desde tu navegador. Si añadimos analítica, te preguntaremos antes.',
          'يمكنك حذف هذه البيانات في أي وقت من متصفحك. إذا أضفنا أدوات إحصائية لاحقاً فسنطلب موافقتك أولاً.',
        ),
      },
    ],
  },
  {
    slug: 'legal-notice',
    title: t('Legal notice', 'Mentions légales', 'Aviso legal', 'إشعار قانوني'),
    description: t(
      'Who publishes and hosts this website.',
      'Éditeur et hébergeur de ce site.',
      'Quién publica y aloja esta web.',
      'ناشر الموقع ومستضيفه.',
    ),
    sections: [
      {
        heading: t('Publisher', 'Éditeur', 'Editor', 'الناشر'),
        text: t(
          '[Company name], [legal form], [registration number], [address], [phone], [email]. Director: [name].',
          '[Raison sociale], [forme juridique], [numéro d’immatriculation], [adresse], [téléphone], [e-mail]. Directeur : [nom].',
          '[Razón social], [forma jurídica], [número de registro], [dirección], [teléfono], [correo]. Responsable: [nombre].',
          '[اسم الشركة]، [الشكل القانوني]، [رقم التسجيل]، [العنوان]، [الهاتف]، [البريد]. المدير: [الاسم].',
        ),
      },
      {
        heading: t('Host', 'Hébergeur', 'Alojamiento', 'الاستضافة'),
        text: t(
          '[Hosting provider], [address of the hosting provider].',
          '[Hébergeur], [adresse de l’hébergeur].',
          '[Proveedor de alojamiento], [dirección].',
          '[مزود الاستضافة]، [عنوانه].',
        ),
      },
      {
        heading: t('Photos', 'Photos', 'Fotos', 'الصور'),
        text: t(
          'The photos on this demo website are placeholders from Unsplash. They do not show a real property.',
          'Les photos de ce site de démonstration viennent d’Unsplash. Elles ne montrent pas un établissement réel.',
          'Las fotos de esta demostración son de Unsplash. No muestran un alojamiento real.',
          'صور هذا الموقع التجريبي من Unsplash ولا تُظهر مكاناً حقيقياً.',
        ),
      },
    ],
  },
  {
    slug: 'accessibility',
    title: t(
      'Accessibility statement',
      'Déclaration d’accessibilité',
      'Declaración de accesibilidad',
      'بيان إمكانية الوصول',
    ),
    description: t(
      'How we make this website usable for everyone.',
      'Comment nous rendons ce site utilisable par tous.',
      'Cómo hacemos que esta web sirva para todos.',
      'كيف نجعل هذا الموقع صالحاً للجميع.',
    ),
    sections: [
      {
        heading: t('Our goal', 'Notre objectif', 'Nuestro objetivo', 'هدفنا'),
        text: t(
          'We aim for the WCAG 2.1 level AA standard. This website has not had an independent audit yet.',
          'Nous visons le niveau AA des WCAG 2.1. Ce site n’a pas encore fait l’objet d’un audit indépendant.',
          'Nuestro objetivo es el nivel AA de WCAG 2.1. Esta web aún no ha tenido una auditoría independiente.',
          'نسعى إلى استيفاء معيار WCAG 2.1 بمستوى AA. لم يخضع الموقع بعد لتدقيق مستقل.',
        ),
      },
      {
        heading: t('Tell us about a problem', 'Signaler un problème', 'Cuéntanos un problema', 'أبلغنا عن مشكلة'),
        text: t(
          'If something is hard to use, write to [accessibility email]. We will answer within [number] days.',
          'Si quelque chose est difficile à utiliser, écrivez à [e-mail]. Nous répondrons sous [nombre] jours.',
          'Si algo te resulta difícil de usar, escribe a [correo]. Responderemos en [número] días.',
          'إذا واجهت صعوبة في الاستخدام فاكتب إلى [البريد]. سنرد خلال [عدد] أيام.',
        ),
      },
    ],
  },
  {
    slug: 'data-request',
    title: t('Request your data', 'Demander vos données', 'Solicita tus datos', 'طلب بياناتك'),
    description: t(
      'Ask for a copy, a correction or the deletion of your data.',
      'Demandez une copie, une correction ou la suppression de vos données.',
      'Pide una copia, una corrección o el borrado de tus datos.',
      'اطلب نسخة من بياناتك أو تصحيحها أو حذفها.',
    ),
    sections: [
      {
        heading: t('How to ask', 'Comment faire', 'Cómo pedirlo', 'كيفية الطلب'),
        text: t(
          'Write to [privacy email] from the address you used for your enquiry. Say if you want a copy, a correction or a deletion.',
          'Écrivez à [e-mail] depuis l’adresse utilisée pour votre demande. Précisez si vous voulez une copie, une correction ou une suppression.',
          'Escribe a [correo] desde la dirección que usaste en tu consulta. Indica si quieres una copia, una corrección o el borrado.',
          'اكتب إلى [البريد] من العنوان الذي استخدمته في طلبك، واذكر إن كنت تريد نسخة أو تصحيحاً أو حذفاً.',
        ),
      },
      {
        heading: t('What happens next', 'Et ensuite', 'Qué pasa después', 'ما يحدث بعد ذلك'),
        text: t(
          'We may ask you to confirm who you are. We answer within [number] days, free of charge.',
          'Nous pouvons vous demander de confirmer votre identité. Nous répondons gratuitement sous [nombre] jours.',
          'Podemos pedirte que confirmes tu identidad. Respondemos gratis en [número] días.',
          'قد نطلب منك تأكيد هويتك. نرد مجاناً خلال [عدد] أيام.',
        ),
      },
    ],
  },
];

export function getLegalPage(slug: string): LegalPage | undefined {
  return legalPages.find((page) => page.slug === slug);
}
