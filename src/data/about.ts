export interface Fact {
  value: string
  label: string
}

export interface AboutFact {
  title: string
  text: string
}

export interface GrammarPoint {
  structure: string
  example: string
}

export const heroFacts: Fact[] = [
  { value: '4', label: 'distinct natural regions' },
  { value: '6,263 m', label: 'Chimborazo, closest point to the Sun' },
  { value: '0°', label: 'latitude — the equator crosses the country' },
  { value: '~1,600', label: 'bird species recorded' },
]

export const aboutFacts: AboutFact[] = [
  {
    title: 'Small country, huge diversity',
    text: 'Ecuador is smaller than the US state of Nevada, yet it is one of the 17 “megadiverse” countries on Earth. You can have breakfast on the Pacific coast and dinner in the Andes on the same day.',
  },
  {
    title: 'The closest point to the Sun',
    text: 'Because the Earth bulges at the equator, the summit of Chimborazo is the farthest point from the centre of the planet — even farther than the top of Everest.',
  },
  {
    title: 'A country of many cultures',
    text: 'Mestizo, indigenous, Afro-Ecuadorian and Montubio communities all shape the national identity. Spanish is the official language, but Kichwa and Shuar are also official languages of intercultural relations.',
  },
  {
    title: 'Practical information',
    text: 'The currency is the US dollar, so visitors from the United States don’t have to exchange money. Most visitors from the Americas and Europe don’t need a visa for short stays, but you should always check the latest rules before you travel.',
  },
]

export const grammarFocus: GrammarPoint[] = [
  {
    structure: 'Comparatives & superlatives',
    example: 'The Amazon is more humid than the highlands, and Chimborazo is the highest mountain in Ecuador.',
  },
  {
    structure: 'First conditional',
    example: 'If you visit Puerto López between June and September, you will see humpback whales.',
  },
  {
    structure: 'Second conditional',
    example: 'If you travelled without a guide in Yasuní, you would miss most of the wildlife.',
  },
  {
    structure: 'Modals of advice & obligation',
    example: 'You must stay two metres from the animals, you should wear sunscreen and you don’t have to bring snorkelling gear.',
  },
]
