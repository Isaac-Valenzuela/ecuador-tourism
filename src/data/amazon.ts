import type { Destination } from '../types/tourism'
import { unsplash } from './images'

export const amazonDestinations: Destination[] = [
  {
    id: 'yasuni',
    name: 'Yasuní National Park',
    regionId: 'amazon',
    province: 'Orellana & Pastaza',
    altitudeOrClimate: '200–300 m · Hot and very humid, 24–32 °C',
    categories: ['Nature', 'Adventure'],
    shortSummary:
      'Scientists consider it one of the most biodiverse places on the planet: a vast, roadless rainforest of rivers, lagoons and giant trees.',
    imageUrl: unsplash('1536147116438-62679a5e01f2'),
    overview: [
      'Yasuní is the largest protected area in mainland Ecuador and a UNESCO Biosphere Reserve. A single hectare of its forest contains more species of trees than the whole of the United States and Canada combined. Monkeys, jaguars, giant otters, hundreds of species of birds and thousands of insects live here, many of them still unknown to science.',
      'The park is also the ancestral territory of the Waorani people, and some groups in voluntary isolation still live deep inside the forest. In 2023, Ecuadorians voted in a national referendum to stop oil extraction in part of the park — a historic decision for the protection of the Amazon. If you travel here, you will understand why so many people consider this forest more valuable than the oil beneath it.',
    ],
    culturalNote:
      'Waorani elders say that the forest is “our market, our pharmacy and our school” — if the forest disappeared, their knowledge would disappear with it.',
    activities: [
      {
        title: 'Canopy tower at sunrise',
        description:
          'Climb a 40-metre tower above the treetops to watch toucans, macaws and monkeys wake up. Mornings are the best time, because animals are more active before the heat.',
      },
      {
        title: 'Parrot clay licks',
        description:
          'Hide in a wooden shelter and watch hundreds of parrots and parakeets eat mineral-rich clay from a riverbank.',
      },
      {
        title: 'Night walk',
        description:
          'With a torch and a guide, discover tree frogs, tarantulas, stick insects and sleeping birds that you would never see during the day.',
      },
    ],
    localFood: [
      {
        dish: 'Maito de pescado',
        description:
          'River fish such as tilapia or cachama wrapped in bijao leaves and grilled over a wood fire, served with boiled yuca and green plantain.',
      },
      {
        dish: 'Chontacuro',
        description:
          'Large palm-tree larvae, eaten grilled on a stick or raw. They are rich in protein, and locals say they taste a little like coconut.',
      },
      {
        dish: 'Chicha de yuca',
        description:
          'A traditional fermented drink made from cooked yuca. It is offered to visitors as a sign of welcome, so you should at least try a small sip.',
      },
    ],
    travelTips: [
      'You must visit Yasuní with an authorised lodge or guide; independent travel inside the park is not permitted.',
      'You should pack light, long-sleeved clothes, a rain jacket and rubber boots (most lodges lend them to you).',
      'If you are planning your trip from abroad, you should ask your doctor about the yellow fever vaccine and malaria prevention.',
      'You don’t have to be very fit, but you will have to sit in a motorised canoe for several hours to reach the lodges.',
      'You shouldn’t take photos of Waorani people or their homes without asking permission first.',
    ],
  },
  {
    id: 'tena-napo',
    name: 'Tena & the Napo River',
    regionId: 'amazon',
    province: 'Napo',
    altitudeOrClimate: '500–600 m · Warm and humid, 20–30 °C',
    categories: ['Adventure', 'Culture'],
    shortSummary:
      'The easiest gateway to the Amazon and Ecuador’s white-water rafting capital, surrounded by Kichwa communities and cacao farms.',
    imageUrl: unsplash('1542273917363-3b1817f69a2d'),
    overview: [
      'Tena is a friendly town where the Andes meet the Amazon. It is only about four hours by bus from Quito, which makes it the most accessible jungle destination in the country. The surrounding forest is not as wild as Yasuní, but it is easier to explore on a short trip and offers a wonderful mix of nature, culture and adventure.',
      'Several fast rivers flow through the area, including the Jatunyacu, which becomes the great Napo River. Rafting here is one of the best experiences in South America. Many Kichwa communities welcome visitors, so you can learn how to make traditional chocolate, plant medicine and handicrafts. If you visited the nearby port of Misahuallí, you would also see the famous capuchin monkeys that walk freely around the main square.',
    ],
    culturalNote:
      'In Kichwa communities, a cup of guayusa tea is shared before sunrise while families talk about their dreams — they believe that dreams can show you what you should do that day.',
    activities: [
      {
        title: 'Rafting the Jatunyacu',
        description:
          'A full-day trip with Class III rapids, safe enough for beginners but exciting enough for experienced rafters.',
      },
      {
        title: 'Community chocolate tour',
        description:
          'Visit a Kichwa family farm, harvest cacao pods, roast the beans over a fire and make your own chocolate from scratch.',
      },
      {
        title: 'Cavern exploration',
        description:
          'The Jumandy Caves near Archidona have underground rivers and natural pools. You will get wet, so wear clothes that dry quickly.',
      },
      {
        title: 'Misahuallí and the Napo',
        description:
          'Take a canoe from the river port of Misahuallí to visit animal rescue centres and riverside communities.',
      },
    ],
    localFood: [
      {
        dish: 'Ayampaco',
        description:
          'Chicken, fish or mushrooms mixed with heart of palm and spices, wrapped in leaves and steamed over hot coals.',
      },
      {
        dish: 'Guayusa tea',
        description:
          'A leaf from the holly family that contains more caffeine than green tea but tastes smoother. Kichwa families drink it every morning.',
      },
      {
        dish: 'Amazonian chocolate',
        description:
          'Fine-aroma cacao grown in small farms around Tena. Ecuador is one of the world’s largest producers of this high-quality type of cacao.',
      },
    ],
    travelTips: [
      'You should travel with a licensed rafting company; good companies must provide helmets, life jackets and a safety kayak.',
      'If you take the bus from Quito, you should choose a seat on the right side for better views of the mountains descending into the forest.',
      'You don’t have to stay in an expensive lodge — Tena has good, affordable guesthouses.',
      'You must not buy products made from wild animal parts, such as feathers or teeth; it is illegal and harms the forest.',
      'If it rains heavily, rafting trips will be cancelled for safety reasons, so you should keep a flexible schedule.',
    ],
  },
  {
    id: 'cuyabeno',
    name: 'Cuyabeno Wildlife Reserve',
    regionId: 'amazon',
    province: 'Sucumbíos',
    altitudeOrClimate: '200–300 m · Hot and humid, 22–32 °C',
    categories: ['Nature', 'Culture'],
    shortSummary:
      'A flooded forest of blackwater lagoons where pink river dolphins, anacondas and hundreds of bird species live.',
    imageUrl: unsplash('1586348943529-beaae6c28db9'),
    overview: [
      'Cuyabeno is very different from other parts of the Amazon. Here, the rivers are dark, almost black, because of the natural tannins from fallen leaves. During the rainy season, the water rises and floods the forest, creating a magical system of lagoons where the trees seem to grow out of a mirror.',
      'The reserve is home to pink river dolphins, caimans, sloths, ten species of monkeys and more than 500 species of birds. It is also the territory of the Siona, Siekopai and Cofán peoples, who still depend on the forest and rivers for their way of life. If you visit, you will travel almost everywhere by canoe, and every bend in the river may hide a new surprise.',
    ],
    culturalNote:
      'A Siona saying reminds visitors that “the river is our road”: if there were no rivers, there would be no communities in Cuyabeno.',
    activities: [
      {
        title: 'Sunset at Laguna Grande',
        description:
          'Watch the sky turn orange over the largest lagoon in the reserve. Brave visitors can even swim there, as the guides know the safest spots.',
      },
      {
        title: 'Pink dolphin spotting',
        description:
          'Paddle quietly along the river to see Amazon river dolphins, which are larger and pinker than you might expect.',
      },
      {
        title: 'Siona community visit',
        description:
          'Learn how to make casabe, a flat bread made from yuca, and meet a traditional healer who explains the use of medicinal plants.',
      },
    ],
    localFood: [
      {
        dish: 'Casabe',
        description:
          'A large, thin flatbread made from grated and pressed yuca, cooked on a hot clay plate. It is simpler than most breads, but very filling.',
      },
      {
        dish: 'Pescado ahumado',
        description:
          'River fish smoked over a slow fire to preserve it for several days, often served with boiled green plantain.',
      },
      {
        dish: 'Palmito salad',
        description:
          'Fresh heart of palm cut into rings and mixed with tomato, onion, lime and coriander — far tastier than the canned version.',
      },
    ],
    travelTips: [
      'You should visit between March and August if you want to see the lagoons full of water; from December to February, some lagoons can dry up.',
      'You must bring a waterproof bag for your camera and phone, because most travel is by open canoe.',
      'If you are afraid of insects, you should choose a lodge with closed rooms and mosquito nets.',
      'You don’t have to bring food or drinking water; tours to Cuyabeno usually include all meals.',
      'If you had more time, you would see much more wildlife — a four-day tour is better than a two-day one.',
    ],
  },
]
