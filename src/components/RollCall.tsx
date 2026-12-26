import { Fragment, useState } from 'react'
import { agreement, formatDate, type Official, type Vote } from '../lib/council'
import { Sources } from './Sources'

interface Props {
  members: Official[]
  votes: Vote[]
  selected: string | null
  onSelect: (id: string | null) => void
}

export function RollCall({ members, votes, selected, onSelect }: Props) {
  const [open, setOpen] = useState<string | null>(null)
  const person = members.find((m) => m.id === selected)

  return (
    <section aria-labelledby="roll">
      <h2 id="roll">The roll call</h2>
      <p className="lede" aria-live="polite">
        {person
          ? <>Compared with {person.name}. The number under each name is how often they voted the same way. Faded votes differ from {person.id}’s. <button className="text" onClick={() => onSelect(null)}>Clear</button></>
          : 'Members who vote alike sit next to each other. Choose a name to compare everyone with that person. Choose a vote to read what it did.'}
      </p>
      <ul className="legend" aria-hidden="true">
        <li><i className="mark yes" />Yes</li>
        <li><i className="mark no" />No</li>
        <li><i className="mark abstain" />Abstained</li>
        <li><i className="mark absent" />Did not vote</li>
      </ul>

      <table className="roll">
        <thead>
          <tr>
            <th scope="col" className="what"><span className="sr">Vote</span></th>
            {members.map((m) => {
              const a = selected && selected !== m.id ? agreement(selected, m.id, votes) : null
              return (
                <th key={m.id} scope="col" className="who">
                  <button aria-pressed={selected === m.id} onClick={() => onSelect(selected === m.id ? null : m.id)}>
                    <span className="name">{m.id}</span>
                    {selected && <span className="rate">{a ? `${Math.round(a.rate * 100)}%` : ''}</span>}
                  </button>
                </th>
              )
            })}
            <th scope="col" className="result"><span className="sr">Result</span></th>
          </tr>
        </thead>
        <tbody>
          {votes.map((v) => {
            const isOpen = open === v.id
            return (
              <Fragment key={v.id}>
                <tr className={isOpen ? 'open' : undefined}>
                  <th scope="row" className="what">
                    <button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : v.id)}>
                      <span className="title">{v.title}</span>
                      <span className="date">{formatDate(v.date)}</span>
                    </button>
                  </th>
                  {members.map((m) => {
                    const p = v.votes[m.id]
                    const kind = p === 'yes' || p === 'no' || p === 'abstain' ? p : 'absent'
                    const faded = selected && kind !== 'absent' && p !== v.votes[selected]
                    return (
                      <td key={m.id} className={faded ? 'cell faded' : 'cell'} title={`${m.id}: ${p}`}>
                        <i className={`mark ${kind}`} aria-hidden="true" /><span className="sr">{p}</span>
                      </td>
                    )
                  })}
                  <td className="result">{v.passed ? 'Passed' : 'Failed'} {v.tally.yes}–{v.tally.no}</td>
                </tr>
                {isOpen && (
                  <tr className="detail">
                    <td colSpan={members.length + 2}>
                      <div>
                        <p>{v.description}</p>
                        <p>{v.outcome}{v.note && ` ${v.note}`}</p>
                        {!v.official && <p>These votes come from news coverage. The city has not posted its minutes yet.</p>}
                        <Sources items={v.sources} />
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}
