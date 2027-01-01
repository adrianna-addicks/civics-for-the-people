import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ByPrecinct } from '../components/ByPrecinct'
import { CityTop } from '../components/CityTop'
import { DecisionRow } from '../components/DecisionRow'
import { Layout } from '../components/Layout'
import { Sources } from '../components/Sources'
import { ALL_ASKS, asksOf, councilTally, councilVote, ELECTIONS, electionsOf, keptOf, passed, questionsOf, share, type Ask, type Question } from '../lib/ballot'
import { CITIES, cityClass, formatDate, slug, type City } from '../lib/council'
import { usePlace } from '../lib/place'
import { setAddress, stat, useAddress } from '../lib/stats'

const n = (x: number) => x.toLocaleString('en-US')
const many = (x: number, one: string, more = `${one}s`) => `${x} ${x === 1 ? one : more}`

/** One box for each person on council: filled for yes, empty for no. */
function Seats({ q }: { q: Question }) {
  const t = councilTally(q)
  if (!t) return <p className="all-yes">Everyone there voted yes.<small>The minutes don’t give a count.</small></p>
  const row = [...Array(t.yes).fill('yes'), ...Array(t.no).fill('no'), ...Array(t.abstain).fill('abstain')]
  return <><span className="seat-row" aria-hidden="true">{row.map((k, i) => <i key={i} className={k} />)}</span><p className="said"><b>{t.yes} yes, {t.no} no</b>{t.abstain > 0 && <small>{t.abstain} abstained</small>}</p></>
}

function Voters({ ask, solo }: { ask: Ask; solo: boolean }) {
  const won = passed(ask), pct = share(ask)
  return (
    <li>
      {!solo && <h4>{ask.name}</h4>}
      <span className="vote-bar" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>
      <div className="outcome"><p className="said"><b>{Math.round(pct)}% yes</b><small>{n(ask.yes)} yes, {n(ask.no)} no</small></p>
        <p className={`came ${won ? 'xc-passed' : 'xc-failed'}`}>{won ? 'Passed' : 'Turned down'}</p></div>
    </li>
  )
}

function Card({ q, wide, onMap }: { q: Question; wide: boolean; onMap: () => void }) {
  const v = councilVote(q), e = ELECTIONS[q.election], solo = q.asks.length === 1
  const letters = q.asks.length > 2 ? `Propositions ${q.asks[0].letter} to ${q.asks[q.asks.length - 1].letter}` : solo ? `Proposition ${q.asks[0].letter}` : `Propositions ${q.asks.map((a) => a.letter).join(' and ')}`
  return (
    <li className={`asked${wide ? ' wide' : ''}${q.asks.length > 2 ? ' many' : ''}`} id={`${slug(q.city)}-${q.id}`}>
      <h3>{q.title}</h3>
      <p className="when-on">{letters}, {formatDate(e.on)}</p>
      <p>{q.about}</p>
      <div className="ask-sides">
        <div><p className="who-said">Council voted {q.did}</p><Seats q={q} /></div>
        <div><p className="who-said">Then people voted</p><ul className="voters">{q.asks.map((a) => <Voters key={a.letter} ask={a} solo={solo} />)}</ul></div>
      </div>
      {q.petition && <p className="by-petition">{(councilTally(q)?.yes ?? 1) > 0 ? 'Residents got this on the ballot with a petition, so council’s yes doesn’t mean it was for the idea.' : 'Residents had asked for it with a petition. After council said no, it went to voters.'}</p>}
      {q.note && <p>{q.note}</p>}
      <p className="more-links">{v ? <Link href={`/decisions/${v.id}`}>See how each member voted</Link> : <a href={q.minutes!.url} target="_blank" rel="noreferrer">{q.minutes!.label}</a>}<button type="button" className="text" onClick={onMap}>See it by precinct</button></p>
    </li>
  )
}

