import type { Region } from '../types/tourism'

export const regions: Region[] = [
  {
    id: 'coast',
    name: 'Coast',
    tagline: 'Pacific beaches, fishing villages and humpback whales',
    description:
      'Ecuador’s Pacific coast is warmer and more relaxed than the highlands. Small fishing towns, long sandy beaches and dry tropical forests stretch for more than 600 kilometres. If you travel here between June and September, you will probably see humpback whales jumping close to the shore.',
    climate:
      'Hot and humid from December to May; cooler, cloudier and drier from June to November.',
    geography:
      'A narrow lowland strip between the Andes and the Pacific, with mangroves, cliffs and coastal dry forest.',
    highlightStat: { value: '600+ km', label: 'of Pacific coastline' },
  },
  {
    id: 'andes',
    name: 'Andes',
    tagline: 'Colonial cities, volcanoes and indigenous markets',
    description:
      'The Andes cross Ecuador from north to south and form the country’s cultural heart. Here you will find some of the best-preserved colonial architecture in Latin America, busy indigenous markets and a famous chain of volcanoes known as the “Avenue of the Volcanoes”. Days are usually sunny, but the nights are much colder than on the coast.',
    climate:
      'Spring-like all year (around 10–22 °C), with cold nights and a rainy season from October to May.',
    geography:
      'Two parallel mountain ranges with high valleys between 2,000 and 3,000 metres, crowned by snow-capped volcanoes.',
    highlightStat: { value: '6,263 m', label: 'Chimborazo, the highest peak' },
  },
  {
    id: 'amazon',
    name: 'Amazon',
    tagline: 'Rainforest rivers, wildlife and Kichwa communities',
    description:
      'Almost half of Ecuador’s territory is covered by the Amazon rainforest, one of the most biodiverse places on Earth. It is hotter and far more humid than the highlands, and the best way to explore it is by canoe. If you stayed in a community-run lodge, you would learn how local families use the forest for food and medicine.',
    climate: 'Hot and wet all year (23–30 °C), with frequent afternoon rain.',
    geography:
      'Dense lowland rainforest crossed by wide rivers such as the Napo, the Aguarico and the Pastaza.',
    highlightStat: { value: '~45%', label: 'of the national territory' },
  },
  {
    id: 'galapagos',
    name: 'Galápagos',
    tagline: 'Volcanic islands where evolution became visible',
    description:
      'Located about 1,000 kilometres off the mainland, the Galápagos Islands are probably the most famous natural laboratory in the world. Animals here are surprisingly calm, so you can walk next to giant tortoises, sea lions and marine iguanas. Visitors must follow strict rules to protect this fragile ecosystem.',
    climate:
      'Warm and sunny from December to May; cooler and misty (“garúa” season) from June to November.',
    geography:
      'An archipelago of 13 major volcanic islands, many of which are still geologically active.',
    highlightStat: { value: '97%', label: 'of land area is a national park' },
  },
]
