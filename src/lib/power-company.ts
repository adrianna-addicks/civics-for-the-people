import type { City } from './council'

/** Whether most homes in a city can pick their power company. */
export const POWER: Record<City, { pick: true } | { pick: false; name: string; owner: string }> = {
  'San Antonio': { pick: false, name: 'CPS Energy', owner: 'The city owns it.' },
  Austin: { pick: false, name: 'Austin Energy', owner: 'The city owns it.' },
  Brownsville: { pick: false, name: 'Brownsville Public Utilities Board', owner: 'The city owns it.' },
  'El Paso': { pick: false, name: 'El Paso Electric', owner: 'It’s a private company.' },
  Houston: { pick: true }, Dallas: { pick: true }, 'Fort Worth': { pick: true }, 'Corpus Christi': { pick: true },
  Laredo: { pick: true }, McAllen: { pick: true }, Midland: { pick: true }, Odessa: { pick: true }, Lubbock: { pick: true },
}
export const SHOP = 'https://www.powertochoose.org'
export const POWER_SOURCES = [
  { name: 'ERCOT, the Texas grid operator', url: 'https://www.ercot.com/files/docs/2025/11/17/ERCOT-Grid-Insights-Retail-Market.pdf' },
  { name: 'Public Utility Commission of Texas', url: 'https://puc.texas.gov/consumer/facts/faq/muni' },
  { name: 'AEP Texas', url: 'https://www.aeptexas.com/info/facts/' },
  { name: 'Oncor', url: 'https://www.oncor.com/content/oncorwww/us/en/home/about-us/area-managers.html' },
]
export const powerTag = (c: City) => (POWER[c].pick ? 'You pick the company' : 'One company, no choice')
/** For the two-city page. Empty when both cities work the same way. */
export const powerGap = (a: City, b: City) => (POWER[a].pick === POWER[b].pick ? '' : `You pick the company in ${POWER[a].pick ? a : b}, not in ${POWER[a].pick ? b : a}`)
