import Link from 'next/link'
import { CopyLink } from '../components/CopyLink'
import { Layout } from '../components/Layout'
import { Ladder } from '../components/Ladder'
import { Sources } from '../components/Sources'
import { CHANGES, HOMEWORK, LIBRARY, OPEN, PROMISES, REGISTER, STAGES, TERM, VERIFIED } from '../lib/arena'
import { formatDate } from '../lib/council'

const SHARES = [['City', 489, 'up to $489 million'], ['County', 311, 'up to $311 million'], ['Spurs', 500, 'at least $500 million']] as const
const ORDER = { before: 'Before the 2025 vote', after: 'After the 2025 vote', missing: 'Not found' }

export default function Arena() {
  return (
    <Layout title="The Spurs arena case file" path="/arena" image="/share-arena.png" description="A $1.3 billion arena at Hemisfair: what has been proposed, approved, signed and paid, with every source.">
      <div className="certificate">
        <p className="crumb"><span>Case file</span> <span>Checked {formatDate(VERIFIED)}</span></p>
        <h1>The Spurs arena</h1>
        <p className="intro">A $1.3 billion arena planned for Hemisfair. Council approved the outline in 2025. The contracts that would make it binding still need a vote.</p>
      </div>

      <section aria-labelledby="stage">
        <h2 id="stage">Where it stands</h2>
        <ol className="stages">{STAGES.map((x) => <li key={x.name} className={x.state === 'Done' ? 'done' : x.state === 'Under way' ? 'now' : undefined}><h3>{x.name}</h3><p className="ask">{x.ask}</p><p className="state">{x.state}</p><p>{x.text}</p></li>)}</ol>
      </section>

      <section aria-labelledby="who-pays">
        <h2 id="who-pays">Who would pay, under the outline</h2>
        <div className="shares" aria-hidden="true">{SHARES.map(([n, v]) => <span key={n} className={n} style={{ flexGrow: v }}>{n}</span>)}</div>
        <ul className="plain">{SHARES.map(([n, , t]) => <li key={n}><strong>{n}</strong>, {t}</li>)}</ul>
        <p className="note">Estimated cost: $1.3 billion. The Spurs would also cover any cost above these shares. None of this is binding yet.</p>
        <Sources items={[TERM]} />
      </section>

      <section aria-labelledby="money">
        <h2 id="money">How real is each dollar?</h2>
        <p className="lede">These amounts can’t be added together. Some are ceilings, some are paid by the team, and some would come from the same funds.</p>
        <Ladder detail />
      </section>

      <section aria-labelledby="register">
        <h2 id="register">Every decision on file</h2>
        <ol className="register">
          {REGISTER.map((r) => (
            <li key={r.date + r.what}>
              <p className="date">{formatDate(r.date)}</p>
              <div><h3>{r.voteId ? <Link href={`/decisions/${r.voteId}`}>{r.what}</Link> : r.what}</h3><p>{r.who}. <strong>{r.result}.</strong></p><Sources items={r.sources} /></div>
            </li>
          ))}
        </ol>
        <p className="note">Mayor Jones voted no on both May 2026 contracts. The full roll calls for the January and May votes have not been pulled from the minutes yet.</p>
      </section>

      <section aria-labelledby="homework">
        <h2 id="homework">Was the homework done first?</h2>
        <p className="lede">Each study, and whether it came before or after council approved the outline on August 21, 2025.</p>
        <ul className="cards">
          {HOMEWORK.map((h) => <li key={h.study} className={h.order}><p className="state">{ORDER[h.order]}</p><h3>{h.study}</h3><p className="date">{h.by}. {h.when}.</p><p>{h.text}</p><Sources items={h.sources} /></li>)}
        </ul>
      </section>

      <section aria-labelledby="promises">
        <h2 id="promises">Promises to check later</h2>
        <p className="lede">All of these are in the term sheet, so none is binding yet. They become checkable if they make it into the final contracts.</p>
        <table className="promises">
          <thead><tr><th scope="col">Promise</th><th scope="col">Who</th><th scope="col">How to tell</th><th scope="col">When</th><th scope="col">Status</th></tr></thead>
          <tbody>{PROMISES.map((p) => <tr key={p.promise}><th scope="row">{p.promise}</th><td data-label="Who">{p.who}</td><td data-label="How to tell">{p.measure}</td><td data-label="When">{p.due}</td><td data-label="Status">Proposed</td></tr>)}</tbody>
        </table>
        <Sources items={[TERM]} />
      </section>

      <section aria-labelledby="changes">
        <h2 id="changes">What has changed</h2>
        <ul className="changes">{CHANGES.map((c) => <li key={c.what}><h3>{c.what}</h3><p><span className="was">{c.was}</span> <span className="to">became</span> <strong>{c.now}</strong></p><p>{c.why}</p><Sources items={c.sources} /></li>)}</ul>
      </section>

      <section aria-labelledby="open">
        <h2 id="open">Still open</h2>
        <p className="lede">An open question is not proof that something went wrong.</p>
        <ul className="cards">{OPEN.map((o) => <li key={o.title}><p className="state">{o.kind}</p><h3>{o.title}</h3><p>{o.text}</p><Sources items={o.sources} /></li>)}</ul>
      </section>

      <section aria-labelledby="library">
        <h2 id="library">Read it yourself</h2>
        <ul className="plain library">{LIBRARY.map((l) => <li key={l.source.url}><a href={l.source.url} target="_blank" rel="noreferrer">{l.source.label}</a> <span>{l.kind}. {l.note}</span></li>)}</ul>
        <CopyLink path="/arena" label="Copy a link to this case file" />
      </section>
    </Layout>
  )
}
