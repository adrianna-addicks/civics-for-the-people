import { useState } from 'react'
import { topicsOf, agreement, called, enough, fullName, seatLabel, type Official, type Vote } from '../lib/council'

interface Props {
  members: Official[]
  votes: Vote[]
  selected: string | null
  onSelect: (id: string | null) => void
}

const W = 740
const H = 496
const R = 196

/** Pairs of members who cast the same vote at least `threshold` percent of the time. */
export function links(members: Official[], votes: Vote[], threshold: number) {
  return members.flatMap((m, i) => members.slice(i + 1).map((n) => ({ a: m.id, b: n.id, ...agreement(m.id, n.id, votes) })))
    .filter((p) => p.shared >= enough(votes) && p.rate * 100 >= threshold)
}

/** The ring map. Used on the front page and on the vote maps page. */
export function Ring({ members, votes, threshold, selected, onSelect }: Props & { threshold: number }) {
  // Places on the ring follow district number and never move. Only the threads carry meaning.
  const at = Object.fromEntries(members.map((m, i) => {
    const angle = (i / members.length) * 2 * Math.PI - Math.PI / 2
    return [m.id, { x: Math.round(W / 2 + R * Math.cos(angle)), y: Math.round(H / 2 + R * Math.sin(angle)), cos: Math.cos(angle), sin: Math.sin(angle) }]
  }))

  const shown = links(members, votes, threshold)
  const mine = (p: { a: string; b: string }) => p.a === selected || p.b === selected
  const joined = shown.filter(mine).map((p) => (p.a === selected ? p.b : p.a))
  return (
    <svg className="map" viewBox={`0 -24 ${W} ${H + 24}`} role="group" aria-label="Council members in a ring, joined when they vote the same way">
      {shown.map((p) => {
        const a = at[p.a], b = at[p.b]
        const bend = (v: number, mid: number) => Math.round(mid + (v - mid) * 0.45)
        return (
          <path key={p.a + p.b} className={selected ? (mine(p) ? 'near' : 'far') : undefined}
            d={`M${a.x} ${a.y}Q${bend((a.x + b.x) / 2, W / 2)} ${bend((a.y + b.y) / 2, H / 2)} ${b.x} ${b.y}`}
            strokeWidth={p.rate === 1 ? 8 : p.rate >= 0.9 ? 4.5 : 2}>
            <title>{`${called(p.a)} and ${called(p.b)}: same vote ${p.same} of ${p.shared} times`}</title>
          </path>
        )
      })}
      {members.map((m) => {
        const p = at[m.id]
        // On a big council the names by the bottom sit on one line, a little lower, to stay clear of the next dot.
        const low = Math.abs(p.cos) > 0.15 && Math.abs(p.cos) < 0.2 && p.sin > 0
        const words = low ? [called(m.id)] : m.id.includes('-') ? m.id.split(/(?<=-)/) : called(m.id).split(' ')
        const anchor = p.cos > 0.15 ? 'start' : p.cos < -0.15 ? 'end' : 'middle'
        const x = anchor === 'middle' ? 0 : Math.sign(p.cos) * 23
        const top = anchor === 'middle' ? (p.sin < 0 ? -30 - (words.length - 1) * 20 : 42) : low ? 20 : 6 - (words.length - 1) * 10
        const toggle = () => onSelect(selected === m.id ? null : m.id)
        return (
          <g key={m.id} transform={`translate(${p.x} ${p.y})`} role="button" tabIndex={0} aria-label={`${fullName(m)}, ${seatLabel(m)}`}
            aria-pressed={selected === m.id} className={selected === m.id ? 'on' : selected && !joined.includes(m.id) ? 'off' : undefined}
            onClick={toggle} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle() } }}>
            <circle className="hit" r={28} />
            <circle className="dot" r={13} />
            <text textAnchor={anchor}>{words.map((w, i) => <tspan key={w} x={x} y={top + i * 20}>{w}</tspan>)}</text>
          </g>
        )
      })}
    </svg>
  )
}

const list = (n: string[]) => (n.length < 2 ? n.join('') : `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`)

/** Sets of three or more where every pair is joined, biggest first, leaving out sets inside a bigger one. */
export function groups(members: Official[], pairs: { a: string; b: string }[]) {
  const joined = new Set(pairs.flatMap((p) => [`${p.a}|${p.b}`, `${p.b}|${p.a}`]))
  const found: string[][] = []
  const grow = (set: string[], from: number) => {
    let bigger = false
    members.forEach((m, i) => { if (!set.includes(m.id) && set.every((s) => joined.has(`${s}|${m.id}`))) { bigger = true; if (i >= from) grow([...set, m.id], i + 1) } })
    if (!bigger && set.length > 2) found.push(set)
  }
  grow([], 0)
  return found.sort((a, b) => b.length - a.length)
}

const TOPIC: Record<string, string> = { Desalination: 'desalination', 'Mayor’s removal hearing': 'the mayor’s removal hearing', 'Bridges and border': 'bridges and the border', 'Water supply': 'the water supply', 'Land use': 'land use', 'Oil and gas': 'oil and gas', 'Business deals': 'business deals', 'Streets and fees': 'streets and fees', Streets: 'streets', 'Public safety': 'public safety', 'Lawsuits and payouts': 'lawsuits and payouts', Arena: 'the arena', 'City Hall': 'the City Hall building', 'Deck plaza': 'the I-10 deck plaza', 'Gas and electric': 'gas and electric cases', 'Convention center': 'the convention center', Budget: 'the budget', 'Council rules': 'council rules', 'Data centers': 'data centers', Housing: 'housing', Immigration: 'immigration', Development: 'development', '911 dispatch': '911 dispatch', 'City contracts': 'city contracts', 'I-35 caps': 'the I-35 caps', 'Short-term rentals': 'short-term rentals', 'Parks and animals': 'parks and animals', 'Health and services': 'health and services', 'Water rates': 'water rates', Homelessness: 'homelessness', 'Board seats': 'board seats', 'Business rules': 'business rules' }

