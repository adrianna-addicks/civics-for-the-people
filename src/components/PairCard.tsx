import Link from 'next/link'
import { data, formatDate, headline, result, type Vote } from '../lib/council'
import { KIND, type Pair } from '../lib/links-between'

const find = (id: string) => data.votes.find((v) => v.id === id) as Vote
const Side = ({ id, other, level }: { id: string | null; other?: string; level: 'h3' | 'h4' }) => {
  const H = level
  if (!id) return <div className="half"><H>{other}</H><p className="date">Not a separate vote on file</p></div>
  const v = find(id)
  return <div className="half"><H><Link href={`/decisions/${id}`}>{v.title}</Link></H><p className="date">{formatDate(v.date)}. {result(v)}.</p></div>
}

/** Two decisions and how the second bears on the first. */
export function PairCard({ pair, level = 'h4' }: { pair: Pair; level?: 'h3' | 'h4' }) {
  return (
    <li className={`pair ${pair.kind}`}>
      <Side id={pair.a} level={level} />
      <p className="verb"><span className="sr">Relationship: </span>{KIND[pair.kind].label}</p>
      <Side id={pair.b} other={pair.other} level={level} />
      <p className="why">{pair.why}</p>
    </li>
  )
}
