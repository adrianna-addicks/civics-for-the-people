import { useState } from 'react'
import { called, describe, formatDate, fullName, kindOf, result, seatVote, standIn, heldBy, isAtLarge, districtName, districtNumber, firstDistrict, type Official, type Vote } from '../lib/council'
import { MAPS } from '../lib/districts'
import { LOOKUP } from '../lib/links'
import { useShorter } from './Shorter'

interface Props { members: Official[]; votes: Vote[]; selected: string | null; onSelect: (id: string) => void }


const KEY = [['yes', 'Member voted yes'], ['no', 'Member voted no'], ['abstain', 'Member abstained'], ['absent', 'Member was recused, was absent, or the record doesn’t say']] as const

export function DistrictMap({ members, votes, selected, onSelect }: Props) {
  const [id, setId] = useState(votes[0].id)
  const { shown, pick, more } = useShorter(votes, 12)
  const { box, districts: shapes } = MAPS[votes[0].city]
  const BOX = `-4 -4 ${box[0] + 8} ${box[1] + 8}`
  const vote = votes.find((v) => v.id === id) ?? votes[0]
  const mayor = members.find((m) => m.seat === 'Mayor')!
  const citywide = members.filter((m) => m === mayor || isAtLarge(m))
  const first = firstDistrict(votes[0].city)
  const districts = shapes.map((d, i) => ({ ...d, number: i + first, member: members.find((m) => districtNumber(m) === i + first)!, name: districtName(votes[0].city, i + first) }))

  return (
    <section aria-labelledby="where">
      <h2 id="where">Votes by district</h2>
      <p className="lede">Each district takes the color of its council member’s vote. Choose a vote, then tap a district to see its member’s votes.</p>
      <p className="lookup">Don’t know your district? <a href={LOOKUP[vote.city]} target="_blank" rel="noreferrer">Look it up by address on the city’s site</a></p>
      <svg className="shapes" aria-hidden="true"><defs>{districts.map((d) => <path key={d.number} id={`d${d.number}`} d={d.shape} />)}</defs></svg>
      <div className="where">
        <div className="big">
          <h3 aria-live="polite">{vote.title}</h3>
          <p className="date">{formatDate(vote.date)}. {result(vote)}{!vote.official && '. From news coverage; the city has not posted its minutes'}</p>
          <ul className="legend">
            {KEY.filter(([kind]) => kind === 'yes' || kind === 'no' || districts.some((d) => kindOf(seatVote(vote, d.member.id)) === kind))
              .map(([kind, words]) => <li key={kind}><i className={`swatch ${kind}`} aria-hidden="true" />{words}</li>)}
          </ul>
          <svg className="districts" viewBox={BOX} role="group" aria-label={`${vote.city} council districts`}>
            {districts.map((d) => {
              const kind = kindOf(seatVote(vote, d.member.id))
              const temp = standIn(vote, d.member.id)
              const label = temp
                ? `District ${d.name}, held that day by ${temp.name}: ${describe(temp.vote).toLowerCase()}. Now ${d.member.name}`
                : `District ${d.name}, ${d.member.name}: ${describe(vote.votes[d.member.id]).toLowerCase()}`
              return (
                <g key={d.number} className={`${kind}${selected === d.member.id ? ' on' : ''}`} role="button" tabIndex={0} aria-label={label} aria-pressed={selected === d.member.id}
                  onClick={() => onSelect(d.member.id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(d.member.id) } }}>
                  <title>{label}</title>
                  <use href={`#d${d.number}`} />
                </g>
              )
            })}
            {districts.map((d) => <text key={d.number} className={kindOf(seatVote(vote, d.member.id))} x={d.x} y={d.y + 4} aria-hidden="true">{d.name}</text>)}
          </svg>
          <p className="mayor">
            {citywide.length > 1 ? `The mayor and ${citywide.length - 1 === 1 ? 'one member are' : `${citywide.length - 1} members are`} elected by the whole city, so there is no one district to color.` : 'The mayor is the only member elected by the whole city, so there is no one district to color.'} On this vote, {citywide.map((m, i) => <span key={m.id}>{i > 0 && (i === citywide.length - 1 ? ' and ' : ', ')}{fullName(m)} <strong>{describe(vote.votes[m.id]).toLowerCase()}</strong></span>)}.{' '}
            <button className="text" onClick={() => onSelect(mayor.id)}>Follow {called(mayor.id)}</button>
          </p>
          {heldBy(vote).map((s) => <p key={s} className="note">{s}</p>)}
        </div>
        <div>
        <h3 className="pick-title">Choose a vote</h3>
        {pick}
        <div className="thumbs" role="group" aria-label="Choose a vote">
          {shown.map((v) => (
            <button key={v.id} aria-pressed={v.id === vote.id} onClick={() => setId(v.id)}>
              <svg viewBox={BOX} aria-hidden="true">
                {districts.map((d) => <use key={d.number} href={`#d${d.number}`} className={kindOf(seatVote(v, d.member.id))} />)}
              </svg>
              <span className="title">{v.short}</span>
              <span className="date">{result(v)}</span>
            </button>
          ))}
        </div>
        {more}
        </div>
      </div>
    </section>
  )
}
