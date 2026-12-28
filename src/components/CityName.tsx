import { cityClass, type City } from '../lib/council'

/** The city's name on its own color: San Antonio yellow, Austin pink, Houston purple, Midland blue, Odessa green. */
export const CityName = ({ city }: { city: City }) => <span className={`city-name ${cityClass(city)}`}>{city}</span>
