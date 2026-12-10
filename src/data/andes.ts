import type { Destination } from '../types/tourism'
import { unsplash } from './images'

export const andesDestinations: Destination[] = [
  {
    id: 'quito-historic-center',
    name: 'Quito Historic Center',
    regionId: 'andes',
    province: 'Pichincha',
    altitudeOrClimate: '2,850 m · Mild days, cool nights, 9–21 °C',
    categories: ['Culture'],
    shortSummary:
      'One of the largest and best-preserved colonial centres in the Americas, full of baroque churches, plazas and hidden courtyards.',
    imageUrl: unsplash('1518105779142-d975f22f1b0a'),
    overview: [
      'Quito sits in a long Andean valley at 2,850 metres above sea level, which makes it one of the highest capital cities in the world. In 1978, its historic centre became one of the first places ever declared a World Heritage Site by UNESCO. Walking through its narrow streets, you will find more than 40 churches and convents, elegant plazas and colourful houses with wooden balconies.',
      'The most impressive building is probably La Compañía de Jesús, a church whose interior is covered in gold leaf. Nearby, the Basílica del Voto Nacional is taller than any other church in the country, and instead of traditional gargoyles it has stone turtles, iguanas and armadillos. If you climb its towers in the late afternoon, you will see the whole city glowing between the volcanoes.',
    ],
    culturalNote:
      'Quiteños are proud that their city is “the middle of the world”: if you stood on the equator line just north of the city, you would have one foot in each hemisphere.',
    activities: [
      {
        title: 'Free walking tour',
        description:
          'Join a morning walking tour from Plaza Grande to learn about the colonial history, independence heroes and local legends of the old town.',
      },
      {
        title: 'La Ronda street at night',
        description:
          'This restored colonial street is livelier after dark, with traditional workshops, live music and small cafés serving hot drinks.',
      },
      {
        title: 'TelefériQo cable car',
        description:
          'Ride the cable car up the slopes of Pichincha volcano to almost 4,000 metres for the best panoramic view of Quito.',
      },
      {
        title: 'Mitad del Mundo',
        description:
          'Visit the equator monument and the interactive Intiñan Museum, where guides demonstrate experiments about the Earth’s rotation.',
      },
    ],
    localFood: [
      {
        dish: 'Locro de papa',
        description:
          'A creamy potato soup made with cheese, milk and achiote, served with slices of avocado. It is one of the most popular comfort foods in the highlands.',
      },
      {
        dish: 'Fanesca',
        description:
          'A rich soup prepared only during Easter week, containing salt cod, pumpkin, squash and twelve different grains and beans. It is heavier than almost any other Ecuadorian dish.',
      },
      {
        dish: 'Canelazo',
        description:
          'A hot drink of cinnamon, sugar cane and naranjilla juice, often served with a little aguardiente (sugar cane liquor) on cold nights.',
      },
      {
        dish: 'Empanadas de viento',
        description:
          'Large, puffy fried pastries filled with cheese and onion, sprinkled with sugar and eaten with a cup of hot coffee or colada morada.',
      },
    ],
    travelTips: [
      'You should rest on your first day and drink plenty of water, because the altitude can make you feel tired and dizzy.',
      'You must keep an eye on your bag and phone in crowded areas such as buses and markets.',
      'If you visit on a Sunday, you will find some streets closed to cars and full of cyclists and families.',
      'You don’t have to take a taxi between the main plazas; the historic centre is small enough to explore on foot.',
      'You shouldn’t wear shorts or hats inside churches; covering your shoulders is a sign of respect.',
    ],
  },
  {
    id: 'banos',
    name: 'Baños de Agua Santa',
    regionId: 'andes',
    province: 'Tungurahua',
    altitudeOrClimate: '1,820 m · Subtropical, 14–24 °C',
    categories: ['Adventure', 'Nature'],
    shortSummary:
      'Ecuador’s adventure capital, set in a green valley beneath an active volcano, famous for waterfalls, hot springs and adrenaline sports.',
    imageUrl: unsplash('1433086966358-54859d0ed716'),
    overview: [
      'Baños de Agua Santa — “Baths of Holy Water” — is a small town at the foot of Tungurahua, one of the most active volcanoes in Ecuador. It lies between the cold highlands and the hot Amazon rainforest, so its climate is warmer and more humid than Quito’s. The town got its name from the natural thermal pools that the local people have used for centuries.',
      'Today, Baños is the most popular destination in the country for adventure sports. In a single day you can go canyoning, rafting, bungee jumping or zip-lining. If you prefer a slower pace, you can cycle along the Route of the Waterfalls, where more than ten waterfalls fall into the deep Pastaza River canyon, ending at the spectacular Pailón del Diablo.',
    ],
    culturalNote:
      'In Baños, you will see vendors pulling soft sugar-cane taffy (melcocha) over wooden hooks on their shop doors — a tradition that is older than most of the town’s hotels.',
    activities: [
      {
        title: 'Route of the Waterfalls by bike',
        description:
          'Rent a bicycle and ride 18 kilometres downhill to the Pailón del Diablo. Afterwards, you can put your bike on a truck and return by bus.',
      },
      {
        title: 'Swing at the Casa del Árbol',
        description:
          'The famous “swing at the end of the world” hangs from a treehouse above a deep valley. On clear mornings you can see Tungurahua volcano.',
      },
      {
        title: 'Canyoning and rafting',
        description:
          'Certified agencies offer half-day canyoning trips down waterfalls and white-water rafting on the Pastaza River.',
      },
      {
        title: 'Thermal baths',
        description:
          'End the day in the volcanic hot springs of La Virgen, which are most relaxing in the evening, when the pools are lit up.',
      },
    ],
    localFood: [
      {
        dish: 'Melcocha',
        description:
          'A chewy sweet made from sugar cane syrup that is pulled and stretched by hand until it turns golden. It is softer when it is fresh.',
      },
      {
        dish: 'Jugo de caña',
        description:
          'Freshly pressed sugar cane juice, sometimes mixed with lime or ginger. It is cheaper and more refreshing than bottled soft drinks.',
      },
      {
        dish: 'Tilapia frita',
        description:
          'Fried tilapia from local fish farms, served with rice, patacones (fried plantain) and a fresh salad.',
      },
    ],
    travelTips: [
      'You should choose adventure agencies that show you their safety certificates and have up-to-date equipment.',
      'You must wear a helmet when you cycle the Route of the Waterfalls; parts of the road have tunnels and traffic.',
      'If it rains, the waterfalls will be even more impressive, but the trails will be muddy, so you should wear good shoes.',
      'You don’t have to book most activities online; you can arrange them in town the day before.',
      'If you had only one day, you would have to choose between the waterfalls and the adventure sports — so try to stay at least two nights.',
    ],
  },
  {
    id: 'cotopaxi',
    name: 'Cotopaxi National Park',
    regionId: 'andes',
    province: 'Cotopaxi',
    altitudeOrClimate: '3,400–5,897 m · Cold páramo, −2 to 15 °C',
    categories: ['Adventure', 'Nature'],
    shortSummary:
      'Home of Cotopaxi, one of the highest active volcanoes on Earth, with its perfect snow-covered cone rising above the wild páramo.',
    imageUrl: unsplash('1589802829985-817e51171b92'),
    overview: [
      'At 5,897 metres, Cotopaxi is the second-highest mountain in Ecuador and one of the highest active volcanoes in the world. Its almost perfect cone, covered by a glacier, is visible from Quito on clear days. The national park around it protects the páramo, a high-altitude grassland where you can see wild horses, Andean foxes, deer and, if you are lucky, the Andean condor.',
      'The park is colder, windier and much more exposed than the cities of the valley. Most visitors drive to a parking area at around 4,600 metres and then hike up to the José Rivas Refuge at 4,864 metres. The walk is short but steep, and the thin air makes every step harder than you expect. Experienced climbers who want to reach the summit must start at midnight with a certified mountain guide.',
    ],
    culturalNote:
      'For the indigenous Kichwa people, Cotopaxi is a sacred mountain often called “Mama Cotopaxi”; they believe that the volcano must be treated with respect, not conquered.',
    activities: [
      {
        title: 'Hike to the refuge',
        description:
          'A steep 45-minute walk from the parking area takes you to the mountain refuge and, if the weather allows, to the edge of the glacier.',
      },
      {
        title: 'Limpiopungo Lagoon',
        description:
          'An easy, flat trail around a high lagoon where you can watch birds and enjoy reflections of the volcano on calm mornings.',
      },
      {
        title: 'Mountain biking downhill',
        description:
          'Tour operators drive you up the volcano so that you can ride down the dirt roads through the páramo. It is easier than it looks, but it is very cold.',
      },
      {
        title: 'Summit climb',
        description:
          'For fit and experienced climbers only. The climb takes six to eight hours, and you must spend a few days acclimatising before you try it.',
      },
    ],
    localFood: [
      {
        dish: 'Chugchucaras',
        description:
          'The most famous dish of nearby Latacunga: crispy fried pork, mote (boiled corn), fried plantain, empanadas, popcorn and potatoes, all on one large plate.',
      },
      {
        dish: 'Allullas con queso de hoja',
        description:
          'Crunchy, buttery biscuits from Latacunga eaten with a soft, fresh cheese that is wrapped in a leaf. Buses often stop so passengers can buy them.',
      },
      {
        dish: 'Hot chocolate with cheese',
        description:
          'A highland tradition: you drop small cubes of fresh cheese into hot chocolate and eat them with a spoon when they melt.',
      },
    ],
    travelTips: [
      'You must enter the park with a licensed guide if you want to go above the refuge or onto the glacier.',
      'You should spend at least two or three days in Quito before you visit, so your body can get used to the altitude.',
      'If you start early, you will have a better chance of seeing the summit, because clouds usually cover it after midday.',
      'You don’t have to pay an entrance fee for the national park, but you should check its opening hours, which can change with volcanic activity.',
      'You shouldn’t underestimate the cold: if you went up in jeans and trainers, you would regret it within minutes.',
    ],
  },
]
