import type { Offer } from '@/types';
import { photos } from './images';

export const offers: Offer[] = [
  {
    slug: 'book-direct',
    title: {
      en: '10% off when you book direct',
      fr: '-10 % en réservant en direct',
      es: '10 % de descuento reservando directo',
      ar: 'خصم 10٪ عند الحجز المباشر',
    },
    description: {
      en: 'Our best rate, plus breakfast on the roof, a welcome mint tea and a late check-out whenever we can.',
      fr: 'Notre meilleur tarif, le petit-déjeuner sur la terrasse, un thé de bienvenue et un départ tardif dès que possible.',
      es: 'Nuestra mejor tarifa, desayuno en la azotea, té de bienvenida y salida tardía siempre que sea posible.',
      ar: 'أفضل أسعارنا، مع الإفطار على السطح، وشاي ترحيبي، ومغادرة متأخرة كلما أمكن.',
    },
    conditions: {
      en: 'Use the code when you enquire or book online. Not combinable with other offers.',
      fr: 'Indiquez le code lors de votre demande ou réservation en ligne. Non cumulable.',
      es: 'Indica el código al consultar o reservar en línea. No acumulable.',
      ar: 'استخدم الرمز عند الاستفسار أو الحجز عبر الإنترنت. لا يُجمع مع عروض أخرى.',
    },
    image: photos.fountain,
    discountPercent: 10,
    code: 'DIRECT10',
    validFrom: '2026-01-01',
    validTo: '2027-12-31',
    featured: true,
  },
  {
    slug: 'stay-four-pay-three',
    title: {
      en: 'Stay four nights, pay for three',
      fr: 'Quatre nuits pour le prix de trois',
      es: 'Cuatro noches por el precio de tres',
      ar: 'أربع ليالٍ بسعر ثلاث',
    },
    description: {
      en: 'Slow down with Marrakech. Your fourth night is our gift, together with a guided walk through the hidden medina.',
      fr: 'Prenez le temps de Marrakech. La quatrième nuit vous est offerte, ainsi qu’une promenade guidée dans la médina secrète.',
      es: 'Tómate Marrakech con calma. La cuarta noche es nuestro regalo, junto con un paseo guiado por la medina oculta.',
      ar: 'استمتع بإيقاع مراكش الهادئ. الليلة الرابعة هدية منا، مع جولة مرشدة في المدينة العتيقة الخفية.',
    },
    conditions: {
      en: 'Valid November to February, excluding 20 December – 5 January.',
      fr: 'Valable de novembre à février, hors 20 décembre – 5 janvier.',
      es: 'Válida de noviembre a febrero, excepto del 20 de diciembre al 5 de enero.',
      ar: 'صالح من نوفمبر إلى فبراير، باستثناء الفترة من 20 ديسمبر إلى 5 يناير.',
    },
    image: photos.kasbah,
    discountPercent: 25,
    minNights: 4,
    validFrom: '2026-11-01',
    validTo: '2027-02-28',
    featured: true,
  },
  {
    slug: 'honeymoon',
    title: {
      en: 'Honeymoon in the Atlas Suite',
      fr: 'Lune de miel en Suite Atlas',
      es: 'Luna de miel en la Suite Atlas',
      ar: 'شهر العسل في جناح الأطلس',
    },
    description: {
      en: 'Three nights in our rooftop suite, a hammam for two, a candlelit dinner on the terrace and rose petals waiting on arrival.',
      fr: 'Trois nuits dans notre suite sur les toits, un hammam à deux, un dîner aux chandelles en terrasse et des pétales de rose à l’arrivée.',
      es: 'Tres noches en nuestra suite de la azotea, hammam para dos, cena a la luz de las velas en la terraza y pétalos de rosa a la llegada.',
      ar: 'ثلاث ليالٍ في جناح السطح، وحمام لشخصين، وعشاء على ضوء الشموع على السطح، وبتلات الورد في انتظاركما.',
    },
    conditions: {
      en: 'Package price for two guests. Subject to availability.',
      fr: 'Prix du forfait pour deux personnes. Selon disponibilité.',
      es: 'Precio del paquete para dos personas. Sujeto a disponibilidad.',
      ar: 'سعر الباقة لشخصين. حسب التوفر.',
    },
    image: photos.dinner,
    price: 1090,
    minNights: 3,
    validFrom: '2026-01-01',
    validTo: '2027-12-31',
  },
];

/** Offers whose end date has not passed. ISO dates compare correctly as text. */
export function activeOffers(today = new Date().toISOString().slice(0, 10)): Offer[] {
  return offers.filter((offer) => offer.validTo >= today);
}

export function getOffer(slug: string): Offer | undefined {
  return activeOffers().find((offer) => offer.slug === slug);
}
