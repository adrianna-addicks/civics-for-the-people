import Link from 'next/link'
import { data, formatDate, result, type Vote } from '../lib/council'
import { CityName } from './CityName'
import { KIND, type Pair } from '../lib/links-between'

/** One side of the pair in plain words, with the official title and result under it. */
function Half({ id, says, level: H }: { id: string | null; says: string; level: 'h3' | 'h4' }) {
  const v = id ? (data.votes.find((x) => x.id === id) as Vote) : null
  return (
    <div className="half">
      <H>{v ? <Link href={`/decisions/${v.id}`}>{says}</Link> : says}</H>
      <p className="date">{v ? <>{v.title}. {formatDate(v.date)}. {result(v)}.</> : 'Not a separate vote on file.'}</p>
    </div>
  )
}

/** Two votes and how one bears on the other. Reads across like a sentence. */
export function PairCard({ pair, level = 'h4' }: { pair: Pair; level?: 'h3' | 'h4' }) {
  return (
    <li className={`pair ${pair.kind}`}>
      <p className="pair-city"><CityName city={pair.city} /></p>
      <Half id={pair.a} says={pair.says[0]} level={level} />
      <p className="verb">{KIND[pair.kind].label}</p>
      <Half id={pair.b} says={pair.says[1]} level={level} />
      <p className="why">{pair.why}</p>
    </li>
  )
}