/** Says in words what the lines show. Counts only, never why. */
function Reading({ members, all, counted, topic, threshold }: { members: Official[]; all: Vote[]; counted: Vote[]; topic: string | null; threshold: number }) {
  const pairs = links(members, counted, threshold), sets = groups(members, pairs)
  const about = topic ? `${counted.length} votes on ${TOPIC[topic] ?? topic}` : `${counted.length} votes`
  const often = threshold === 100 ? 'every time' : `at least ${threshold}% of the time`
  const took = (id: string) => counted.filter((v) => ['yes', 'no', 'abstain'].includes(v.votes[id])).length
  const fresh = members.filter((m) => took(m.id) < enough(counted))
  const alone = members.filter((m) => !fresh.includes(m) && !pairs.some((p) => p.a === m.id || p.b === m.id))
  const top = sets[0], points: string[] = []
  if (!pairs.length) points.push(`No two members voted the same way ${often} on these ${about}. Move the slider left to see more lines.`)
  else if (!top) points.push(`Only pairs, no groups. ${pairs.length === 1 ? 'One pair' : `${pairs.length} pairs`} voted the same way ${often} on these ${about}.`)
  else {
    points.push(`${list(top.map(called))} voted alike ${often}, across these ${about}.`)
    if (threshold === 100) {
      const against = members.filter((m) => !top.includes(m.id) && counted.every((v) => { const mine = v.votes[m.id], theirs = v.votes[top[0]]; return (mine === 'yes' && theirs === 'no') || (mine === 'no' && theirs === 'yes') }))
      if (against.length) points.push(`${list(against.map((m) => called(m.id)))} voted against them every time.`)
    }
    if (sets.length > 1) points.push(sets.length === 2 ? `A second group also voted alike that often: ${list(sets[1].map(called))}.` : `${sets.length - 1} other groups also voted alike that often. The largest is ${list(sets[1].map(called))}.`)
    if (topic) {
      const spread = top.flatMap((a, i) => top.slice(i + 1).map((b) => ({ a, b, ...agreement(a, b, all) }))).sort((x, y) => x.rate - y.rate)[0]
      if (spread.rate < 0.6) points.push(`That does not hold on everything. Across all subjects, ${called(spread.a)} and ${called(spread.b)} matched on only ${spread.same} of ${spread.shared} votes.`)
    }
  }
  if (pairs.length && alone.length && alone.length < 5) points.push(`No one matched ${list(alone.map((m) => called(m.id)))} that often here.`)
  return <div className="says" aria-live="polite"><h3>What this shows</h3><ul>{points.map((p) => <li key={p}>{p}</li>)}</ul><p className="note">Votes someone missed are left out.{fresh.length > 0 && ` Not enough votes yet to compare ${list(fresh.map((m) => called(m.id)))}.`}{topic && counted.length < 10 && ` With only ${counted.length} votes, treat this as a hint, not proof.`}</p></div>
}

export function Threads({ members, votes, selected, onSelect }: Props) {
  const [topic, setTopic] = useState<string | null>(null)
  const [threshold, setThreshold] = useState(80)

  const topics = topicsOf(votes)
  const counted = topic ? votes.filter((v) => v.topic === topic) : votes

  const shown = links(members, counted, threshold)
  const mine = (p: { a: string; b: string }) => p.a === selected || p.b === selected
  const joined = shown.filter(mine).map((p) => (p.a === selected ? p.b : p.a))

  return (
    <section aria-labelledby="threads">
      <h2 id="threads">Members who vote alike</h2>
      <p className="lede">Each line joins two people who usually vote the same way. A thicker line means they do it more often. Names sit in district order, so where someone sits means nothing. Voting alike does not show that people worked together.</p>
      <div className="topics" role="group" aria-label="Issue">
        {[null, ...topics].map((t) => (
          <button key={t ?? 'all'} aria-pressed={topic === t} onClick={() => setTopic(t)}>{t ?? 'All votes'}</button>
        ))}
      </div>
      <label className="slider">
        <span>Show people who voted the same way at least</span>
        <input type="range" min={50} max={100} step={5} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} />
        <output>{threshold}% of the time</output>
      </label>
      <Reading members={members} all={votes} counted={counted} topic={topic} threshold={threshold} />
      <p className="reading" aria-live="polite">
        {selected
          ? <>{joined.length
              ? `${called(selected)} is joined to ${joined.map(called).join(', ')}.`
              : `No one here votes with ${called(selected)} at least ${threshold}% of the time. Move the slider left to see more lines.`}{' '}
              <button className="text" onClick={() => onSelect(null)}>Clear</button></>
          : 'Choose a name to see only their lines.'}
      </p>
      <Ring members={members} votes={counted} threshold={threshold} selected={selected} onSelect={onSelect} />
      <p className="note">Thickest lines: the same vote every time. Medium: at least 90% of the time.</p>
    </section>
  )
}
