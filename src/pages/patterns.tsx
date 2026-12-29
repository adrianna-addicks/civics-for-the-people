import Link from 'next/link'
import { CityName } from '../components/CityName'
import { CopyLink } from '../components/CopyLink'
import { Layout } from '../components/Layout'
import { PairCard } from '../components/PairCard'
import { Pattern } from '../components/Pattern'
import { Sources } from '../components/Sources'
import { CITIES, cityClass, data, formatDate, result, type Vote } from '../lib/council'
import { ACROSS, AFTER, AGENDA, KIND, PAIRS, type Kind } from '../lib/links-between'

const find = (id: string) => data.votes.find((v) => v.id === id) as Vote
const KINDS = Object.keys(KIND) as Kind[]

const DOORS = [
  { id: 'pattern', name: 'Who agrees, who doesn’t', says: 'The closest and furthest apart' },
  { id: 'pairs', name: 'Do these votes go together?', says: 'Which ones back each other up, and which clash' },
  { id: 'after', name: 'What the city did next', says: 'After the vote was over' },
  { id: 'agenda', name: 'Can they go around the mayor?', says: 'How an item gets to a vote' },
  { id: 'across', name: 'San Antonio next to Austin', says: 'Same question, two councils' },
]

export default function Patterns() {
  return (
    <Layout title="How one vote leads to another" path="/patterns" image="/share-patterns.png" description="Which council decisions in San Antonio, Austin, Houston, Dallas, Fort Worth, El Paso, McAllen, Brownsville, Midland and Odessa back each other up, clash, or were chosen over something else, and what each city did after the vote." doors={DOORS} lead="Some decisions back each other up. Some clash. See how they connect and what the city did next.">
      <div className="band">
        <h1><span className="slab">How one vote leads to another</span></h1>
        <p className="intro">Some decisions back each other up. Some clash. See how they connect, what the city did next, and how San Antonio and Austin compare.</p>
      </div>

      <section aria-labelledby="pattern">
        <h2 id="pattern">Who agrees, who doesn’t</h2>
        <p className="lede">Most council votes are unanimous, so those are left out. These counts come only from votes where at least one member disagreed.</p>
        <div className="two">{CITIES.map((c) => <Pattern key={c} city={c} />)}</div>
        <p><Link href="/together">Compare any two members</Link></p>
      </section>

      <section aria-labelledby="pairs">
        <h2 id="pairs">Do these votes go together?</h2>
        <p className="lede">Each box compares two votes by the same council on the same subject. The label in the middle tells you how they fit:</p>
        <dl className="kinds">{KINDS.map((k) => <div key={k}><dt className={`verb ${k}`}>{KIND[k].label}</dt><dd><strong>{KIND[k].means}</strong> {KIND[k].example}</dd></div>)}</dl>
        {CITIES.map((c) => (
          <div key={c} className={`topic by-city ${cityClass(c)}`}>
            <h3>{c}</h3>
            <ul className="pairs">{KINDS.flatMap((k) => PAIRS.filter((p) => p.city === c && p.kind === k)).map((p) => <PairCard key={p.a + p.b} pair={p} />)}</ul>
            {!PAIRS.some((p) => p.city === c && p.kind === 'contradicts') && <p className="note">No clashes found among the {c} votes on this site so far.</p>}
          </div>
        ))}
        <p className="note">The labels are this site’s reading, not the city’s. They compare what decisions do, not why anyone voted. If one looks wrong, <Link href="/report">report it</Link>.</p>
      </section>

      <section aria-labelledby="after">
        <h2 id="after">What the city did next</h2>
        <p className="lede">A vote is a decision, not a result. Checked {formatDate(data.asOf)}.</p>
        {CITIES.filter((c) => AFTER.some((a) => a.city === c)).map((c) => (
          <div key={c} className={`topic by-city ${cityClass(c)}`}>
            <h3>{c}</h3>
            <ul className="after">
              {AFTER.filter((a) => a.city === c).map((a) => (
                <li key={a.vote}>
                  <p className="status-tag">{a.status}</p>
                  <div><h4><Link href={`/decisions/${a.vote}`}>{find(a.vote).title}</Link></h4><p>{a.text}</p><Sources items={a.sources} /></div>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="note">Houston, Dallas, Fort Worth, El Paso, McAllen, Brownsville, Midland and Odessa follow-ups have not been checked yet. “Not on file” means nothing was found yet. It does not mean the city did nothing.</p>
      </section>

      <section aria-labelledby="agenda">
        <h2 id="agenda">Can they go around the mayor?</h2>
        <p className="lede">Yes, in San Antonio, Austin, Houston, Dallas, Fort Worth, El Paso and Brownsville. McAllen’s charter does not say. Midland’s and Odessa’s rules have not been checked yet. If the mayor has not put something on the agenda, council members have a way to do it themselves.</p>
        <div className="two">
          {AGENDA.map((a) => (
            <div key={a.city} className="panel agenda">
              <h3><CityName city={a.city} /></h3>
              <p className="verdict">{a.who}</p>
              <p>{a.text}</p>
              <p><strong>{a.count}</strong></p>
              {a.votes.length > 0 && <><p>Votes on this site that started this way:</p><ul className="plain">{a.votes.map((id) => <li key={id}><Link href={`/decisions/${id}`}>{find(id).title}</Link>, {result(find(id)).toLowerCase()}</li>)}</ul></>}
              <Sources items={a.sources} />
            </div>
          ))}
        </div>
        <p className="note">The counts show how often San Antonio members used the memo, not why. Without an Austin count, this cannot say which council does it more.</p>
      </section>

      <section aria-labelledby="across" className="band across">
        <h2 id="across">San Antonio next to Austin</h2>
        <ul>
          {ACROSS.map((x) => (
            <li key={x.subject} className="panel">
              <h3>{x.subject}</h3>
              <p className="verdict">{x.same === null ? 'Not a clean match' : x.same ? 'Same answer' : 'Opposite answers'}</p>
              <div className="two">
                {([['San Antonio', x.sa], ['Austin', x.au]] as const).map(([c, side]) => (
                  <div key={c}><h4><CityName city={c} /></h4><p>{side.text}</p>{side.vote && <p className="date"><Link href={`/decisions/${side.vote}`}>{find(side.vote).title}</Link>. {result(find(side.vote))}.</p>}{side.record && <Sources items={[side.record]} />}</div>
                ))}
              </div>
              <p className="note">{x.note}</p>
            </li>
          ))}
        </ul>
      </section>
      <CopyLink path="/patterns" label="Copy a link to this page" />
    </Layout>
  )
}
