import { Badge } from './Badge'
import { NextSource, nextText } from './Next'
import { bodyOf, formatDate, kindOf, membersOf, neither, seatVote, shortOf, stageOf, tells, type Vote } from '../lib/council'

/** Every decision gets a scoreboard: the count, the result, what it did, what it didn't, and what came next. */
export function Scoreboard({ vote }: { vote: Vote }) {
  const didNotVote = membersOf(vote.city).filter((m) => { const p = seatVote(vote, m.id); return kindOf(p) === 'absent' && p !== 'recused' && p !== 'before' && p !== 'unrecorded' && p !== 'no tie' }).length
  const blank = membersOf(vote.city).filter((m) => seatVote(vote, m.id) === 'unrecorded').length
  const others: [string, number][] = [['Abstained', vote.tally.abstain], ['Recused', neither(vote).recused], ['Did not vote', didNotVote], ['Not recorded', blank]]
  return (
    <div className="board">
      <div className="board-lights">
        <p className="board-head">{vote.city} {bodyOf(vote.city)} <span>{formatDate(vote.date)}</span></p>
        <dl>
          <div><dt>Yes</dt><dd>{vote.tally.yes}</dd></div>
          <div><dt>No</dt><dd>{vote.tally.no}</dd></div>
        </dl>
        {others.filter(([, n]) => n > 0).map(([l, n]) => <p key={l} className="board-other">{l}: {n}</p>)}
        <p className="board-result">{vote.passed ? (stageOf(vote) ? `Passed ${stageOf(vote)} vote` : 'Passed') : 'Failed'}</p>
        {shortOf(vote) && <p className="board-other">{shortOf(vote)}</p>}
      </div>
      <div className="board-notes">
        {tells(vote) && <><h2>What it did</h2><p>{vote.outcome}</p></>}
        {vote.didNot && <><h2>What it did not do</h2><p>{vote.didNot}</p></>}
        <h2>What happened next</h2><p>{nextText(vote) ?? 'Not known yet. This site has no source for what came after this vote. That does not mean nothing happened.'}</p>
        <NextSource vote={vote} />
        <p className="board-foot"><Badge vote={vote} /></p>
      </div>
    </div>
  )
}
