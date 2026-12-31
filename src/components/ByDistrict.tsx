import Link from 'next/link'
import { useState } from 'react'
import { BY_DISTRICT, councilVote, questionsOf } from '../lib/ballot'
import { called, cityClass, describe, districtName, districtNumber, firstDistrict, isAtLarge, isMayor, kindOf, membersOf, seatVote, slug, standIn, type City } from '../lib/council'
import { MAPS } from '../lib/districts'
import { LOOKUP, LOOKUP_SAYS } from '../lib/links'
import { Sources } from './Sources'

const n = (x: number) => x.toLocaleString('en-US')
const pct = ([a, b]: [number, number]) => (a / (a + b)) * 100
const span = (list: number[]) => { const lo = Math.round(Math.min(...list)), hi = Math.round(Math.max(...list)); return lo === hi ? `${lo}%` : `${lo}% to ${hi}%` }

/** How each council district voted, next to how its own council member voted. */
export function ByDistrict({ city, picked, onPick }: { city: City; picked: string | null; onPick: (id: string) => void }) {
  const [near, setNear] = useState<number | null>(null)
  const d = BY_DISTRICT[city]
  if (!d) return null
  const qs = questionsOf(city).filter((q) => d.counts[q.id]), q = qs.find((x) => x.id === picked) ?? qs[0], { rows } = d.counts[q.id], vote = councilVote(q)!
  const members = membersOf(city), first = firstDistrict(city), citywide = members.filter((m) => isMayor(m.id) || isAtLarge(m)), { box, districts } = MAPS[city]
  const yes = rows.filter((r) => r[0] > r[1]).length, turnout = d.turnout.map(([a, b]) => (a / b) * 100), low = turnout.indexOf(Math.min(...turnout)), high = turnout.indexOf(Math.max(...turnout))
  const name = (i: number) => `District ${districtName(city, i + first)}`
  return (
    <section aria-labelledby="by-district" id="district-votes">
      <h2 id="by-district">How each district voted</h2>
      <div className="picks" role="group" aria-label="Pick a question">{qs.map((x) => <button key={x.id} type="button" aria-pressed={x === q} onClick={() => onPick(x.id)}>{x.title}</button>)}</div>
      <p className="xc-about" aria-live="polite"><b>{yes === rows.length ? `All ${rows.length} districts voted yes. The share who said yes was ${span(rows.map(pct))}.` : yes === 0 ? `All ${rows.length} districts voted no.` : `${yes} districts voted yes and ${rows.length - yes} voted no.`}</b> {q.about}</p>
      <p className="by-petition">Council voted on putting this on the ballot. People voted on the idea itself. So if a member and their district don’t match, it doesn’t mean they disagreed.</p>
      <div className={`district-in ${cityClass(city)}`}>
        <div className="district-map">
          <svg viewBox={`-4 -4 ${box[0] + 8} ${box[1] + 8}`} role="img" aria-label={`Map of ${city}’s council districts`}>
            {districts.map((x, i) => <path key={i} d={x.shape} className={near === i ? 'on' : undefined} onMouseEnter={() => setNear(i)} onMouseLeave={() => setNear(null)} />)}
            {districts.map((x, i) => <text key={i} x={x.x} y={x.y + 5} aria-hidden="true">{districtName(city, i + first)}</text>)}
          </svg>
          <p><a href={LOOKUP[city]} target="_blank" rel="noreferrer">{LOOKUP_SAYS(city)}</a></p>
        </div>
        <ul className="district-rows">{rows.map((r, i) => { const m = members.find((x) => districtNumber(x) === i + first)!, p = seatVote(vote, m.id), who = standIn(vote, m.id)?.name; return (
          <li key={i} className={near === i ? 'on' : undefined} onMouseEnter={() => setNear(i)} onMouseLeave={() => setNear(null)}>
            <div className="district-who"><h3>{name(i)}</h3><p>{who ?? <Link href={`/members/${slug(m.id)}`}>{called(m.id)}</Link>} <span className={`cast-as ${kindOf(p)}`}>{describe(p)}</span></p></div>
            <div><span className="vote-bar" aria-hidden="true"><i style={{ width: `${pct(r)}%` }} /></span><p className="said"><b>{Math.round(pct(r))}% yes</b><small>{n(r[0])} yes, {n(r[1])} no. {Math.round(turnout[i])}% of voters turned out.</small></p></div>
          </li>) })}</ul>
      </div>
      <p className="xc-about">Turnout went from {Math.round(turnout[low])}% in {name(low)} to {Math.round(turnout[high])}% in {name(high)}.</p>
      <p className="note"><b>Elected by the whole city, so not in a district:</b> {citywide.map((m, i) => <span key={m.id}>{i > 0 && ', '}<Link href={`/members/${slug(m.id)}`}>{called(m.id)}</Link> ({describe(seatVote(vote, m.id)).toLowerCase()})</span>)}.</p>
      <p className="note">{d.note}</p>
      <Sources items={[d.source]} />
    </section>
  )
}
