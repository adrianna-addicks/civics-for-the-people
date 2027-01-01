import Link from 'next/link'
import { CityName } from '../components/CityName'
import { CopyLink } from '../components/CopyLink'
import { Layout } from '../components/Layout'
import { PairCard } from '../components/PairCard'
import { Pattern } from '../components/Pattern'
import { Sources } from '../components/Sources'
import { byCity, followCount, CITIES, cityClass, data, formatDate, result, type Vote } from '../lib/council'
import { usePlace } from '../lib/place'
import { ACROSS, AGENDA, followed, type After, KIND, PAIRS, type Kind } from '../lib/links-between'

const find = (id: string) => data.votes.find((v) => v.id === id) as Vote
const KINDS = Object.keys(KIND) as Kind[]

/** Votes with the same follow-up are shown once. */
const together = (list: After[]) => { const out: (After & { votes: string[] })[] = []; for (const a of list) { const same = out.find((x) => x.text === a.text); if (same) same.votes.push(a.vote); else out.push({ ...a, votes: [a.vote] }) } return out }

const DOORS = [
  { id: 'pattern', name: 'Members who vote alike', says: 'Most often and least often, by city' },
  { id: 'pairs', name: 'Related votes by city', says: 'Two votes on the same subject' },
  { id: 'after', name: 'After the vote', says: 'What has been done so far' },
  { id: 'agenda', name: 'How items get on the agenda', says: 'When the mayor has not added them' },
  { id: 'across', name: 'San Antonio and Austin compared', says: 'Same question, two councils' },
]

export default function Patterns() {
  const { city: home } = usePlace(), cities = home ? [home, ...CITIES.filter((c) => c !== home)] : CITIES
  return (
    <Layout title="Related votes" path="/patterns" image="/share-patterns.png" description="Which council decisions in San Antonio, Austin, Houston, Dallas, Fort Worth, El Paso, Corpus Christi, Laredo, McAllen, Brownsville, Midland, Odessa and Lubbock relate to each other, and what each city did after the vote." doors={DOORS} lead="Votes by the same council on the same subject, and what happened after.">
      <div className="band">
        <h1><span className="slab">Related votes</span></h1>
        <p className="intro">Votes by the same council on the same subject, what happened after each one, and how San Antonio and Austin compare.</p>
      </div>

      <section aria-labelledby="pattern">
        <h2 id="pattern">Members who vote alike</h2>
        <p className="lede">This is a count of who said yes, who said no and who sat it out. If nobody said no, it’s not here.</p>
        <div className="two">{cities.map((c) => <Pattern key={c} city={c} />)}</div>
        <p><Link href="/together">Compare any two members</Link></p>
      </section>

      <section aria-labelledby="pairs">
        <h2 id="pairs">Related votes by city</h2>
        <p className="lede">Each box compares two votes by the same council on the same subject. The label in the middle tells you how they fit:</p>
        <dl className="kinds">{KINDS.map((k) => <div key={k}><dt className={`verb ${k}`}>{KIND[k].label}</dt><dd><strong>{KIND[k].means}</strong> {KIND[k].example}</dd></div>)}</dl>
        {cities.map((c) => (
          <div key={c} className={`topic by-city ${cityClass(c)}`}>
            <h3>{c}</h3>
            <ul className="pairs">{KINDS.flatMap((k) => PAIRS.filter((p) => p.city === c && p.kind === k)).map((p) => <PairCard key={p.a + p.b} pair={p} />)}</ul>
            {!PAIRS.some((p) => p.city === c && p.kind === 'contradicts') && <p className="note">No conflicts found among the {c} votes on this site so far.</p>}
          </div>
        ))}
        <p className="note">The labels are this site’s reading, not the city’s. They compare what decisions do, not why anyone voted. If one looks wrong, <Link href="/report">report it</Link>.</p>
      </section>

      <section aria-labelledby="after">
        <h2 id="after">After the vote</h2>
        <p className="lede">A vote is a decision. It does not mean the work is done. Checked {formatDate(data.asOf)}.</p>
        {cities.filter((c) => followed(c).length).map((c) => (
          <div key={c} className={`topic by-city ${cityClass(c)}`}>
            <h3>{c}</h3>
            <p>A follow-up was found for {followCount(byCity(c)).found} of the {followCount(byCity(c)).passed} votes on this site that passed.</p>
            <ul className="after">
              {together(followed(c)).map((a) => (
                <li key={a.vote}>
                  <p className="status-tag">{a.status}</p>
                  <div>{a.votes.map((id) => <h4 key={id}><Link href={`/decisions/${id}`}>{find(id).title}</Link></h4>)}<p>{a.text}</p><Sources items={a.sources} /></div>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="note">This lists only the bigger follow-ups. Smaller ones, and votes settled by a later council vote, are on their own pages. Where nothing is on file, it does not mean the city did nothing. <Link href="/method#followups">How follow-ups were found</Link></p>
      </section>

      <section aria-labelledby="agenda">
        <h2 id="agenda">How items get on the agenda without the mayor</h2>
        <p className="lede">Council members can add items themselves in San Antonio, Austin, Houston, Dallas, Fort Worth, El Paso, Laredo and Brownsville. In Corpus Christi, items often come from three members at once. McAllen’s charter does not say. Midland’s, Odessa’s and Lubbock’s rules have not been checked yet.</p>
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
        <h2 id="across">San Antonio and Austin compared</h2>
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
