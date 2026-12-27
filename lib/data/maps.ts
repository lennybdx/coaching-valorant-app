export interface ValorantMap {
  name: string;
  slug: string;
  color: string;
  displayIcon: string;
}

export const MAPS: ValorantMap[] = [
  { name: 'Ascent',   slug: 'ascent',   color: '#e8ff47', displayIcon: 'https://media.valorant-api.com/maps/7eaecc1b-4337-bbf6-6ab9-04b8f06b3319/displayicon.png' },
  { name: 'Haven',    slug: 'haven',    color: '#4ecdc4', displayIcon: 'https://media.valorant-api.com/maps/2bee0dc9-4ffe-519b-1cbd-7fbe763a6047/displayicon.png' },
  { name: 'Split',    slug: 'split',    color: '#ff9f43', displayIcon: 'https://media.valorant-api.com/maps/d960549e-485c-e861-8d71-aa9d1aed12a2/displayicon.png' },
  { name: 'Breeze',   slug: 'breeze',   color: '#00b894', displayIcon: 'https://media.valorant-api.com/maps/2fb9a4fd-47b8-4e7d-a969-74b4046ebd53/displayicon.png' },
  { name: 'Fracture', slug: 'fracture', color: '#fd79a8', displayIcon: 'https://media.valorant-api.com/maps/b529448b-4d60-346e-e89e-00a4c527a405/displayicon.png' },
  { name: 'Pearl',    slug: 'pearl',    color: '#6c5ce7', displayIcon: 'https://media.valorant-api.com/maps/fd267378-4d1d-484f-ff52-77821ed10dc2/displayicon.png' },
  { name: 'Lotus',    slug: 'lotus',    color: '#55efc4', displayIcon: 'https://media.valorant-api.com/maps/2fe4ed3a-450a-948b-6d6b-e89a78e680a9/displayicon.png' },
  { name: 'Bind',     slug: 'bind',     color: '#e17055', displayIcon: 'https://media.valorant-api.com/maps/2c9d57ec-4431-9c5e-2939-8f9ef6dd5cba/displayicon.png' },
  { name: 'Abyss',    slug: 'abyss',    color: '#74b9ff', displayIcon: 'https://media.valorant-api.com/maps/224b0a95-48b9-f703-1bd8-67aca101a61f/displayicon.png' },
  { name: 'Corrode',  slug: 'corrode',  color: '#fdcb6e', displayIcon: 'https://media.valorant-api.com/maps/1c18ab1f-420d-0d8b-71d0-77ad3c439115/displayicon.png' },
  { name: 'Sunset',   slug: 'sunset',   color: '#fab1a0', displayIcon: 'https://media.valorant-api.com/maps/92584fbe-486a-b1b2-9faa-39b0f486b498/displayicon.png' },
  { name: 'Icebox',   slug: 'icebox',   color: '#81ecec', displayIcon: 'https://media.valorant-api.com/maps/e2ad5c54-4114-a870-9641-8ea21279579a/displayicon.png' },
  { name: 'Summit',   slug: 'summit',   color: '#b2bec3', displayIcon: 'https://media.valorant-api.com/maps/756da597-416b-c0f2-f47b-afbdf28670bc/displayicon.png' },
];

/** Grid of the 13 maps: the first tiles are wider so that the last row is full with 2, 3 and 5 columns. */
export const MAP_GRID = 'grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-5';
export const mapSpan = (i: number) => (i === 0 ? 'col-span-2 md:col-span-3 xl:col-span-2' : i === 1 ? 'xl:col-span-2' : '');

export function getMapBySlug(slug: string): ValorantMap | undefined {
  return MAPS.find(m => m.slug === slug);
}
