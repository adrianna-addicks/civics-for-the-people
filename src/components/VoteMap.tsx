import { useMemo, useState } from 'react'
import { forceCollide, forceLink, forceManyBody, forceSimulation, type SimulationNodeDatum } from 'd3-force'
import { agreement, type Official, type Vote } from '../lib/council'

interface Node extends SimulationNodeDatum { id: string }
interface Pair { a: string; b: string; rate: number; same: number; shared: number }
interface Props {
  members: Official[]
  votes: Vote[]
  selected: string | null
  onSelect: (id: string | null) => void
}

const W = 760
const H = 460

export function VoteMap({ members, votes, selected, onSelect }: Props) {
  const [threshold, setThreshold] = useState(80)

  const { points, pairs } = useMemo(() => {
    const pairs: Pair[] = []
    members.forEach((m, i) => members.slice(i + 1).forEach((n) => pairs.push({ a: m.id, b: n.id, ...agreement(m.id, n.id, votes) })))
    const nodes: Node[] = members.map((m, i) => ({ id: m.id, x: i * 60, y: (i % 3) * 60 }))
    const links = pairs.map((p) => ({ source: p.a, target: p.b, rate: p.rate }))
    // Distance follows disagreement. The layout is fixed, so the map looks the same on every visit.
    forceSimulation(nodes)
      .force('link', forceLink<Node, (typeof links)[number]>(links).id((d) => d.id).distance((l) => 60 + (1 - l.rate) * 420).strength(0.5))
      .force('charge', forceManyBody().strength(-60))
      .force('collide', forceCollide(48))
      .stop()
      .tick(400)
    const xs = nodes.map((n) => n.x!), ys = nodes.map((n) => n.y!)
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
    const k = Math.min((W - 150) / (x1 - x0), (H - 90) / (y1 - y0))
    const points: Record<string, { x: number; y: number }> = {}
    nodes.forEach((n) => {
      points[n.id] = {
        x: Math.round(W / 2 + (n.x! - (x0 + x1) / 2) * k),
        y: Math.round(H / 2 - 8 + (n.y! - (y0 + y1) / 2) * k),
      }
    })
    return { points, pairs }
  }, [members, votes])

  const shown = pairs.filter((p) => p.shared > 0 && p.rate * 100 >= threshold)
  const touches = (p: Pair) => p.a === selected || p.b === selected

  return (
    <section aria-labelledby="map">
      <h2 id="map">Who votes together</h2>
      <p className="lede">Members near each other tend to vote alike, though the spacing is approximate. A line joins every pair that agrees at least this often:</p>
      <label className="slider">
        <input type="range" min={50} max={100} step={5} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} />
        <output>{threshold}% of votes, {shown.length} {shown.length === 1 ? 'pair' : 'pairs'}</output>
      </label>
      <svg className="map" viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Map of members placed by how often they vote the same way">
        {shown.map((p) => (
          <line key={p.a + p.b} x1={points[p.a].x} y1={points[p.a].y} x2={points[p.b].x} y2={points[p.b].y}
            className={selected ? (touches(p) ? 'near' : 'far') : undefined}>
            <title>{`${p.a} and ${p.b}: same vote ${p.same} of ${p.shared} times`}</title>
          </line>
        ))}
        {members.map((m) => (
          <g key={m.id} transform={`translate(${points[m.id].x} ${points[m.id].y})`} role="button" tabIndex={0}
            aria-pressed={selected === m.id} className={selected === m.id ? 'on' : undefined}
            onClick={() => onSelect(selected === m.id ? null : m.id)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(selected === m.id ? null : m.id) } }}>
            <circle className="hit" r={26} />
            <circle className="dot" r={9} />
            <text y={27} textAnchor="middle">{m.id}</text>
          </g>
        ))}
      </svg>
    </section>
  )
}
