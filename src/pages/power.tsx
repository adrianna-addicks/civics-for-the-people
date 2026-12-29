import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { CityName } from '../components/CityName'
import { Layout } from '../components/Layout'
import { Sources } from '../components/Sources'
import { byCity, called, CITIES, cityClass, membersOf, result, slug, tiesOnly, type City } from '../lib/council'
import { CitySwitch } from '../components/PickCity'
import { usePlace } from '../lib/place'
import { ATX2, ATX5, CHARTERS, CHIEFS, CODE, DIFFER, DIFFER_SOURCES, erasOf, DALLAS, DALLAS_SOURCES, EL_PASO, EL_PASO_SOURCES, EVERYONE, FORT_WORTH, LAREDO, LAREDO_SOURCES, FORT_WORTH_SOURCES, HOUSTON, HOUSTON_SOURCES, MAYOR_FROM, SHELVED, STAFF, isTimed, MAYOR, TIMED, VALLEY, VALLEY_SOURCES, WEST, WEST_SOURCES, type Timed } from '../lib/power'

const ties = byCity('El Paso').filter((v) => v.votes['Renard Johnson'] !== 'no tie')

const DOORS = [
  { id: 'chain', name: 'Voters, council, city manager', says: 'What each one does' },
  { id: 'mayor', name: 'What the mayor can and can’t do', says: 'For your city' },
  { id: 'differ', name: 'San Antonio and Austin', says: 'Rules compared' },
  { id: 'houston', name: 'Houston', says: 'The mayor runs the city. No city manager' },
  { id: 'dallas', name: 'Dallas', says: '15 votes, and a mayor with no veto' },
  { id: 'fort-worth', name: 'Fort Worth', says: '11 votes, a city manager, no term limits' },
  { id: 'el-paso', name: 'El Paso', says: 'The mayor votes only to break a tie' },
  { id: 'laredo', name: 'Laredo', says: 'Nine votes. Five yes votes to pass' },
  { id: 'valley', name: 'McAllen and Brownsville', says: 'Rules compared' },
  { id: 'west', name: 'Midland and Odessa', says: 'Rules compared' },
  { id: 'history', name: 'Council history', says: 'San Antonio since 1731, Austin since 1839' },
  { id: 'read', name: 'Read the charters', says: 'Links to every city’s charter' },
  { id: 'gaps', name: 'What this page leaves out', says: 'And how it was checked' },
]

/** The section that holds each city's own rules. */
const ownDoor = (c: City) => DOORS.find((d) => d.id === MAYOR[c].more)!
/** The reader's city first, then the rest. */
const doorsFor = (c: City | null) => { if (!c) return DOORS; const first = [ownDoor(c), DOORS.find((d) => d.id === 'mayor')!]; return [...first, ...DOORS.filter((d) => !first.includes(d))] }

