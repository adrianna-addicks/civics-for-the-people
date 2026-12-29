import type { City } from './council'

/** Official address lookups. */
export const LOOKUP: Record<City, string> = {
  'San Antonio': 'https://gis.sanantonio.gov/mycouncilmember/default.html',
  Houston: 'https://www.houstontx.gov/council/whoismycm.html',
  Dallas: 'https://dallascityhall.com/government/Pages/city-council.aspx',
  'El Paso': 'https://www.elpasotexas.gov/government/',
  'Fort Worth': 'https://www.fortworthtexas.gov/government/districts',
  McAllen: 'https://mcallen.net/departments/commission',
  Brownsville: 'https://www.brownsvilletx.gov/',
  Midland: 'https://experience.arcgis.com/experience/51f9828625bf4824860ac33fc1186665',
  Odessa: 'https://experience.arcgis.com/experience/ae4ab863ee8e49b695c79e892a19d454',
  Austin: 'https://www.austintexas.gov/council/city-council-district-map',
}
