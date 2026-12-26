import Link from 'next/link'
import { CopyLink } from '../components/CopyLink'
import { Layout } from '../components/Layout'
import { PairCard } from '../components/PairCard'
import { Pattern } from '../components/Pattern'
import { Sources } from '../components/Sources'
import { CITIES, data, formatDate, result, type Vote } from '../lib/council'
import { ACROSS, AFTER, KIND, PAIRS, type Kind } from '../lib/links-between'

const find = (id: string) => data.votes.find((v) => v.id === id) as Vote
const KINDS = Object.keys(KIND) as Kind[]

export default function Patterns() {
  return (
    <Layout title="Do the votes add up?" path="/patterns" image="/share-patterns.png" description="Which San Antonio and Austin council decisions support, contradict or negate each other, and what each city did after the vote.">
      <div className="band">
        <h1><span className="slab">Do the votes add up?</span></h1>
        <p className="intro">A council makes one decision, then another. Sometimes the second backs up the first. Sometimes it works against it. Here is how that looks in San Antonio and Austin, and what each city did next.</p>
      </div>

      <section aria-labelledby="pattern">
        <h2 id="pattern">How each council votes</h2>
        <p className="lede">These are only votes that split the council. Most council votes are unanimous, so members agree more often than this shows.</p>
        <div className="two">{CITIES.map((c) => <Pattern key={c} city={c} />)}</div>
        <p><Link href="/votes">See it on the maps</Link></p>
      </section>

      <section aria-labelledby="pairs">
        <h2 id="pairs">Decision against decision</h2>
        <dl className="kinds">{KINDS.map((k) => <div key={k}><dt className={`verb ${k}`}>{KIND[k].label}</dt><dd>{KIND[k].means}</dd></div>)}</dl>
        {CITIES.map((c) => (
          <div key={c} className="topic">
            <h3>{c}</h3>
            <ul className="pairs">{KINDS.flatMap((k) => PAIRS.filter((p) => p.city === c && p.kind === k)).map((p) => <PairCard key={p.a + p.b} pair={p} />)}</ul>
          </div>
        ))}
        <p className="note">These labels compare what the decisions say and do. They are this site’s reading, not the city’s, and they say nothing about why anyone voted the way they did. If one looks wrong, <Link href="/method#corrections">report it</Link>.</p>
      </section>

      <section aria-labelledby="after">
        <h2 id="after">What the city did next</h2>
        <p className="lede">A vote is a decision, not a result. Checked {formatDate(data.asOf)}.</p>
        {CITIES.map((c) => (
          <div key={c} className="topic">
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
        <p className="note">“Not on file” means nothing was found yet. It does not mean the city did nothing.</p>
      </section>

      <section aria-labelledby="across" className="band across">
        <h2 id="across">San Antonio next to Austin</h2>
        <ul>
          {ACROSS.map((x) => (
            <li key={x.subject} className="panel">
              <h3>{x.subject}</h3>
              <p className="verdict">{x.same ? 'Same answer' : 'Opposite answers'}</p>
              <div className="two">
                {([['San Antonio', x.sa], ['Austin', x.au]] as const).map(([c, side]) => (
                  <div key={c}><h4>{c}</h4><p>{side.text}</p><p className="date"><Link href={`/decisions/${side.vote}`}>{find(side.vote).title}</Link>. {result(find(side.vote))}.</p></div>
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
