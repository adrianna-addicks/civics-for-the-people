import { MAPS } from '../lib/districts'
import type { City } from '../lib/council'

const City = ({ city, x, y, width, turn, fill }: { city: City; x: number; y: number; width: number; turn: number; fill: string }) => {
  const { box, districts } = MAPS[city], k = width / box[0]
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${k})`} strokeLinejoin="round">
      <g fill="#15121c" stroke="#15121c" strokeWidth={22 / k}>{districts.map((d, i) => <path key={i} d={d.shape} />)}</g>
      <g fill="#fff" stroke="#fff" strokeWidth={13 / k}>{districts.map((d, i) => <path key={i} d={d.shape} />)}</g>
      <g fill={fill} stroke="#15121c" strokeWidth={2.4 / k}>{districts.map((d, i) => <path key={i} d={d.shape} />)}</g>
    </g>
  )
}

/** Cover art: both cities as die-cut stickers, drawn from their own district lines. */
export function Cover() {
  const tag = (x: number, y: number, w: number, turn: number, text: string) => (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d={`M0 0H${w}V52H0Z`} fill="#15121c" />
      <text x={w / 2} y={38} textAnchor="middle" fontFamily="'Permanent Marker', 'Comic Sans MS', cursive" fontSize="32" fill="#ffe600">{text}</text>
    </g>
  )
  return (
    <svg className="tab" viewBox="0 0 480 860" role="img" aria-label="District maps of Austin and San Antonio, drawn as two stickers.">
      <City city="Austin" x={130} y={24} width={300} turn={6} fill="#ff5c9e" />
      <City city="San Antonio" x={22} y={452} width={350} turn={-5} fill="#ffe600" />
      {tag(38, 330, 150, -7, 'Austin')}
      {tag(238, 756, 226, 4, 'San Antonio')}
    </svg>
  )
}
