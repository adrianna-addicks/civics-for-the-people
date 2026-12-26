import { useState } from 'react'
import { agreement, called, fullName, seatLabel, type Official, type Vote } from '../lib/council'

interface Props {
  members: Official[]
  votes: Vote[]
  selected: string | null
  onSelect: (id: string | null) => void
}

const W = 740
const H = 496
const R = 196

export function Threads({ members, votes, selected, onSelect }: Props) {
  const [topic, setTopic] = useState<string | null>(null)
  const [threshold, setThreshold] = useState(80)

  const topics = [...new Set(votes.map((v) => v.topic).filter((t): t is string => !!t))]
  const counted = topic ? votes.filter((v) => v.topic === topic) : votes

  // Places on the ring follow district number and never move. Only the threads carry meaning.
  const at = Object.fromEntries(members.map((m, i) => {
    const angle = (i / members.length) * 2 * Math.PI - Math.PI / 2
    return [m.id, { x: Math.round(W / 2 + R * Math.cos(angle)), y: Math.round(H / 2 + R * Math.sin(angle)), cos: Math.cos(angle), sin: Math.sin(angle) }]
  }))

  const pairs = members.flatMap((m, i) => members.slice(i + 1).map((n) => ({ a: m.id, b: n.id, ...agreement(m.id, n.id, counted) })))
  const shown = pairs.filter((p) => p.shared > 0 && p.rate * 100 >= threshold)
  const mine = (p: { a: string; b: string }) => p.a === selected || p.b === selected
  const joined = shown.filter(mine).map((p) => (p.a === selected ? p.b : p.a))

  return (
    <section aria-labelledby="threads">
      <h2 id="threads">The threads between them</h2>
      <p className="lede">A thread joins two members who vote the same way. Where a name sits on the ring is only its district order. Change the issue and watch the threads move.</p>
      <div className="topics" role="group" aria-label="Issue">
        {[null, ...topics].map((t) => (
          <button key={t ?? 'all'} aria-pressed={topic === t} onClick={() => setTopic(t)}>{t ?? 'All votes'}</button>
        ))}
      </div>
      <label className="slider">
        <span>Agree at least</span>
        <input type="range" min={50} max={100} step={5} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} />
        <output>{threshold}% of {counted.length} votes</output>
      </label>
      <p className="reading" aria-live="polite">
        {selected
          ? <>{joined.length
              ? `${called(selected)} is joined to ${joined.map(called).join(', ')}.`
              : `No one here votes with ${called(selected)} at least ${threshold}% of the time. Move the slider left to see looser threads.`}{' '}
              <button className="text" onClick={() => onSelect(null)}>Clear</button></>
          : `${shown.length} of ${pairs.length} pairs are joined. Choose a name to follow one person’s threads.`}
      </p>
      <svg className="map" viewBox={`0 -24 ${W} ${H + 24}`} role="group" aria-label="Council members in a ring, joined when they vote the same way">
        {shown.map((p) => {
          const a = at[p.a], b = at[p.b]
          const bend = (v: number, mid: number) => Math.round(mid + (v - mid) * 0.45)
          return (
            <path key={p.a + p.b} className={selected ? (mine(p) ? 'near' : 'far') : undefined}
              d={`M${a.x} ${a.y}Q${bend((a.x + b.x) / 2, W / 2)} ${bend((a.y + b.y) / 2, H / 2)} ${b.x} ${b.y}`}
              strokeWidth={p.rate === 1 ? 4 : p.rate >= 0.9 ? 2.5 : 1.25}>
              <title>{`${called(p.a)} and ${called(p.b)}: same vote ${p.same} of ${p.shared} times`}</title>
            </path>
          )
        })}
        {members.map((m) => {
          const p = at[m.id]
          const words = m.id.includes('-') ? m.id.split(/(?<=-)/) : called(m.id).split(' ')
          const anchor = p.cos > 0.2 ? 'start' : p.cos < -0.2 ? 'end' : 'middle'
          const x = anchor === 'middle' ? 0 : Math.sign(p.cos) * 18
          const top = anchor === 'middle' ? (p.sin < 0 ? -18 - (words.length - 1) * 20 : 32) : 6 - (words.length - 1) * 10
          const toggle = () => onSelect(selected === m.id ? null : m.id)
          return (
            <g key={m.id} transform={`translate(${p.x} ${p.y})`} role="button" tabIndex={0} aria-label={`${fullName(m)}, ${seatLabel(m)}`}
              aria-pressed={selected === m.id} className={selected === m.id ? 'on' : selected && !joined.includes(m.id) ? 'off' : undefined}
              onClick={toggle} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle() } }}>
              <circle className="hit" r={28} />
              <circle className="dot" r={9} />
              <text textAnchor={anchor}>{words.map((w, i) => <tspan key={w} x={x} y={top + i * 20}>{w}</tspan>)}</text>
            </g>
          )
        })}
      </svg>
      <p className="note">Thickest threads: the same vote every time. Medium: at least 90%.</p>
    </section>
  )
}
