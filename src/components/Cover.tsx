import type { City } from '../lib/council'
import { OUTLINES } from '../lib/outlines'

/** Cover art: a city as a die-cut sticker, drawn from its own council districts. */
export function Sticker({ city }: { city: City }) {
  const { outer, lines, bounds: [x, y, r, b] } = OUTLINES[city], pad = 12
  return (
    <svg className={`sticker ${city === 'Austin' ? 'atx' : 'sa'}`} viewBox={`${x - pad} ${y - pad} ${r - x + pad * 2} ${b - y + pad * 2}`} role="img" aria-label={`Map of ${city}’s council districts`} strokeLinejoin="round" strokeLinecap="round">
      <path d={outer} fill="#15121c" stroke="#15121c" strokeWidth="19" />
      <path d={outer} fill="#fff" stroke="#fff" strokeWidth="11" />
      <path className="land" d={outer} stroke="#15121c" strokeWidth="2.4" fillRule="evenodd" />
      <path d={lines} fill="none" stroke="#15121c" strokeWidth="1.7" />
    </svg>
  )
}
