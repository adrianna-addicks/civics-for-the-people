import { Badge } from './Badge'
import { formatDate, type Vote } from '../lib/council'

/** Every decision gets a receipt: the count, the result, what it did, what it didn't, and what came next. */
export function Receipt({ vote }: { vote: Vote }) {
  const didNotVote = 11 - vote.tally.yes - vote.tally.no - vote.tally.abstain
  const lines: [string, number][] = [['Yes', vote.tally.yes], ['No', vote.tally.no], ['Abstained', vote.tally.abstain], ['Did not vote', didNotVote]]
  return (
    <div className="receipt">
      <p className="r-head">{vote.city} City Council</p>
      <p className="r-date">{formatDate(vote.date)}</p>
      <dl className="r-lines">{lines.filter(([l, n]) => n > 0 || l === 'Yes' || l === 'No').map(([l, n]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}</dl>
      <p className="r-total"><span>{vote.passed ? 'Passed' : 'Failed'}</span> <span>{vote.tally.yes}{'\u2060\u2013\u2060'}{vote.tally.no}</span></p>
      <h2>What it did</h2><p>{vote.outcome}</p>
      {vote.didNot && <><h2>What it did not do</h2><p>{vote.didNot}</p></>}
      <h2>What came next</h2><p>{vote.next ?? 'Not tracked yet. This page does not know whether the decision has been carried out.'}</p>
      <p className="r-foot"><Badge vote={vote} /></p>
    </div>
  )
}