export default function Power() {
  const [city, setCity] = useState<Timed>('San Antonio')
  // #history-austin picks a city. #austin-1909 picks a city and opens that era.
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    const c = TIMED.find((x) => hash === `history-${slug(x)}` || erasOf(x).some((e) => e.id === hash))
    if (!c) return
    setCity(c)
    requestAnimationFrame(() => {
      const el = document.getElementById(hash)
      if (el instanceof HTMLDetailsElement) el.open = true
      ;(el ?? document.getElementById('history'))?.scrollIntoView()
    })
  }, [])
  const { city: home, setCity: remember } = usePlace()
  const [mine, setMine] = useState<City>('San Antonio')
  useEffect(() => { if (home) setMine(home) }, [home])
  useEffect(() => { if (isTimed(home) && !/^#(history-|austin|san-antonio)/.test(window.location.hash)) setCity(home) }, [home])
  const doors = useMemo(() => doorsFor(home), [home])
  const boss = membersOf(mine)[0], lost = byCity(mine).filter((v) => v.votes[boss.id] === 'no' && v.passed).slice(0, 4)
  const openAll = () => document.querySelectorAll<HTMLDetailsElement>('details.era').forEach((d) => { d.open = true })
  useEffect(() => { window.addEventListener('beforeprint', openAll); return () => window.removeEventListener('beforeprint', openAll) }, [])
  return (
    <Layout title="Who runs the city" path="/power" description="What the city charters of San Antonio, Austin, Houston, Dallas, Fort Worth, El Paso, Laredo, McAllen, Brownsville, Midland and Odessa say about who holds power, and how each council came to be." doors={doors} lead={<>Council makes the decisions. In most of these cities, a city manager hired by council carries them out. In Houston, the mayor does. If you want a rule changed, start with <Link href="/districts">your council member</Link>.</>}>
      <h1>Who runs the city</h1>
      <p className="intro">Council makes the decisions. In most of these cities, a city manager hired by council carries them out. In <a href="#houston">Houston</a>, the mayor does. If you want a rule changed, start with <Link href="/districts">your council member</Link>. In most of these cities, the mayor votes like any other member. In <a href="#el-paso">El Paso</a>, the mayor votes only to break a tie.</p>
      <p className="lede">These rules come from each city’s charter, the city’s constitution.</p>
      <nav className="jump" aria-label="On this page"><a href="#chain">Voters, council, manager</a><a href="#mayor">What a mayor can do</a><a href="#differ">San Antonio and Austin</a><a href="#houston">Houston</a><a href="#dallas">Dallas</a><a href="#fort-worth">Fort Worth</a><a href="#el-paso">El Paso</a><a href="#laredo">Laredo</a><a href="#valley">McAllen and Brownsville</a><a href="#west">Midland and Odessa</a><a href="#history">History</a></nav>

      <section aria-labelledby="chain">
        <h2 id="chain">Voters, council, city manager</h2>
        <p className="lede">This is how San Antonio and Austin work. <a href="#fort-worth">Fort Worth</a> and <a href="#dallas">Dallas</a> are set up the same way, but the number of votes and signatures differs. In <a href="#el-paso">El Paso</a>, eight members vote and the mayor breaks ties. <a href="#laredo">Laredo</a> has nine votes and needs five to pass anything. The others work much the same way with seven votes. See the rules for <a href="#valley">McAllen and Brownsville</a> and for <a href="#west">Midland and Odessa</a>. <a href="#houston">Houston is the exception</a>.</p>
        <ol className="chain">
          <li><h3>Voters</h3><p>Elect 10 council members, one per district, and a mayor citywide. Voters also have to approve any change to the charter. They can collect signatures to pass or undo many city laws, though not all. San Antonio leaves out taxes, spending and zoning, for example. They can also vote a member out early, called a recall. In San Antonio and Austin, that starts with signatures from 10% of the voters that member represents. Other cities set their own number.</p></li>
          <li className="has-seats"><h3>Council</h3><p>Eleven people with one vote each. The mayor is one of them. Six votes pass most things. An emergency law, which takes effect right away, needs eight. Council also picks a few officials itself, such as the city clerk and the auditor.</p>
            <div className="seats11" role="img" aria-label="Eleven votes. One is the mayor’s.">{Array.from({ length: 11 }, (_, i) => <span key={i} className={i === 0 ? 'm' : undefined}>{i === 0 ? 'Mayor' : ''}</span>)}</div></li>
          <li><h3>City manager</h3><p>Hired by council, not elected. Runs the city day to day, writes the first draft of the budget, and hires and fires most of the people who run city departments.</p></li>
          <li><h3>City departments</h3><p>Police, streets, parks and the rest. The city manager is their boss. Council members can’t give them orders. The city manager picks the police chief and the fire chief, but council has to approve the choice.</p></li>
        </ol>
        <Sources items={[CODE, STAFF, ATX2, ATX5, CHIEFS]} />
      </section>

      <section aria-labelledby="mayor">
        <h2 id="mayor">What a mayor can and can’t do</h2>
        <CitySwitch city={mine} onPick={(c) => { setMine(c); remember(c) }} />
        <div className={`cans ${cityClass(mine)}`}>
          <div><h3>Can</h3><ul>{MAYOR[mine].can.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="cant"><h3>Can’t</h3><ul>{MAYOR[mine].cant.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
        <p className="lede">These are the main powers, not every one. <a href={`#${MAYOR[mine].more}`}>See more of {mine}’s rules and where they come from</a>.</p>
        <h3 className="path-title">All cities</h3>
        <table className="alike mayors-table">
          <thead><tr><th scope="col">City</th><th scope="col">Mayor votes?</th><th scope="col">Mayor can veto?</th><th scope="col">Who runs the city day to day?</th></tr></thead>
          <tbody>{CITIES.map((c) => <tr key={c}><th scope="row">{c}</th><td>{MAYOR[c].votes}</td><td>{MAYOR[c].veto}</td><td>{MAYOR[c].runs}</td></tr>)}</tbody>
        </table>
        <h3 className="path-title">{mine} votes the mayor lost</h3>
        {tiesOnly(boss) ? <p className="lede">{called(boss.id)} votes only to break a tie, so the mayor’s side always wins those votes.</p>
          : lost.length ? <><p className="lede">In each of these, {called(boss.id)} voted no and it passed anyway. Newest first.</p><ul className="plain">{lost.map((v) => <li key={v.id}><Link href={`/decisions/${v.id}`}>{v.title}</Link>. {result(v)}.</li>)}</ul></>
            : <p className="lede">None on this site so far.</p>}
        <Sources items={MAYOR_FROM[mine]} />
      </section>

      <section aria-labelledby="differ">
        <h2 id="differ">San Antonio and Austin: rules that differ</h2>
        <p><a href="#mayor">See what the mayor can and can’t do</a></p>
        <table className="differ" role="table">
          <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">The question</th>{TIMED.map((c) => <th scope="col" role="columnheader" key={c} className={cityClass(c)}><CityName city={c} /></th>)}</tr></thead>
          {DIFFER.map((g) => (
            <tbody role="rowgroup" key={g.group}>
              <tr role="row" className="group"><th scope="rowgroup" role="rowheader" colSpan={3}>{g.group}</th></tr>
              {g.rows.map(([q, ...cells]) => <tr role="row" key={q}><th scope="row" role="rowheader">{q}</th>{cells.map((x, i) => <td role="cell" key={TIMED[i]} data-city={TIMED[i]}>{x}</td>)}</tr>)}
            </tbody>
          ))}
        </table>
        <Sources items={DIFFER_SOURCES} />
      </section>

      <section aria-labelledby="houston">
        <h2 id="houston">Houston</h2>
        <p><a href="#mayor">See what the mayor can and can’t do</a></p>
        <p className="lede">Houston works differently from the other cities here. It has no city manager. The mayor runs the city, leads council meetings and votes, all at once. Council has 17 people, counting the mayor.</p>
        <table className="differ one" role="table">
          <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">The question</th><th scope="col" role="columnheader" className="city-hou"><CityName city="Houston" /></th></tr></thead>
          {HOUSTON.map((g) => (
            <tbody role="rowgroup" key={g.group}>
              <tr role="row" className="group"><th scope="rowgroup" role="rowheader" colSpan={2}>{g.group}</th></tr>
              {g.rows.map(([q, a]) => <tr role="row" key={q}><th scope="row" role="rowheader">{q}</th><td role="cell" data-city="Houston">{a}</td></tr>)}
            </tbody>
          ))}
        </table>
        <p className="lede">Running the city does not mean winning every vote. Council voted 9–5 to pass <Link href="/decisions/hou-2024-12-11-fifth">the Fifth Ward tax zone budget</Link> with Mayor Whitmire voting no.</p>
        <Sources items={HOUSTON_SOURCES} />
      </section>

      <section aria-labelledby="dallas">
        <h2 id="dallas">Dallas</h2>
        <p><a href="#mayor">See what the mayor can and can’t do</a></p>
        <p className="lede">Fifteen votes, and a city manager council hired. The mayor has one vote and no veto, but picks who leads every council committee.</p>
        <table className="differ one" role="table">
          <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">The question</th><th scope="col" role="columnheader" className="city-dal"><CityName city="Dallas" /></th></tr></thead>
          {DALLAS.map((g) => (
            <tbody role="rowgroup" key={g.group}>
              <tr role="row" className="group"><th scope="rowgroup" role="rowheader" colSpan={2}>{g.group}</th></tr>
              {g.rows.map(([q, a]) => <tr role="row" key={q}><th scope="row" role="rowheader">{q}</th><td role="cell" data-city="Dallas">{a}</td></tr>)}
            </tbody>
          ))}
        </table>
        <p className="lede">The 12-vote rule has decided votes. <Link href="/decisions/dal-2026-09-16-8">A new Office of Real Estate</Link> got ten votes out of 15 and still failed.</p>
        <Sources items={DALLAS_SOURCES} />
      </section>

      <section aria-labelledby="fort-worth">
        <h2 id="fort-worth">Fort Worth</h2>
        <p><a href="#mayor">See what the mayor can and can’t do</a></p>
        <p className="lede">Fort Worth works a lot like San Antonio: 11 votes, and a city manager council hired. The big difference is time. Everyone is up for election every two years, and there is no limit on how long someone can serve.</p>
        <table className="differ one" role="table">
          <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">The question</th><th scope="col" role="columnheader" className="city-ftw"><CityName city="Fort Worth" /></th></tr></thead>
          {FORT_WORTH.map((g) => (
            <tbody role="rowgroup" key={g.group}>
              <tr role="row" className="group"><th scope="rowgroup" role="rowheader" colSpan={2}>{g.group}</th></tr>
              {g.rows.map(([q, a]) => <tr role="row" key={q}><th scope="row" role="rowheader">{q}</th><td role="cell" data-city="Fort Worth">{a}</td></tr>)}
            </tbody>
          ))}
        </table>
        <p className="lede">The mayor can lose. Council voted 6–4 to <Link href="/decisions/fw-2025-05-20-redistricting">oppose new county commissioner maps</Link> with Mayor Parker voting no.</p>
        <Sources items={FORT_WORTH_SOURCES} />
      </section>

      <section aria-labelledby="el-paso">
        <h2 id="el-paso">El Paso</h2>
        <p><a href="#mayor">See what the mayor can and can’t do</a></p>
        <p className="lede">Eight members vote. The mayor runs the meetings, steps in only to break a tie, and can veto. A city manager runs the city.</p>
        <table className="differ one" role="table">
          <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">The question</th><th scope="col" role="columnheader" className="city-elp"><CityName city="El Paso" /></th></tr></thead>
          {EL_PASO.map((g) => (
            <tbody role="rowgroup" key={g.group}>
              <tr role="row" className="group"><th scope="rowgroup" role="rowheader" colSpan={2}>{g.group}</th></tr>
              {g.rows.map(([q, a]) => <tr role="row" key={q}><th scope="row" role="rowheader">{q}</th><td role="cell" data-city="El Paso">{a}</td></tr>)}
            </tbody>
          ))}
        </table>
        <p className="lede">Ties come up often. Mayor Johnson has broken {ties.length} of them on this site, such as <Link href="/decisions/ep-2025-12-01-gas">turning down a gas rate settlement</Link>.</p>
        <Sources items={EL_PASO_SOURCES} />
      </section>

      <section aria-labelledby="laredo">
        <h2 id="laredo">Laredo</h2>
        <p><a href="#mayor">See what the mayor can and can’t do</a></p>
        <p className="lede">Nine people vote: eight members and the mayor. It takes five yes votes to pass anything. A city manager runs the city.</p>
        <table className="differ one" role="table">
          <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">The question</th><th scope="col" role="columnheader" className="city-lar"><CityName city="Laredo" /></th></tr></thead>
          {LAREDO.map((g) => (
            <tbody role="rowgroup" key={g.group}>
              <tr role="row" className="group"><th scope="rowgroup" role="rowheader" colSpan={2}>{g.group}</th></tr>
              {g.rows.map(([q, a]) => <tr role="row" key={q}><th scope="row" role="rowheader">{q}</th><td role="cell" data-city="Laredo">{a}</td></tr>)}
            </tbody>
          ))}
        </table>
        <p className="lede">Four yes votes are not enough, even when they win. A <Link href="/decisions/lar-2026-06-26-electionrules">vote on election rules</Link> went 4–2 in June 2026 and failed.</p>
        <Sources items={LAREDO_SOURCES} />
      </section>

      <section aria-labelledby="valley">
        <h2 id="valley">McAllen and Brownsville</h2>
        <p><a href="#mayor">See what the mayor can and can’t do</a></p>
        <p className="lede">Here, council is called the city commission, and its members are commissioners. Both cities have seven, counting the mayor. Both hire a city manager to run the city.</p>
        <table className="differ" role="table">
          <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">The question</th>{(['McAllen', 'Brownsville'] as const).map((c) => <th scope="col" role="columnheader" key={c} className={cityClass(c)}><CityName city={c} /></th>)}</tr></thead>
          {VALLEY.map((g) => (
            <tbody role="rowgroup" key={g.group}>
              <tr role="row" className="group"><th scope="rowgroup" role="rowheader" colSpan={3}>{g.group}</th></tr>
              {g.rows.map(([q, m, b]) => <tr role="row" key={q}><th scope="row" role="rowheader">{q}</th><td role="cell" data-city="McAllen">{m}</td><td role="cell" data-city="Brownsville">{b}</td></tr>)}
            </tbody>
          ))}
        </table>
        <p className="lede">The planning board rule has decided votes. <Link href="/decisions/mc-2024-09-09-buddyowens">Business zoning on Buddy Owens Boulevard</Link> got five of seven votes in McAllen and still failed.</p>
        <Sources items={VALLEY_SOURCES} />
      </section>

      <section aria-labelledby="west">
        <h2 id="west">Midland and Odessa</h2>
        <p><a href="#mayor">See what the mayor can and can’t do</a></p>
        <p className="lede">Both have seven people on council, with one vote each. The mayor is one of them. Council hires a city manager to run the city.</p>
        <table className="differ" role="table">
          <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">The question</th>{(['Midland', 'Odessa'] as const).map((c) => <th scope="col" role="columnheader" key={c} className={cityClass(c)}><CityName city={c} /></th>)}</tr></thead>
          {WEST.map((g) => (
            <tbody role="rowgroup" key={g.group}>
              <tr role="row" className="group"><th scope="rowgroup" role="rowheader" colSpan={3}>{g.group}</th></tr>
              {g.rows.map(([q, m, o]) => <tr role="row" key={q}><th scope="row" role="rowheader">{q}</th><td role="cell" data-city="Midland">{m}</td><td role="cell" data-city="Odessa">{o}</td></tr>)}
            </tbody>
          ))}
        </table>
        <Sources items={WEST_SOURCES} />
      </section>

      <section aria-labelledby="history" className={cityClass(city)}>
        <h2 id="history">Council history</h2>
        <p className="lede">San Antonio and Austin so far. The other cities’ histories are not written yet.</p>
        <div className="parts two" role="group" aria-label="City">{TIMED.map((c) => <button key={c} aria-pressed={city === c} onClick={() => { setCity(c); remember(c); window.history.replaceState(null, '', `#history-${slug(c)}`) }}>{c}</button>)}</div>
        <p className="lede">Tap a time period to see what changed. <button className="link" onClick={openAll}>Open them all</button></p>
        {erasOf(city).map((e) => (
          <details key={e.id} id={e.id} className="era">
            <summary><h3>{e.name}</h3><span>{e.start ?? e.from} to {e.to}</span></summary>
            <ol className="years">{e.moments.map((m) => <li key={m.year}><b>{m.year}</b><div><h4>{m.head}</h4><p>{m.text}</p><Sources items={m.sources} /></div></li>)}</ol>
          </details>
        ))}
        <div className="everyone"><h3>Everyone who has served</h3><p>The city keeps the full list of names.</p><Sources items={EVERYONE[city]} /></div>
      </section>

      <section aria-labelledby="read">
        <h2 id="read">Read the charters yourself</h2>
        <ul className="plain">{CITIES.map((c) => <li key={c}><a href={CHARTERS[c]}>{c}’s charter</a>{c === 'Midland' || c === 'Laredo' ? ', on the city’s website' : c === 'San Antonio' || c === 'Houston' || c === 'Dallas' || c === 'Fort Worth' || c === 'El Paso' || c === 'McAllen' ? ', in the city’s online code' : ', in the city’s online code. It doesn’t show the November 2026 changes yet'}</li>)}</ul>
      </section>

      <section aria-labelledby="gaps">
        <h2 id="gaps">What this page leaves out</h2>
        <p>This is a summary of each charter, not the whole thing, and it is not legal advice. The San Antonio parts were checked against the current charter, Articles II to V, on December 27, 2026. What it says about Austin’s council and city manager was checked against Articles II and V that same day. The Austin parts on recalls and the city auditor come from the city’s 2023 copy, with the changes voters approved in 2026. A court stopped a charter vote planned for 2024, so nothing on that ballot took effect then.</p>
        <Sources items={[SHELVED]} />
        <p>The Houston part comes from Articles V, VI, VII and VII-a of the charter in the city’s online code, read on December 28, 2026.</p>
        <p>The Dallas part comes from the city’s charter in its online code, which was current through September 16, 2026, and from council’s own rules. It was read on December 28, 2026.</p>
        <p>The Fort Worth part comes from the city’s charter in its online code, which was current through September 29, 2026, and from council’s own rules. It was read on December 28, 2026.</p>
        <p>The El Paso part comes from Articles II to V of the city’s charter in its online code, which was current through December 21, 2026. It was read on December 28, 2026.</p>
        <p>The Laredo part comes from the charter posted on the city’s website, as voters changed it in November 2024. It was read on December 28, 2026.</p>
        <p>The McAllen and Brownsville parts come from each city’s charter in its online code, read on December 28, 2026. McAllen’s charter says little about the city manager, so that part comes from the city’s own website. Brownsville voters approved 15 charter changes in November 2026. The ones listed here come from the city’s official vote count, which is still a draft, and the online charter may not show them yet.</p>
        <p>The Midland and Odessa parts come from each city’s posted charter, read on December 28, 2026. Midland’s copy is marked revised in 1996, so later changes could be missing. For Odessa, the changes voters approved in November 2026 come from the city’s own ballot summary and official vote count.</p>
        <p>The timelines cover the big turning points, not every election. For San Antonio’s years under Spain, the 1772 and 1790 stories come from a local historian’s reading of the original letters.</p>
        <p>See something wrong or missing? <Link href="/report">Tell us</Link>.</p>
      </section>
    </Layout>
  )
}
