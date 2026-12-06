/** Exploration copy and scientific facts used throughout the site. */
export const brand = {name: 'Astraforge', wordmark: 'ASTRAFORGE'};
export const nav = [
  {label: 'Field notes', href: '#log'},
  {label: 'Solar System', href: '#solar-system'},
  {label: 'Our Planet', href: '#our-planet'},
  {label: 'Universe', href: '#universe'},
  {label: 'Create a Planet', href: '/customize-planet'},
  {label: 'Explorer', href: '#explorer'},
];
export const hero = {title: 'ASTRAFORGE', kicker: 'A story of space exploration', site: 'Mare Tranquillitatis · 0.67°N 23.47°E'};
export const intro = {eyebrow: 'Field notes', heading: 'Every discovery begins with looking up.', body: 'A blue world in the darkness. Ancient dust beneath the light. Follow the clues that reveal our place in the cosmos, frame by frame.'};
export const log = [
  {tag: 'Observe', title: 'A wider perspective', body: 'Above the atmosphere, a clear view reveals the curve of our blue world.', image: '/media/cards/m1-launch.webp'},
  {tag: 'Discover', title: 'Our nearest neighbour', body: 'The Moon keeps a record of impacts stretching back billions of years.', image: '/media/cards/m2-orbit.webp'},
  {tag: 'Understand', title: 'Science in the silence', body: 'Instruments study the dust, the rocks, and the sky beyond the lunar horizon.', image: '/media/cards/m3-base.webp'},
  {tag: 'Wonder', title: 'Written in the dust', body: 'Without wind or rain, lunar footprints can remain for millions of years.', image: '/media/cards/m4-walk.webp'},
];
export const planets = [
  {name: 'Mercury', color: '#8b909b', radius: 5, year: 0.24, size: '4,879', distance: '0.39', body: 'Sunlight spills across a cratered world. Mercury circles the Sun in just 88 Earth days.'},
  {name: 'Venus', color: '#f2e6c9', radius: 8, year: 0.62, size: '12,104', distance: '0.72', body: 'Beneath bright clouds lies the hottest planetary surface in our Solar System.'},
  {name: 'Earth', color: '#6fb6ff', radius: 9, year: 1, size: '12,742', distance: '1.00', body: 'Oceans catch the light. Our home is the only world currently known to support life.'},
  {name: 'Mars', color: '#c9ccd3', radius: 7, year: 1.88, size: '6,779', distance: '1.52', body: 'Dry riverbeds cross the red dust: clues to a wetter world long ago.'},
  {name: 'Jupiter', color: '#f2e6c9', radius: 22, year: 11.86, size: '139,820', distance: '5.20', body: 'Cloud bands wrap a gas giant. Its Great Red Spot is a storm larger than Earth.'},
  {name: 'Saturn', color: '#c9ccd3', radius: 18, year: 29.45, size: '116,460', distance: '9.58', body: 'Countless pieces of ice and rock form the rings around this gas giant.'},
  {name: 'Uranus', color: '#6fb6ff', radius: 13, year: 84, size: '50,724', distance: '19.2', body: 'An ice giant turns on its side, giving it some of the most extreme seasons.'},
  {name: 'Neptune', color: '#6fb6ff', radius: 12, year: 164.8, size: '49,244', distance: '30.1', body: 'At the edge of the planetary realm, fierce winds move through a deep blue atmosphere.'},
];
export const universe = {
  eyebrow: 'Universe & Milky Way', heading: 'One sky. Countless stories.', note: 'Scroll to move through the stars',
  items: [
    {name: 'Stars', value: '4.6', unit: 'billion years', lines: ['The age of our Sun', 'Gravity gathers clouds of gas', 'Fusion lights the darkness'], cta: 'Look into the starlight', featured: false},
    {name: 'Milky Way', value: '100k', unit: 'light-years across', lines: ['Our barred spiral galaxy', 'The Sun lies in the Orion Spur', 'A sky filled with stellar neighbours'], cta: 'Follow the spiral arms', featured: true},
    {name: 'Galaxies', value: '13.8', unit: 'billion years', lines: ['The approximate age of the universe', 'Galaxies trace a vast cosmic web', 'Distant light reveals the past'], cta: 'See the wider universe', featured: false},
  ],
};
export const facts = [
  'A day on Venus lasts longer than a Venusian year.',
  'Sunlight takes about 8 minutes and 20 seconds to reach Earth.',
  'The Milky Way contains hundreds of billions of stars.',
  'Neutron stars can pack more mass than the Sun into a city-sized sphere.',
  'Saturn’s rings are made mostly of water ice.',
  'Looking at a galaxy a million light-years away means seeing it a million years in the past.',
  'Olympus Mons on Mars is the largest known volcano in the Solar System.',
  'The Moon moves about 3.8 centimetres farther from Earth each year.',
];
