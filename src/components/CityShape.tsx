import type { City } from '../lib/council'
import { COLOR, SHAPES } from '../lib/stats'

/** A city's outline. With `lines`, it is white and shows the council districts. */
export function CityShape({ city, lines }: { city: City; lines?: boolean }) {
  const s = SHAPES[city], [x0, y0, x1, y1] = s.bounds, w = x1 - x0, h = y1 - y0, p = lines ? 5 : 12, u = Math.max(w, h)
  return (
    <svg viewBox={`${x0 - p} ${y0 - p} ${w + 2 * p} ${h + 2 * p}`} aria-hidden="true">
      <path d={s.outer} fill={lines ? '#fff' : COLOR[city]} fillRule="evenodd" stroke="#15121c" strokeWidth={u * (lines ? 0.025 : 0.04)} strokeLinejoin="round" />
      {lines && <path d={s.lines} fill="none" stroke="#15121c" strokeWidth={u * 0.012} />}
    </svg>
  )
}
