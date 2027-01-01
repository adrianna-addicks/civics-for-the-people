import type { BoardVote } from '../lib/colleges'
import { formatDate } from '../lib/council'
import { Sources } from './Sources'

const n = (x: number) => x.toLocaleString('en-US')
function Count({ yes, no, abstain = 0, note }: { yes: number; no: number; abstain?: number; note?: string }) {
  const kinds = [...Array(yes).fill('yes'), ...Array(no).fill('no'), ...Array(abstain).fill('abstain')]
  return <><span className="seat-row" aria-hidden="true">{kinds.map((k, i) => <i key={i} className={k} />)}</span><p className="said"><b>{yes} yes, {no} no{abstain > 0 && `, ${abstain} abstained`}</b>{note && <small>{note}</small>}</p></>
}
/** One vote by a college or university board, with what happened and where it’s written down. */
export function VoteCard({ v }: { v: BoardVote }) {
  const p = v.public, pct = p ? (p.yes / (p.yes + p.no)) * 100 : 0, [big, small] = v.uncounted ?? ['Everyone there voted yes.', 'The minutes don’t give a count.']
  return (
    <li className="asked">
      <h3>{v.title}</h3>
      <p className="when-on">{v.when ?? formatDate(v.on)}</p>
      <p>{v.about}</p>
      <div className={p || v.rounds ? 'ask-sides' : ''}>
        {v.rounds ? v.rounds.map((x) => <div key={x.name}><p className="who-said">{x.name}</p><Count {...x} /></div>)
          : <div><p className="who-said">The board voted</p>{v.yes !== undefined ? <Count yes={v.yes} no={v.no ?? 0} abstain={v.abstain} note={v.note} /> : <p className="all-yes">{big}<small>{small}</small></p>}</div>}
        {p && <div><p className="who-said">{p.who ?? 'Then people voted'}</p><span className="vote-bar" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span><p className="said"><b>{Math.round(pct)}% yes</b><small>{n(p.yes)} yes, {n(p.no)} no. {formatDate(p.on)}</small></p></div>}
      </div>
      <Sources items={v.sources} />
    </li>
  )
}
