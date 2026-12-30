import read from '../data/read-through.json'
import { formatDate, type City } from '../lib/council'

/** How current a city is. The dates live in src/data/read-through.json. Change one when that city's newer minutes have been read. */
export function ReadThrough({ city, name }: { city: City; name?: boolean }) {
  const r: { through: string; also?: string } = read[city]
  return <p className="read-through"><b>{name ? `${city} records` : 'Records'} read through {formatDate(r.through)}</b> {r.also && `${r.also} `}Newer meetings get added after the city posts its records.</p>
}
