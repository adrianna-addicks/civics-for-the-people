import Link from 'next/link'
import { Fragment } from 'react'
import { agreement, called, formatDate, describe, fullName, result, standIn, tiesOnly, type Official, type Vote } from '../lib/council'
import { CopyLink } from './CopyLink'
import { Reasons } from './Reasons'
import { SixLine } from './SixLine'
import { useShorter } from './Shorter'
import { Sources } from './Sources'

interface Props {
  members: Official[]
  votes: Vote[]
  selected: string | null
  onSelect: (id: string | null) => void
  open: string | null
  onOpen: (id: string | null) => void
}

export function RollCall({ members, votes, selected, onSelect, open, onOpen }: Props) {
  const { shown, pick, more } = useShorter(votes, 12, open)
  const person = members.find((m) => m.id === selected)

  return (
    <section aria-labelledby="roll">
      <h2 id="roll">How everyone voted</h2>
      <p className="lede" aria-live="polite">
        {person
          ? <>Compared with {fullName(person)}. The number under each name is how often they voted the same way. Faded votes differ from {called(person.id)}’s. <button className="text" onClick={() => onSelect(null)}>Clear</button></>
          : 'Mayor first, then by district, then anyone elected citywide. Choose a name to compare everyone with that person. Choose a vote to read what it did and what members said.'}
      </p>
      <ul className="legend" aria-hidden="true">
        <li><i className="mark yes" />Yes</li>
        <li><i className="mark no" />No</li>
        <li><i className="mark abstain" />Abstained</li>
        <li><i className="temp out">R</i>Recused</li>
        <li><i className="mark absent" />No vote on file: away, on leave, not recorded, not on council yet{members.some(tiesOnly) ? ' or no tie for the mayor to break' : ''}</li>
        {votes.some((v) => v.temporary || v.former) && <li><i className="temp">T</i>Someone else held the seat then</li>}
      </ul>

      {pick}
      <table className="roll">
        <thead>
          <tr>
            <th scope="col" className="what"><span className="sr">Vote</span></th>
            {members.map((m) => {
              const a = selected && selected !== m.id ? agreement(selected, m.id, votes) : null
              return (
                <th key={m.id} scope="col" className="who">
                  <button aria-pressed={selected === m.id} onClick={() => onSelect(selected === m.id ? null : m.id)}>
                    <span className="name">{called(m.id)}</span>
                    {selected && <span className="rate">{a ? `${Math.round(a.rate * 100)}%` : ''}</span>}
                  </button>
                </th>
              )
            })}
            <th scope="col" className="result"><span className="sr">Result</span></th>
          </tr>
        </thead>
        <tbody>
          {shown.map((v) => {
            const isOpen = open === v.id
            return (
              <Fragment key={v.id}>
                <tr id={v.id} className={isOpen ? 'open' : undefined}>
                  <th scope="row" className="what">
                    <button aria-expanded={isOpen} onClick={() => onOpen(isOpen ? null : v.id)}>
                      <span className="title">{v.title}</span>
                      <span className="date">{formatDate(v.date)}</span>
                    </button>
                  </th>
                  {members.map((m) => {
                    const p = v.votes[m.id]
                    const temp = standIn(v, m.id)
                    const kind = p === 'yes' || p === 'no' || p === 'abstain' ? p : 'absent'
                    const faded = selected && kind !== 'absent' && p !== v.votes[selected]
                    return (
                      <td key={m.id} className={faded ? 'cell faded' : 'cell'} title={temp ? `Seat held that day by ${temp.name}${temp.as}, who voted ${temp.vote}` : `${called(m.id)}: ${describe(p)}`}>
                        {temp ? <i className="temp" aria-hidden="true">T</i> : p === 'recused' ? <i className="temp out" aria-hidden="true">R</i> : <i className={`mark ${kind}`} aria-hidden="true" />}<span className="sr">{temp ? `Seat held by ${temp.name}, who voted ${temp.vote}` : describe(p)}</span>
                      </td>
                    )
                  })}
                  <td className="result">{result(v)}</td>
                </tr>
                {isOpen && (
                  <tr className="detail">
                    <td colSpan={members.length + 2}>
                      <div className="vote">
                        <p>{v.description}</p>
                        <p>{v.outcome}{v.note && ` ${v.note}`}</p>
                        {v.conflict && <p>{v.conflict}</p>}
                        {!v.official && <p>These votes come from news coverage. The city has not posted its minutes yet.</p>}
                        <SixLine vote={v} members={members} />
                        <Reasons vote={v} members={members} />
                        <Sources items={v.sources} />
                        <p><Link href={`/decisions/${v.id}`}>Open this decision’s own page</Link></p>
                        <CopyLink path={`/decisions/${v.id}`} label="Copy a link to this vote" />
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            )
          })}
        </tbody>
      </table>
      {more}
    </section>
  )
}
