import type { Destination } from '../types/tourism'
import { unsplash } from './images'

export const coastDestinations: Destination[] = [
  {
    id: 'puerto-lopez',
    name: 'Puerto López & Isla de la Plata',
    regionId: 'coast',
    province: 'Manabí',
    altitudeOrClimate: 'Sea level · Tropical dry, 22–30 °C',
    categories: ['Nature', 'Adventure'],
    shortSummary:
      'A quiet fishing town and the gateway to Machalilla National Park, where humpback whales arrive every winter to give birth.',
    imageUrl: unsplash('1568430462989-44163eb1752f'),
    overview: [
      'Puerto López is a small, friendly fishing town on the southern coast of Manabí. Every morning, fishermen pull their colourful boats onto the sand and sell the day’s catch directly on the beach. The town is the main entrance to Machalilla National Park, which protects dry tropical forest, beautiful bays and one of the most important marine areas in the country.',
      'About 40 kilometres offshore lies Isla de la Plata, often called “the poor man’s Galápagos” because it is much cheaper and easier to reach than the real archipelago. On the island you can walk among nesting blue-footed boobies, frigatebirds and albatrosses. If you visit between June and September, you will almost certainly see humpback whales on the boat trip, because they travel thousands of kilometres from Antarctica to these warmer waters.',
    ],
    culturalNote:
      'Local guides often say that the whales are “the best neighbours in Manabí”: if the whales stopped coming, the town would lose its most important source of income.',
    activities: [
      {
        title: 'Whale watching',
        description:
          'From June to September, licensed boats take you to see humpback whales jumping and singing. Mornings are usually calmer than afternoons, so the sea is less rough.',
      },
      {
        title: 'Hiking on Isla de la Plata',
        description:
          'A full-day tour combines a boat ride, a guided walk among blue-footed boobies and snorkelling with sea turtles and tropical fish.',
      },
      {
        title: 'Los Frailes Beach',
        description:
          'Often described as the most beautiful beach on the Ecuadorian coast, Los Frailes has no hotels or restaurants, only cliffs, clear water and a short viewpoint trail.',
      },
      {
        title: 'Agua Blanca community',
        description:
          'Visit an archaeological site of the ancient Manteño culture and bathe in a natural sulphur pool managed by the local community.',
      },
    ],
    localFood: [
      {
        dish: 'Viche de pescado',
        description:
          'A thick, comforting soup made with fish, ground peanuts, green plantain, corn, yuca and fresh herbs. It is heavier than most coastal soups, so locals eat it at lunchtime.',
      },
      {
        dish: 'Ceviche de camarón',
        description:
          'Shrimp “cooked” in lime juice and mixed with red onion, tomato, coriander and orange juice. It is usually served with popcorn or fried plantain chips.',
      },
      {
        dish: 'Tonga',
        description:
          'A traditional Manabí dish of rice, chicken and peanut sauce wrapped in a banana leaf. Farmers used to take it to work because the leaf kept the food fresh.',
      },
    ],
    travelTips: [
      'You should book whale-watching tours with operators that are certified by the Ministry of Environment; certified boats must keep a safe distance from the animals.',
      'If you get seasick easily, you should take medication before the boat trip to Isla de la Plata, because the crossing takes about one hour.',
      'You must not touch or feed the birds on the island, even if they come very close to you.',
      'You don’t have to bring snorkelling equipment; most tour operators include it in the price.',
      'If you stayed an extra day, you would have time to visit both Los Frailes and Agua Blanca without rushing.',
    ],
  },
  {
    id: 'montanita',
    name: 'Montañita',
    regionId: 'coast',
    province: 'Santa Elena',
    altitudeOrClimate: 'Sea level · Warm and sunny, 23–30 °C',
    categories: ['Adventure', 'Culture'],
    shortSummary:
      'Ecuador’s most famous surf town, with consistent waves, bamboo houses, live music and an international, laid-back atmosphere.',
    imageUrl: unsplash('1559827260-dc66d52bef19'),
    overview: [
      'Montañita began as a tiny fishing village, but today it is probably the most cosmopolitan town on the Ecuadorian coast. Surfers from all over the world come here for its powerful right-hand point break, and many of them never leave. The streets are full of bamboo hostels, small cafés, handicraft stalls and restaurants that serve food from Argentina, Israel, Italy and, of course, Ecuador.',
      'Montañita is livelier than any other beach town in the country, especially at night and during Carnival, when it hosts an international surf competition. However, the town also has a calmer side. If you walk ten minutes north to La Punta in the early morning, you will find quiet sand, surf schools and pelicans flying low over the waves.',
    ],
    culturalNote:
      'Many people say that if Ecuador had a “hippie capital”, it would definitely be Montañita — a place where travellers, artists and local families share the same small streets.',
    activities: [
      {
        title: 'Surf lessons',
        description:
          'Beginner classes usually last two hours and include a board and wetsuit. The waves at the main beach are gentler than those at La Punta.',
      },
      {
        title: 'Coastal Route road trip',
        description:
          'Rent a scooter or take a local bus along the Ruta del Spondylus to visit Olón, Ayangue and the colonial church of Olón on the hill.',
      },
      {
        title: 'Yoga and wellness',
        description:
          'Several retreats offer sunrise yoga by the sea, which is a relaxing way to recover after a day of surfing.',
      },
      {
        title: 'Live music nights',
        description:
          'The famous “Calle de los Cocteles” fills with music and street food every evening, especially from Thursday to Sunday.',
      },
    ],
    localFood: [
      {
        dish: 'Encebollado',
        description:
          'Ecuador’s favourite breakfast soup: albacore tuna, yuca, pickled red onion and lime, served with plantain chips. Locals say it is the best cure after a long night out.',
      },
      {
        dish: 'Bolón de verde',
        description:
          'A ball of mashed green plantain mixed with cheese or crispy pork, fried until golden. It is often eaten with a fried egg and black coffee.',
      },
      {
        dish: 'Cocadas',
        description:
          'Sweet, chewy snacks made with grated coconut, panela (unrefined cane sugar) and a little cinnamon, sold by vendors on the beach.',
      },
    ],
    travelTips: [
      'You should apply strong sunscreen every two hours; the equatorial sun is much stronger than in Europe or North America.',
      'If you want a quieter night’s sleep, you should book a hostel near La Punta instead of the town centre.',
      'You must respect surfing etiquette: the surfer closest to the peak of the wave has priority.',
      'You don’t have to carry large amounts of cash, but you should have some small bills, because not every street stall accepts cards.',
      'If you came during Carnival (February or March), you would need to book accommodation several weeks in advance.',
    ],
  },
  {
    id: 'mompiche',
    name: 'Mompiche',
    regionId: 'coast',
    province: 'Esmeraldas',
    altitudeOrClimate: 'Sea level · Humid tropical, 24–31 °C',
    categories: ['Nature', 'Adventure'],
    shortSummary:
      'A peaceful village of palm trees, mangroves and long, empty beaches in the greener and more humid north of the coast.',
    imageUrl: unsplash('1506953823976-52e1fdc0149a'),
    overview: [
      'Mompiche is a small village in the province of Esmeraldas, surrounded by tropical forest, mangroves and seven kilometres of grey sand. It is greener, wetter and much less developed than the beaches further south. There are no high-rise hotels here, only simple wooden cabins, hammocks and restaurants run by local families.',
      'Esmeraldas is the centre of Afro-Ecuadorian culture, and you can feel it in the food, the music and the warm hospitality of its people. Surfers know Mompiche for one of the longest left-hand waves in the country, but even if you never stand on a surfboard, you will enjoy the slow rhythm of village life, the sunsets and the nearby black-sand beach of Portete.',
    ],
    culturalNote:
      'The marimba, a wooden xylophone played at local celebrations, has been recognised by UNESCO as part of the Intangible Cultural Heritage of Humanity — if you hear one, you should stop and listen.',
    activities: [
      {
        title: 'Surfing the point break',
        description:
          'Experienced surfers come for the long left-hand wave at the end of the beach. The best conditions are usually between December and April.',
      },
      {
        title: 'Mangrove kayaking',
        description:
          'Paddle through quiet mangrove channels with a local guide to see crabs, herons and kingfishers. It is calmer than the open sea, so it is ideal for families.',
      },
      {
        title: 'Portete Island',
        description:
          'Cross a narrow estuary by canoe to reach Portete, a quiet island with black volcanic sand and shallow, warm water.',
      },
    ],
    localFood: [
      {
        dish: 'Encocado de pescado',
        description:
          'The signature dish of Esmeraldas: fresh fish cooked slowly in coconut milk with garlic, peppers, onion and a herb called chillangua. It is served with rice and fried plantain.',
      },
      {
        dish: 'Tapao',
        description:
          'Fish and green plantain steamed together under banana leaves with herbs. The leaves “cover” the pot, which is why it is called tapao.',
      },
      {
        dish: 'Cocada esmeraldeña',
        description:
          'A darker, richer version of the coconut sweet, made with brown sugar cane syrup and sometimes peanuts.',
      },
    ],
    travelTips: [
      'You should bring insect repellent, especially for mangrove tours at sunrise and sunset.',
      'If you arrive by bus, you will probably have to change buses in the town of Esmeraldas or in Chamanga.',
      'You must check the tide times before you walk to Portete, because the estuary becomes deeper at high tide.',
      'You don’t have to book cabins far in advance outside the holiday season, but you should during Easter week and New Year.',
      'If there were an ATM in the village, life would be easier — since there often isn’t a reliable one, you should bring enough cash.',
    ],
  },
]
