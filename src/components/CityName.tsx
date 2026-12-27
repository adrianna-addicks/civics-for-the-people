import { cityClass, type City } from '../lib/council'

/** The city's name on its own color: San Antonio is always yellow, Austin is always pink. */
export const CityName = ({ city }: { city: City }) => <span className={`city-name ${cityClass(city)}`}>{city}</span>
