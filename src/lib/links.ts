import { slug, type City } from './council'

/** Official address lookups. */
export const LOOKUP: Record<City, string> = {
  'San Antonio': 'https://gis.sanantonio.gov/mycouncilmember/default.html',
  Houston: 'https://www.houstontx.gov/council/whoismycm.html',
  Dallas: 'https://dallasgis.maps.arcgis.com/apps/instant/sidebar/index.html?appid=1c2709d11a3c4525b3916bccb6b860fd',
  'El Paso': 'https://gis.elpasotexas.gov/districting/',
  'Corpus Christi': 'https://www.arcgis.com/apps/mapviewer/index.html?webmap=29c1301be7294443b4543c98edd2df01',
  Laredo: 'https://maps.openlaredo.com/apps/a28f2ba1a7b34620a97ac50d39da7000/explore',
  'Fort Worth': 'https://www.fortworthtexas.gov/government/districts',
  McAllen: 'https://www.mcallen.net/images/default-source/city-commission/electiondistrictsall.png?sfvrsn=2',
  Brownsville: 'https://www.brownsvilletx.gov/m/newsflash/home/detail/3120',
  Midland: 'https://experience.arcgis.com/experience/51f9828625bf4824860ac33fc1186665',
  Lubbock: 'https://experience.arcgis.com/experience/51fb652e64b74f7db0fc7d0e0ed81bd3',
  Odessa: 'https://experience.arcgis.com/experience/ae4ab863ee8e49b695c79e892a19d454',
  Austin: 'https://www.austintexas.gov/council/city-council-district-map',
}

/** What the reader has to do once there. McAllen posts a picture and Brownsville a page that leads to its map. */
export const LOOKUP_SAYS = (city: City) => (city === 'McAllen' ? 'Open the city’s district map and find your street' : city === 'Brownsville' ? 'Open the city’s page about its district map, then follow it to the map' : city === 'Laredo' || city === 'Corpus Christi' ? 'Open the city’s district map' : 'Look up your address on the city’s site')

/** Each city has its own page of rules. Without a city, the list of all of them. */
export const powerPath = (city: City | null) => (city ? `/power/${slug(city)}` : '/power')

/** Cities with a colleges page so far. It lives here so other pages don’t load the whole college list. */
export const HAS_COLLEGES: City[] = ['Austin', 'Brownsville', 'Corpus Christi', 'Dallas', 'El Paso', 'Fort Worth', 'Houston', 'Laredo', 'Lubbock', 'McAllen', 'Midland', 'Odessa', 'San Antonio']
