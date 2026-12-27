import type { Review, ReviewSourceSummary } from '@/types';

/**
 * Aggregate ratings per platform. Empty on purpose: add an entry only with the
 * real score, the real count and a link to the public profile.
 */
export const reviewSources: ReviewSourceSummary[] = [];

/** True while the reviews below are invented; shows a visible "sample" label. */
export const reviewsAreSamples = true;

/** Sample reviews for the demo. Replace them with real ones, in their original language. */
export const reviews: Review[] = [
  {
    id: 'r1',
    author: 'Charlotte W.',
    country: 'United Kingdom',
    rating: 5,
    date: '2026-09-14',
    title: 'Like stepping into a secret garden',
    text: 'From the noise of the souk you push open a heavy door and suddenly there is only water and birdsong. Hamid met us at the taxi with a cart for our bags, Fatima’s breakfast on the roof was the best of our trip, and the hammam was pure bliss. We are already planning our return.',
    language: 'en',
  },
  {
    id: 'r2',
    author: 'Julien & Claire',
    country: 'France',
    rating: 5,
    date: '2026-08-02',
    title: 'Un havre de paix au cœur de la médina',
    text: 'Accueil d’une gentillesse rare, chambre Nour magnifique avec son plafond peint, et un dîner aux chandelles dans le patio inoubliable. L’équipe connaît chaque recoin de Marrakech et nous a conseillés à merveille.',
    language: 'fr',
  },
  {
    id: 'r3',
    author: 'Daniel K.',
    country: 'United States',
    rating: 5,
    date: '2026-07-21',
    title: 'Faultless, personal, beautiful',
    text: 'We have stayed in larger hotels in Marrakech but none felt this personal. They remembered how we took our coffee on day two. The Atlas Suite terrace at sunset with the call to prayer is something I will never forget.',
    language: 'en',
  },
  {
    id: 'r4',
    author: 'Lucía M.',
    country: 'España',
    rating: 5,
    date: '2026-06-10',
    title: 'Volveremos sin dudarlo',
    text: 'El riad es precioso y está impecable. Las indicaciones con fotos para llegar fueron muy útiles, y la clase de cocina con Fatima fue lo mejor del viaje. Gracias por hacernos sentir en casa.',
    language: 'es',
  },
  {
    id: 'r5',
    author: 'Sofia & Marco',
    country: 'Italia',
    rating: 5,
    date: '2026-05-03',
    title: 'Perfect honeymoon',
    text: 'Rose petals, a bottle of chilled wine on the terrace and a staff who seemed to know what we needed before we did. Booking directly gave us a late check-out, which on our last day was priceless.',
    language: 'en',
  },
  {
    id: 'r6',
    author: 'Amina B.',
    country: 'Maroc',
    rating: 5,
    date: '2026-04-18',
    title: 'رياض أصيل وضيافة مغربية حقيقية',
    text: 'مكان هادئ وجميل في قلب المدينة العتيقة، الغرف نظيفة جداً والفطور لذيذ. شكراً لفريق دار نور على الاستقبال الرائع.',
    language: 'ar',
  },
];
