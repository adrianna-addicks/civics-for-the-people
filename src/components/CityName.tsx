import { cityClass, type City } from '../lib/council'

/** The city's name on its own color: San Antonio yellow, Austin pink, Houston purple, Dallas silver, Fort Worth ice blue, El Paso copper, Corpus Christi mint, Laredo olive, McAllen sand, Brownsville coral, Midland blue, Odessa green, Lubbock orchid. */
export const CityName = ({ city }: { city: City }) => <span className={`city-name ${cityClass(city)}`}>{city}</span>