const FIRST = 4
/** Council's vote next to the public vote on the same question, one city at a time. */
export default function Ballot() {
  const { city: own, setCity } = usePlace(), city = own ?? 'San Antonio'
  useAddress((h) => { const c = CITIES.find((x) => slug(x) === h); if (c) setCity(c) })
  const choose = (c: City, up?: boolean) => { setCity(c); setAddress(slug(c)); if (up) window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const [all, setAll] = useState(false), [split, setSplit] = useState<string | null>(null)
  useEffect(() => { setAll(false); setSplit(null) }, [city])
  const openMap = (key: string) => { setSplit(key); document.getElementById('precincts')?.scrollIntoView({ behavior: 'smooth' }) }
  const qs = questionsOf(city), shown = all || qs.length <= FIRST + 1 ? qs : qs.slice(0, FIRST), narrow = shown.filter((q) => q.asks.length === 1), odd = narrow.length % 2 ? narrow[narrow.length - 1] : null, asks = asksOf(city), won = asks.filter(passed).length, days = electionsOf(city), kept = keptOf(city), turnout = stat('turnout')!
  return (
    <Layout title="Council said, voters said" path="/ballot" className="xc elections ballot" description={`${ALL_ASKS} city questions that went to voters in Texas since 2024. See how council voted on each one, and how the public voted.`}>
      <CityTop city={city} title="Council said, voters said" onPick={(c) => choose(c)}>
        {asks.length > 0
          ? <p className="xc-about"><b>{many(asks.length, `${city} question`)} went to voters. {won === asks.length ? (won === 1 ? 'It passed.' : won === 2 ? 'Both passed.' : 'All of them passed.') : won === 0 ? (asks.length === 1 ? 'It was turned down.' : 'All of them were turned down.') : `Voters passed ${won} and turned down ${asks.length - won}.`}</b> See how council voted on {asks.length === 1 ? 'it' : 'each one'}, and how the public voted.</p>
          : <p className="xc-about"><b>We haven’t found a {city} city question on the ballot since 2024.</b> If you know of one, <Link href="/report">tell us</Link>.</p>}
        {asks.length > 0 && <p className="small">Council’s vote was usually about letting people decide. That isn’t always the same as being for the idea.</p>}
        <ul className="key-row" aria-label="What the boxes mean"><li><i className="yes" /> Yes</li><li><i className="no" /> No</li><li><i className="abstain" /> Abstained</li></ul>
      </CityTop>

      {qs.length > 0 && <section aria-labelledby="asked">
        <h2 id="asked">What went to voters in {city}</h2>
        <ul className={`asked-list ${cityClass(city)}`}>{shown.map((q) => <Card key={q.id} q={q} wide={q.asks.length > 1 || q === odd} onMap={() => openMap(`${q.id}:${q.asks[0].letter}`)} />)}</ul>
        {shown.length < qs.length && <button type="button" className="show-rest" onClick={() => setAll(true)}>Show the other {qs.length - shown.length} {city} questions</button>}
      </section>}

      <ByPrecinct city={city} picked={split} onPick={setSplit} />

      {kept.length > 0 && <section aria-labelledby="kept">
        <h2 id="kept">What council didn’t send to voters</h2>
        <p className="xc-about">Someone on council wanted these to go to voters, and council decided not to.</p>
        <ul className="entries">{kept.map((v) => <DecisionRow key={v.id} vote={v} level="h3" />)}</ul>
      </section>}

      {days.length > 0 && <section aria-labelledby="how-many">
        <h2 id="how-many">How many people voted</h2>
        <ul className={`turned ${cityClass(city)}`}>
          {days.map((d) => { const pct = d.cast && d.registered ? (d.cast / d.registered) * 100 : null, first = qs.find((q) => q.election === d.id)!.asks[0]; return (
            <li key={d.id}><h3>{formatDate(d.on)}</h3>
              {pct !== null && <span className="vote-bar" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>}
              <p><b>{pct !== null ? `${pct.toFixed(1)}% of registered voters` : d.cast ? `${n(d.cast)} ballots` : `${n(first.yes + first.no)} votes`}</b> {pct !== null ? `${n(d.cast!)} of ${n(d.registered!)} people.` : d.cast ? 'We haven’t found how many people were registered.' : `counted on Proposition ${first.letter}. We haven’t found the turnout rate.`} {d.also}</p>
              <p className="small">{d.count}.</p>
            </li>) })}
        </ul>
        {turnout.cities[city].value !== null && !days.some((d) => d.registered && Math.abs((d.cast! / d.registered) * 100 - turnout.cities[city].value!) < 0.1) && <p className="note"><b>To compare, {turnout.cities[city].value}% of voters turned out for this one:</b> {turnout.cities[city].note} <Link href="/compare#turnout">See turnout in every city</Link></p>}
        <Sources items={days.flatMap((d) => d.sources)} />
      </section>}

      <section aria-labelledby="all-cities">
        <h2 id="all-cities">All {CITIES.length} cities</h2>
        <p className="xc-about">{ALL_ASKS} questions so far. This is a sample, not every question that was ever on a ballot. Pick a city to see its list.</p>
        <div className="scroll" tabIndex={0} role="region" aria-label="Questions that went to voters in every city"><table className="when">
          <thead><tr><th scope="col">City</th><th scope="col">Passed</th><th scope="col">Turned down</th></tr></thead>
          <tbody>{[...CITIES].sort().map((c) => { const a = asksOf(c), w = a.filter(passed).length; return (
            <tr key={c} className={`${cityClass(c)}${c === city ? ' picked' : ''}`}><th scope="row"><button type="button" aria-pressed={c === city} onClick={() => choose(c, true)}>{c}</button></th>{a.length ? <><td>{w}</td><td>{a.length - w}</td></> : <td colSpan={2}>None found</td>}</tr>) })}</tbody>
        </table></div>
        <p className="note">These counts can’t rank the cities. One city may put 15 small questions on a ballot and another may ask one big one. A bond split into four questions counts as four here.</p>
      </section>
    </Layout>
  )
}
