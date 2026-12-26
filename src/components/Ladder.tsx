import { MONEY, RUNGS } from '../lib/arena'

/** How far each amount has moved from idea to payment. */
export function Ladder({ detail = false }: { detail?: boolean }) {
  const rows = detail ? MONEY : MONEY.slice(0, 4)
  const step = (id: string) => RUNGS.findIndex((r) => r.id === id)
  return (
    <div className="ladder" role="table" aria-label="How far each part of the arena money has gone">
      <div className="rungs" role="row">
        <span role="columnheader">Amount</span>
        {RUNGS.map((r) => <span key={r.id} role="columnheader"><strong>{r.label}</strong><small>{r.means}</small></span>)}
      </div>
      {rows.map((m) => (
        <div key={m.what} className="rung-row" role="row">
          <div role="rowheader"><strong>{m.amount}</strong><span>{m.what}</span></div>
          {RUNGS.map((r, i) => {
            const state = i <= step(m.reached) ? 'done' : m.unknown.includes(r.id) ? 'unknown' : 'not'
            return <div key={r.id} role="cell" className={`cell-${state}`}><span className="small-label">{r.label}: </span>{state === 'done' ? 'Yes' : state === 'unknown' ? 'Not on file' : 'Not yet'}</div>
          })}
          {detail && <p className="rung-note" role="cell">{m.note} {m.sources.map((x, i) => <span key={x.url}>{i > 0 && ', '}<a href={x.url} target="_blank" rel="noreferrer">{x.label}</a></span>)}</p>}
        </div>
      ))}
    </div>
  )
}
