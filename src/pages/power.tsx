import Link from 'next/link'
import { useEffect, useState } from 'react'
import { CityName } from '../components/CityName'
import { Layout } from '../components/Layout'
import { Sources } from '../components/Sources'
import { CITIES, cityClass, slug, type City } from '../lib/council'
import { ATX2, ATX5, CHARTERS, CODE, DIFFER, DIFFER_SOURCES, erasOf, EVERYONE, SHELVED, STAFF } from '../lib/power'

export default function Power() {
  const [city, setCity] = useState<City>('San Antonio')
  useEffect(() => { const c = CITIES.find((x) => window.location.hash === `#history-${slug(x)}`); if (c) { setCity(c); document.getElementById('history')?.scrollIntoView() } }, [])
  return (
    <Layout title="Who runs the city?" path="/power" description="What the city charters of San Antonio and Austin say about who holds power, and how each council came to be.">
      <h1>Who runs the city?</h1>
      <p className="intro">Not the mayor alone. A charter is a city’s constitution, and both cities’ charters say the same thing: council decides, and a city manager it hires carries it out.</p>

      <section aria-labelledby="chain">
        <h2 id="chain">Who answers to whom</h2>
        <p className="lede">This is the same in San Antonio and Austin.</p>
        <ol className="chain">
          <li><h3>Voters</h3><p>Elect 10 council members, one per district, and a mayor citywide. Voters also have to approve any change to the charter. They can petition to pass or undo a city law, or to recall a member. A recall starts with signatures from 10% of the voters that member represents.</p></li>
          <li className="has-seats"><h3>Council</h3><p>Eleven people with one vote each. The mayor is one of them. Six votes pass most things. An emergency measure, which takes effect right away, needs eight.</p>
            <div className="seats11" role="img" aria-label="Eleven votes. One is the mayor’s.">{Array.from({ length: 11 }, (_, i) => <span key={i} className={i === 0 ? 'm' : undefined}>{i === 0 ? 'Mayor' : ''}</span>)}</div></li>
          <li><h3>City manager</h3><p>Hired by council, not elected. Runs the city day to day, writes the first draft of the budget, and hires and fires department heads.</p></li>
          <li><h3>City departments</h3><p>Police, streets, parks and the rest. They take orders from the city manager. Council members can’t give them any.</p></li>
        </ol>
      </section>

      <section aria-labelledby="mayor">
        <h2 id="mayor">What a mayor can and can’t do</h2>
        <div className="cans">
          <div><h3>Can</h3><ul><li>Run council meetings</li><li>Vote, once, like everyone else</li><li>Call a special meeting</li></ul></div>
          <div className="cant"><h3>Can’t</h3><ul><li>Veto what council passes</li><li>Pass anything without five more votes</li><li>Hire or fire department heads</li><li>Give orders to city staff</li></ul></div>
        </div>
        <p className="lede">Austin’s charter says outright that the mayor has no veto. San Antonio’s doesn’t give the mayor one. Austin’s also puts the mayor in charge of meetings. San Antonio’s mayor runs them too, but the charter’s section on the mayor doesn’t mention it. <Link href="/#mayors">See how often each mayor gets outvoted</Link>.</p>
        <Sources items={[CODE, STAFF, ATX2, ATX5, { label: 'Wikipedia, mayors of San Antonio', url: 'https://en.wikipedia.org/wiki/List_of_mayors_of_San_Antonio' }]} />
      </section>

      <section aria-labelledby="differ">
        <h2 id="differ">Where the two cities differ</h2>
        <table className="differ">
          <thead><tr><th scope="col">The question</th>{CITIES.map((c) => <th scope="col" key={c} className={cityClass(c)}><CityName city={c} /></th>)}</tr></thead>
          <tbody>{DIFFER.map(([q, sa, atx]) => <tr key={q}><th scope="row">{q}</th><td data-city="San Antonio">{sa}</td><td data-city="Austin">{atx}</td></tr>)}</tbody>
        </table>
        <Sources items={DIFFER_SOURCES} />
        <h3 className="path-title">Read the charters yourself</h3>
        <ul className="plain">{CITIES.map((c) => <li key={c}><a href={CHARTERS[c]}>{c}’s charter</a>{c === 'Austin' ? ', in the city’s online code. It doesn’t show the November 2026 changes yet' : ', in the city’s online code'}</li>)}</ul>
        <h3 className="path-title">See it in real votes</h3>
        <ul className="plain">
          <li>San Antonio’s council voted to require its approval of <Link href="/decisions/sa-2026-10-21-tri">who leads the bond committees</Link>. Mayor Jones voted no.</li>
          <li>San Antonio’s council also changed <Link href="/decisions/sa-2025-09-18-requests">how members bring up new ideas</Link>. Mayor Jones voted no.</li>
        </ul>
      </section>

      <section aria-labelledby="history" className={cityClass(city)}>
        <h2 id="history">How each council got here</h2>
        <div className="parts two" role="group" aria-label="City">{CITIES.map((c) => <button key={c} aria-pressed={city === c} onClick={() => { setCity(c); window.history.replaceState(null, '', `#history-${slug(c)}`) }}>{c}</button>)}</div>
        <p className="lede">Open an era to see what changed.</p>
        {erasOf(city).map((e, i) => (
          <details key={`${city}-${e.from}`} className="era" open={i === 0}>
            <summary><h3>{e.name}</h3><span>{e.moments[0].year}{e.moments.length > 1 && ` to ${e.moments[e.moments.length - 1].year}`}</span></summary>
            <ol className="years">{e.moments.map((m) => <li key={m.year}><b>{m.year}</b><div><h4>{m.head}</h4><p>{m.text}</p><Sources items={m.sources} /></div></li>)}</ol>
          </details>
        ))}
        <div className="everyone"><h3>Everyone who has served</h3><p>The city keeps the full list of names.</p><Sources items={EVERYONE[city]} /></div>
      </section>

      <section aria-labelledby="gaps">
        <h2 id="gaps">What this page leaves out</h2>
        <p>This is a summary of each charter, not the whole thing, and it is not legal advice. The San Antonio parts were checked against the current charter, Articles II to V, on December 27, 2026. What it says about Austin’s council and city manager was checked against Articles II and V that same day. The Austin parts on recalls and the city auditor come from the city’s 2023 copy, with the changes voters approved in 2026. A court stopped a charter vote planned for 2024, so nothing on that ballot took effect then.</p>
        <Sources items={[SHELVED]} />
        <p>The timelines cover the big turning points, not every election. For San Antonio’s years under Spain, the 1773 and 1790 stories come from a local historian’s reading of the original letters.</p>
        <p>See something wrong or missing? <Link href="/report">Tell us</Link>.</p>
      </section>
    </Layout>
  )
}
