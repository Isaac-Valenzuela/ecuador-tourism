import type { Destination } from '../types/tourism'
import { unsplash } from './images'

export const galapagosDestinations: Destination[] = [
  {
    id: 'santa-cruz',
    name: 'Santa Cruz Island',
    regionId: 'galapagos',
    province: 'Galápagos',
    altitudeOrClimate: '0–864 m · Warm coast, misty green highlands',
    categories: ['Nature', 'Culture'],
    shortSummary:
      'The busiest island of the archipelago, home to Puerto Ayora, the Charles Darwin Research Station and wild giant tortoises.',
    imageUrl: unsplash('1437622368342-7a3d73a34c8f'),
    overview: [
      'Santa Cruz is located in the centre of the archipelago, and it is the island where most visitors begin their journey. Its main town, Puerto Ayora, is larger and busier than any other town in the Galápagos, with hotels, restaurants and a lively fish market where sea lions and pelicans wait patiently for scraps.',
      'Santa Cruz is also an excellent place to learn about conservation. At the Charles Darwin Research Station, scientists breed giant tortoises and protect species that were almost extinct. In the green highlands, you can walk among wild tortoises that weigh more than 200 kilograms. If you go to Tortuga Bay early in the morning, you will see marine iguanas sunbathing on one of the most beautiful white-sand beaches in the world.',
    ],
    culturalNote:
      'Lonesome George, the last tortoise of his species, lived here until 2012. His story reminds every visitor that if people hadn’t brought goats to the islands, many species would still exist today.',
    activities: [
      {
        title: 'Charles Darwin Research Station',
        description:
          'Discover how scientists protect endangered species and see baby tortoises before they are returned to the wild.',
      },
      {
        title: 'El Chato Tortoise Reserve',
        description:
          'Walk through the highlands among giant tortoises in their natural habitat and explore underground lava tunnels.',
      },
      {
        title: 'Las Grietas',
        description:
          'Swim in a crystal-clear canyon of fresh and salt water between two walls of volcanic rock.',
      },
      {
        title: 'Tortuga Bay',
        description:
          'A 2.5-kilometre path leads to a long white beach and a calm mangrove bay where you can kayak with baby sharks.',
      },
    ],
    localFood: [
      {
        dish: 'Lobster (langosta)',
        description:
          'Grilled spiny lobster with garlic butter, served at the famous Calle de los Kioskos. You can only eat it during the official fishing season, from September to January.',
      },
      {
        dish: 'Ceviche de pescado',
        description:
          'Fresh local fish marinated in lime juice with red onion, peppers and coriander, served with popcorn or plantain chips.',
      },
      {
        dish: 'Highland coffee',
        description:
          'Coffee grown in the volcanic soil of the Santa Cruz highlands. It is milder and less acidic than many mainland coffees.',
      },
    ],
    travelTips: [
      'You must pay the Galápagos National Park entrance fee and buy a Transit Control Card before your flight; check the current prices on the official websites.',
      'You must stay at least two metres away from all animals, even if they come closer to you.',
      'You should bring reef-safe sunscreen, because normal sunscreen can damage the marine ecosystem.',
      'If you book day trips in Puerto Ayora instead of online, you will often get a better price.',
      'You don’t have to take a cruise to enjoy the islands — land-based trips from Santa Cruz are cheaper and very rewarding.',
    ],
  },
  {
    id: 'isabela',
    name: 'Isabela Island',
    regionId: 'galapagos',
    province: 'Galápagos',
    altitudeOrClimate: '0–1,707 m · Dry coast, cool volcanic highlands',
    categories: ['Adventure', 'Nature'],
    shortSummary:
      'The largest island of the archipelago, formed by six volcanoes, with flamingos, penguins and one of the biggest calderas in the world.',
    imageUrl: unsplash('1559128010-7c1ad6e1b6a5'),
    overview: [
      'Isabela is by far the largest island in the Galápagos, larger than all the other islands combined. It was formed by the union of six volcanoes, and some of them are still among the most active on Earth. Even so, its only town, Puerto Villamil, is one of the quietest and most relaxing places in the archipelago, with sandy streets and a long, empty beach.',
      'Isabela is the best island for adventure. You can hike to the rim of Sierra Negra, a volcanic caldera about ten kilometres wide, or snorkel through the lava arches of Los Túneles with sea turtles, sea horses and white-tip reef sharks. It is also one of the few places in the world where you can see penguins and flamingos on the same day.',
    ],
    culturalNote:
      'The Wall of Tears was built by prisoners of a penal colony between 1946 and 1959. Locals say that if you listen carefully on windy days, you will still hear the cries of the men who built it.',
    activities: [
      {
        title: 'Sierra Negra Volcano hike',
        description:
          'A 16-kilometre hike to the rim of one of the largest calderas on the planet, followed by a walk across colourful lava fields.',
      },
      {
        title: 'Snorkelling at Los Túneles',
        description:
          'Explore natural lava tunnels and arches in clear water. This tour is more exciting than most snorkelling trips, but the boat ride can be rough.',
      },
      {
        title: 'Concha de Perla',
        description:
          'A calm lagoon next to the port, perfect for a free snorkel with sea lions, rays and penguins.',
      },
      {
        title: 'Wall of Tears by bike',
        description:
          'Cycle past flamingo lagoons and wild tortoises to the historic wall of the old penal colony.',
      },
    ],
    localFood: [
      {
        dish: 'Pescado en salsa de coco',
        description:
          'Freshly caught grouper or wahoo cooked in coconut sauce with peppers and onion, served with rice and patacones.',
      },
      {
        dish: 'Brujo ceviche',
        description:
          'A ceviche made with “brujo” (scorpionfish), a local fish with firm white meat. It is less common than shrimp ceviche, but locals think it is the tastiest.',
      },
      {
        dish: 'Bolón con café',
        description:
          'A ball of green plantain with cheese, eaten with strong coffee — the most typical breakfast in Puerto Villamil.',
      },
    ],
    travelTips: [
      'You must hike Sierra Negra with a licensed park guide; you are not allowed to go alone.',
      'You should bring cash, because there are very few ATMs on Isabela and they don’t always work.',
      'If the sea is rough, the ferry from Santa Cruz will feel very long, so you should sit at the back of the boat.',
      'You don’t have to pay for snorkelling at Concha de Perla — it is free and open to everyone.',
      'If you spent only one night on Isabela, you would miss its relaxed atmosphere; three nights are ideal.',
    ],
  },
  {
    id: 'san-cristobal',
    name: 'San Cristóbal Island',
    regionId: 'galapagos',
    province: 'Galápagos',
    altitudeOrClimate: '0–730 m · Warm coast, green and humid highlands',
    categories: ['Nature', 'Adventure', 'Culture'],
    shortSummary:
      'The administrative capital of the Galápagos, where sea lions sleep on park benches and Darwin first stepped ashore in 1835.',
    imageUrl: unsplash('1544551763-46a013bb70d5'),
    overview: [
      'San Cristóbal is the easternmost island of the archipelago and the place where Charles Darwin first landed in 1835. Its main town, Puerto Baquerizo Moreno, is the capital of the Galápagos province. It is smaller and calmer than Puerto Ayora, but it has a special charm: dozens of sea lions sleep on the beaches, boats and even the benches of the seafront promenade.',
      'The island is excellent for independent travellers, because many of its best beaches and trails can be visited without a tour. You can snorkel with turtles at Playa Mann, walk to the Darwin viewpoint at Cerro Tijeretas or relax at the beautiful bay of Puerto Chino. For divers, nearby Kicker Rock (León Dormido) is one of the most famous sites in the Galápagos, where you might swim with hammerhead and Galápagos sharks.',
    ],
    culturalNote:
      'At the Interpretation Centre, a sign reminds visitors: “If Darwin hadn’t visited these islands, the theory of evolution might have taken many more years to appear.”',
    activities: [
      {
        title: 'Kicker Rock (León Dormido)',
        description:
          'A full-day snorkelling or diving trip around a giant volcanic rock that rises 150 metres out of the sea.',
      },
      {
        title: 'Cerro Tijeretas trail',
        description:
          'A short walk to the hill where Darwin landed, with frigatebird colonies and a great snorkelling spot below.',
      },
      {
        title: 'El Junco Lagoon',
        description:
          'One of the only freshwater lakes in the Galápagos, located in a volcanic crater in the misty highlands.',
      },
      {
        title: 'Interpretation Centre',
        description:
          'A free museum that tells the natural and human history of the islands, from volcanic origin to modern conservation.',
      },
    ],
    localFood: [
      {
        dish: 'Ceviche de canchalagua',
        description:
          'A ceviche made with a local shellfish called canchalagua, lime, onion and tomato. It is a speciality you won’t easily find on the mainland.',
      },
      {
        dish: 'Encebollado de albacora',
        description:
          'The Ecuadorian fish and yuca soup, prepared with fresh tuna caught near the island and topped with pickled onion.',
      },
      {
        dish: 'San Cristóbal coffee',
        description:
          'Coffee grown on organic farms in the highlands. Many visitors say it is the best coffee in the Galápagos.',
      },
    ],
    travelTips: [
      'You must keep a distance of at least two metres from the sea lions, even when they sleep next to the path.',
      'You shouldn’t use flash photography with any animals in the islands.',
      'If you want to dive at Kicker Rock, you should book at least one day in advance, because places are limited.',
      'You don’t have to hire a guide for Playa Mann, La Lobería or Cerro Tijeretas.',
      'If you had a free afternoon, you could rent a bicycle and ride to La Lobería to watch sea lions and marine iguanas.',
    ],
  },
]
