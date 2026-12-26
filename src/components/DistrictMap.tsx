import { useState } from 'react'
import { describe, formatDate, kindOf, result, seatVote, type Official, type Vote } from '../lib/council'
import { DISTRICTS, MAP_BOX } from '../lib/districts'

interface Props { members: Official[]; votes: Vote[]; selected: string | null; onSelect: (id: string) => void }

const BOX = `-4 -4 ${MAP_BOX[0] + 8} ${MAP_BOX[1] + 8}`

export function DistrictMap({ members, votes, selected, onSelect }: Props) {
  const [id, setId] = useState(votes[0].id)
  const vote = votes.find((v) => v.id === id) ?? votes[0]
  const mayor = members.find((m) => m.seat === 'Mayor')!
  const districts = DISTRICTS.map((d, i) => ({ ...d, number: i + 1, member: members.find((m) => m.seat === `District ${i + 1}`)! }))
  const mayorKind = kindOf(vote.votes[mayor.id])

  return (
    <section aria-labelledby="where">
      <h2 id="where">Where the votes come from</h2>
      <p className="lede">Each district takes the color of its council member’s vote. Choose a vote, then choose a district to follow its member.</p>
      <svg className="shapes" aria-hidden="true"><defs>{districts.map((d) => <path key={d.number} id={`d${d.number}`} d={d.shape} />)}</defs></svg>
      <div className="where">
        <div className="big">
          <h3 aria-live="polite">{vote.title}</h3>
          <p className="date">{formatDate(vote.date)}. {result(vote)}</p>
          <svg className="districts" viewBox={BOX} role="group" aria-label="San Antonio council districts">
            {districts.map((d) => {
              const kind = kindOf(seatVote(vote, d.member.id))
              const temp = vote.temporary?.holds === d.member.id ? vote.temporary : null
              const label = temp
                ? `District ${d.number}, held that day by ${temp.name}: ${describe(temp.vote).toLowerCase()}. Now ${d.member.name}`
                : `District ${d.number}, ${d.member.name}: ${describe(vote.votes[d.member.id]).toLowerCase()}`
              return (
                <g key={d.number} className={`${kind}${selected === d.member.id ? ' on' : ''}`} role="button" tabIndex={0} aria-label={label} aria-pressed={selected === d.member.id}
                  onClick={() => onSelect(d.member.id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(d.member.id) } }}>
                  <title>{label}</title>
                  <use href={`#d${d.number}`} />
                </g>
              )
            })}
            {districts.map((d) => <text key={d.number} className={kindOf(seatVote(vote, d.member.id))} x={d.x} y={d.y + 4} aria-hidden="true">{d.number}</text>)}
          </svg>
          <button className="mayor" aria-pressed={selected === mayor.id} onClick={() => onSelect(mayor.id)}>
            <i className={`swatch ${mayorKind}`} aria-hidden="true" /><span>Mayor {mayor.name}, whole city: {describe(vote.votes[mayor.id]).toLowerCase()}</span>
          </button>
          <ul className="legend" aria-hidden="true">
            <li><i className="swatch yes" />Yes</li><li><i className="swatch no" />No</li><li><i className="swatch abstain" />Abstained</li><li><i className="swatch absent" />Did not vote</li>
          </ul>
          {vote.temporary && <p className="note">{vote.temporary.seat} was held by a temporary member, {vote.temporary.name}.</p>}
        </div>
        <div className="thumbs" role="group" aria-label="Choose a vote">
          {votes.map((v) => (
            <button key={v.id} aria-pressed={v.id === vote.id} onClick={() => setId(v.id)}>
              <svg viewBox={BOX} aria-hidden="true">
                {districts.map((d) => <use key={d.number} href={`#d${d.number}`} className={kindOf(seatVote(v, d.member.id))} />)}
              </svg>
              <span className="title">{v.short}</span>
              <span className="date">{result(v)}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
