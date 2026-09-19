export interface LocationRecord {
  id: string;
  slug: string;
  displayName: string;
  countryCode: 'CA' | 'US' | 'GB' | 'NO';
  countryName: string;
  subdivision: string;
  aliases: string[];
  latitude: number;
  longitude: number;
  elevation_km: number;
  coordinateSource: string;
  editorialStatus: 'pilot';
  summary: string;
}

export const PILOT_LOCATIONS: LocationRecord[] = [
  { id: 'ca-on-toronto', slug: 'ca/ontario/toronto', displayName: 'Toronto', countryCode: 'CA', countryName: 'Canada', subdivision: 'Ontario', aliases: ['toronto ontario', 'toronto on'], latitude: 43.6532, longitude: -79.3832, elevation_km: 0.076, coordinateSource: 'Natural Resources Canada geographical names', editorialStatus: 'pilot', summary: 'Toronto has a pronounced seasonal change in solar angle, so the same outdoor routine produces very different modeled results in January and July.' },
  { id: 'ca-on-sudbury', slug: 'ca/ontario/sudbury', displayName: 'Greater Sudbury', countryCode: 'CA', countryName: 'Canada', subdivision: 'Ontario', aliases: ['sudbury', 'greater sudbury'], latitude: 46.4917, longitude: -80.9930, elevation_km: 0.347, coordinateSource: 'Natural Resources Canada geographical names', editorialStatus: 'pilot', summary: 'Greater Sudbury is farther north and higher than Toronto, making its winter and shoulder-season estimates useful for northern Ontario residents.' },
  { id: 'ca-qc-montreal', slug: 'ca/quebec/montreal', displayName: 'Montréal', countryCode: 'CA', countryName: 'Canada', subdivision: 'Quebec', aliases: ['montreal', 'montréal'], latitude: 45.5019, longitude: -73.5674, elevation_km: 0.036, coordinateSource: 'Natural Resources Canada geographical names', editorialStatus: 'pilot', summary: 'Montréal’s latitude produces a large summer-to-winter swing in modeled UVB availability.' },
  { id: 'ca-mb-winnipeg', slug: 'ca/manitoba/winnipeg', displayName: 'Winnipeg', countryCode: 'CA', countryName: 'Canada', subdivision: 'Manitoba', aliases: ['winnipeg manitoba'], latitude: 49.8951, longitude: -97.1384, elevation_km: 0.239, coordinateSource: 'Natural Resources Canada geographical names', editorialStatus: 'pilot', summary: 'Winnipeg is the northernmost large city in the pilot Canadian set and has a particularly short modeled UVB season.' },
  { id: 'ca-bc-vancouver', slug: 'ca/british-columbia/vancouver', displayName: 'Vancouver', countryCode: 'CA', countryName: 'Canada', subdivision: 'British Columbia', aliases: ['vancouver bc', 'vancouver british columbia'], latitude: 49.2827, longitude: -123.1207, elevation_km: 0.002, coordinateSource: 'Natural Resources Canada geographical names', editorialStatus: 'pilot', summary: 'Vancouver shares a northern latitude with Winnipeg but differs in elevation and climate; this model holds cloud cover constant so it does not represent a weather forecast.' },
  { id: 'us-mn-minneapolis', slug: 'us/minnesota/minneapolis', displayName: 'Minneapolis', countryCode: 'US', countryName: 'United States', subdivision: 'Minnesota', aliases: ['minneapolis mn', 'minneapolis minnesota'], latitude: 44.9778, longitude: -93.2650, elevation_km: 0.253, coordinateSource: 'USGS Geographic Names Information System', editorialStatus: 'pilot', summary: 'Minneapolis has a strong seasonal solar cycle and is a useful reference point for the Upper Midwest.' },
  { id: 'us-ny-new-york-city', slug: 'us/new-york/new-york-city', displayName: 'New York City', countryCode: 'US', countryName: 'United States', subdivision: 'New York', aliases: ['nyc', 'new york city'], latitude: 40.7128, longitude: -74.0060, elevation_km: 0.010, coordinateSource: 'USGS Geographic Names Information System', editorialStatus: 'pilot', summary: 'New York City is the calculator’s former default and provides a mid-latitude comparison for northern US cities.' },
  { id: 'us-wa-seattle', slug: 'us/washington/seattle', displayName: 'Seattle', countryCode: 'US', countryName: 'United States', subdivision: 'Washington', aliases: ['seattle wa', 'seattle washington'], latitude: 47.6062, longitude: -122.3321, elevation_km: 0.053, coordinateSource: 'USGS Geographic Names Information System', editorialStatus: 'pilot', summary: 'Seattle’s latitude drives the astronomical portion of this estimate; the fixed cloud assumption must be customized to explore different conditions.' },
  { id: 'gb-eng-london', slug: 'gb/england/london', displayName: 'London', countryCode: 'GB', countryName: 'United Kingdom', subdivision: 'England', aliases: ['london uk', 'london england'], latitude: 51.5074, longitude: -0.1278, elevation_km: 0.011, coordinateSource: 'Ordnance Survey Open Names', editorialStatus: 'pilot', summary: 'London is the southernmost European pilot but remains farther north than every North American pilot city.' },
  { id: 'no-55-tromso', slug: 'no/troms/tromso', displayName: 'Tromsø', countryCode: 'NO', countryName: 'Norway', subdivision: 'Troms', aliases: ['tromso', 'tromsø norway'], latitude: 69.6492, longitude: 18.9553, elevation_km: 0.010, coordinateSource: 'Norwegian Mapping Authority place names', editorialStatus: 'pilot', summary: 'Tromsø demonstrates polar-night and midnight-sun edge cases; low solar altitude can still limit modeled vitamin D production even when the sun remains above the horizon.' },
];

export const LOCATIONS_BY_ID = new Map(PILOT_LOCATIONS.map((location) => [location.id, location]));

export function getLocationBySlug(slug: string): LocationRecord | undefined {
  return PILOT_LOCATIONS.find((location) => location.slug === slug);
}
