import { called, formatDate, seatVote, type Step, type Vote } from '../lib/council'
import { Said } from './Said'
import { Sources } from './Sources'

export function ArenaStory({ steps, votes }: { steps: Step[]; votes: Vote[] }) {
  return (
    <section aria-labelledby="arena">
      <h2 id="arena">The Spurs arena, vote by vote</h2>
      <p className="lede">How a $1.3 billion arena moved through City Hall, who voted for each step, and what they said at the time.</p>
      <ol className="story">
        {steps.map((s) => {
          const vote = votes.find((v) => v.id === s.voteId)
          const side = (p: string) => vote ? Object.keys(vote.votes).filter((id) => seatVote(vote, id) === p) : []
          return (
            <li key={s.title}>
              {s.date && <p className="date">{formatDate(s.date)}</p>}
              <h3>{s.title}</h3>
              {s.money && <p className="money">{s.money}</p>}
              <p>{s.text}</p>
              {vote && (
                <>
                  <dl className="sides">
                    {(['yes', 'no', 'abstain'] as const).filter((p) => side(p).length).map((p) => (
                      <div key={p}><dt><i className={`mark ${p}`} aria-hidden="true" />{p === 'yes' ? 'Yes' : p === 'no' ? 'No' : 'Abstained'} {vote.tally[p]}</dt><dd>{side(p).map((id) => (vote.temporary?.holds === id ? `${vote.temporary.name} (temporary)` : called(id))).join(', ')}</dd></div>
                    ))}
                  </dl>
                  {vote.note && <p className="aside">{vote.note}</p>}
                  <details><summary>What they said</summary><Said vote={vote} /></details>
                </>
              )}
              <Sources items={[...(vote?.sources ?? []), ...s.sources]} />
            </li>
          )
        })}
      </ol>
    </section>
  )
}
