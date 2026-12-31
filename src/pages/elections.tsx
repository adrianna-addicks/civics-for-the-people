import Link from 'next/link'
import { useEffect, useState } from 'react'
import { CityTop } from '../components/CityTop'
import { Layout } from '../components/Layout'
import { Sources } from '../components/Sources'
import { CITIES, cityClass, fullName, membersOf, seatLabel, slug, type City } from '../lib/council'
import { ALL_UP, canRun, isUp, LATER, laterSources, seatsUp, UP } from '../lib/elections'
import { usePlace } from '../lib/place'
import { setAddress, useAddress } from '../lib/stats'
import { TERMS } from '../lib/terms'

/** Who holds each seat that is on a 2027 ballot, and how they voted. It does not list who is running. */
export default function Elections() {
  const { city: own, setCity } = usePlace(), city = own ?? 'San Antonio', up = UP[city]
  const [today, setToday] = useState('')
  useEffect(() => { const d = new Date(); setToday(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`) }, [])
  useAddress((h) => { const c = CITIES.find((x) => slug(x) === h); if (c) setCity(c) })
  const choose = (c: City, up2?: boolean) => { setCity(c); setAddress(slug(c)); if (up2) window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const rest = up ? membersOf(city).filter((m) => !isUp(m)) : [], over = !!up && today > up.on.iso
  return (
    <Layout title="Who’s up for election" path="/elections" className="xc elections" description={`${ALL_UP} city council seats are on the ballot in 2027 in ${Object.keys(UP).length} Texas cities. See who holds each one, how they voted, and the dates to know.`}>
      <CityTop city={city} title={`${city} elections`} onPick={(c) => choose(c)}>
        {up ? <>
          <p className="xc-about">{over ? <><b>This election was on {up.on.day}.</b> The new council isn’t on this page yet.</> : <><b>{up.what} {up.seats === 1 ? 'is' : 'are'} on the ballot in 2027.</b> {up.also}</>}</p>
          {!over && <dl className="facts dates">
            <div className="day"><dt>Election day</dt><dd>{up.on.day}</dd></div>
            <div><dt>Last day to register to vote</dt><dd>{up.on.register}</dd></div>
            <div><dt>Early voting</dt><dd>{up.on.early}</dd></div>
            <div><dt>Mail ballot request has to arrive by</dt><dd>{up.on.mail}</dd></div>
          </dl>}
          {up.on.maybe && !over && <p className="small">The state says the November dates could change after the 2027 legislative session.</p>}
        </> : <p className="xc-about"><b>No regular {city} council election in 2027.</b> The next one is in {LATER[city]}. A seat that opens up early can mean a special election before then.</p>}
        <p className="more-links"><a href="https://www.votetexas.gov/" target="_blank" rel="noreferrer">Check your registration or where to vote at VoteTexas.gov</a> <Link href={`/ballot#${slug(city)}`}>See city questions that went to voters</Link></p>
      </CityTop>

      {up && <section aria-labelledby="seats">
        <h2 id="seats">Who has these seats now</h2>
        <p className="xc-about">Open anyone to see how they voted. This is who holds each seat today. It isn’t a list of who’s running.</p>
        <ul className={`up-list ${cityClass(city)}`}>{seatsUp(city).map((m) => { const r = canRun(m); return (
          <li key={m.id}>
            <Link href={`/members/${slug(m.id)}`}><b>{fullName(m)}</b><span className="seat">{m.seat === 'Mayor' ? 'Mayor' : seatLabel(m)}</span><span className="can">{r.says}</span><span className="go">How they voted</span></Link>
            {r.source && <a className="from" href={r.source.url} target="_blank" rel="noreferrer">{r.source.label}</a>}
          </li>) })}</ul>
        {rest.length > 0 && <p className="note"><b>Not up in 2027:</b> {rest.map((m, i) => <span key={m.id}>{i > 0 && ', '}<Link href={`/members/${slug(m.id)}`}>{fullName(m)}</Link> (term ends {TERMS[m.id].ends})</span>)}.</p>}
        <p className="note">Want to run? Candidates file with the city from {up.on.file}. Who’s filed and what it takes are on <a href={up.page.url} target="_blank" rel="noreferrer">the city’s site</a>.</p>
      </section>}

      <section aria-labelledby="all-cities">
        <h2 id="all-cities">All {CITIES.length} cities</h2>
        <p className="xc-about">{ALL_UP} seats are on the ballot in 2027. Pick a city to see who holds them.</p>
        <div className="scroll" tabIndex={0} role="region" aria-label="Next election in every city"><table className="when">
          <thead><tr><th scope="col">City</th><th scope="col">Next election</th><th scope="col">On the ballot</th></tr></thead>
          <tbody>{[...CITIES].sort((a, b) => (UP[a]?.on.iso ?? `20${LATER[a]!.slice(-2)}-12`).localeCompare(UP[b]?.on.iso ?? `20${LATER[b]!.slice(-2)}-12`) || a.localeCompare(b)).map((c) => (
            <tr key={c} className={`${cityClass(c)}${c === city ? ' picked' : ''}`}><th scope="row"><button type="button" aria-pressed={c === city} onClick={() => choose(c, true)}>{c}</button></th><td>{UP[c] ? UP[c]!.on.day.replace(/^\w+, /, '') : LATER[c]}</td><td>{UP[c] ? `${UP[c]!.seats} of ${membersOf(c).length} seats` : 'Not in 2027'}</td></tr>))}</tbody>
        </table></div>
        <p className="note">Some races go to a runoff a few weeks later. Dates can change, so check with the city before you count on one.</p>
        <Sources items={up ? [up.page, ...up.sources] : laterSources(city)} />
      </section>
    </Layout>
  )
}
