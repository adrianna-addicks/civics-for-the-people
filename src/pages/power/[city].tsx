import type { GetStaticPaths, GetStaticProps } from 'next'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, type ReactNode } from 'react'
import { CityTop } from '../../components/CityTop'
import { Layout, type Door } from '../../components/Layout'
import { Sources } from '../../components/Sources'
import { byCity, called, CITIES, cityClass, membersOf, result, slug, tiesOnly, type City } from '../../lib/council'
import { powerPath } from '../../lib/links'
import { usePlace } from '../../lib/place'
import { ATX2, ATX5, CHARTERS, CHIEFS, CODE, erasOf, EVERYONE, isTimed, MAYOR, MAYOR_FROM, RULES, SHELVED, STAFF } from '../../lib/power'

const ties = byCity('El Paso').filter((v) => v.votes['Renard Johnson'] !== 'no tie').length
/** A vote on this site where one of the rules decided the outcome. */
const SHOWN: Partial<Record<City, ReactNode>> = {
  Houston: <>Running the city does not mean every vote goes the mayor’s way. Council voted 9–5 to pass <Link href="/decisions/hou-2024-12-11-fifth">the Fifth Ward tax zone budget</Link> with Mayor Whitmire voting no.</>,
  Dallas: <>The 12-vote rule has decided votes. <Link href="/decisions/dal-2026-09-16-8">A new Office of Real Estate</Link> got ten votes out of 15 and still failed.</>,
  'Fort Worth': <>The mayor can lose. Council voted 6–4 to <Link href="/decisions/fw-2025-05-20-redistricting">oppose new county commissioner maps</Link> with Mayor Parker voting no.</>,
  'El Paso': <>Ties come up often. Mayor Johnson has broken {ties} of them on this site, such as <Link href="/decisions/ep-2025-12-01-gas">turning down a gas rate settlement</Link>.</>,
  'Corpus Christi': <>The veto matters. Council voted 5–4 in December 2026 to <Link href="/decisions/cc-2026-12-15-evangelinepay">pay $113 million for groundwater</Link>, and Mayor Guajardo vetoed it six days later.</>,
  Laredo: <>Four yes votes are not enough, even when they win. A <Link href="/decisions/lar-2026-06-26-electionrules">vote on election rules</Link> went 4–2 in June 2026 and failed.</>,
  Lubbock: <>The six-vote rule has decided votes. <Link href="/decisions/lub-2026-01-27-quaker">Industrial zoning on North Quaker and North MLK</Link> went 5–1 and still failed.</>,
  McAllen: <>The planning board rule has decided votes. <Link href="/decisions/mc-2024-09-09-buddyowens">Business zoning on Buddy Owens Boulevard</Link> got five of seven votes and still failed.</>,
}
/** Cities with a side-by-side table. */
const TWIN: Partial<Record<City, [City, string]>> = { 'San Antonio': ['Austin', 'san-antonio-austin'], Austin: ['San Antonio', 'san-antonio-austin'], McAllen: ['Brownsville', 'mcallen-brownsville'], Brownsville: ['McAllen', 'mcallen-brownsville'], Midland: ['Odessa', 'midland-odessa'], Odessa: ['Midland', 'midland-odessa'] }

export default function CityPower({ city }: { city: City }) {
  const router = useRouter(), { setCity } = usePlace()
  useEffect(() => { setCity(city) }, [city]) // eslint-disable-line react-hooks/exhaustive-deps
  // #austin-1909 opens that time period.
  useEffect(() => {
    const el = document.getElementById(window.location.hash.slice(1))
    if (el instanceof HTMLDetailsElement) { el.open = true; requestAnimationFrame(() => el.scrollIntoView()) }
  }, [city])
  const openAll = () => document.querySelectorAll<HTMLDetailsElement>('details.era').forEach((d) => { d.open = true })
  useEffect(() => { window.addEventListener('beforeprint', openAll); return () => window.removeEventListener('beforeprint', openAll) }, [])
  const r = RULES[city], m = MAYOR[city], boss = membersOf(city)[0], twin = TWIN[city], timed = isTimed(city) ? city : null
  const lost = byCity(city).filter((v) => v.votes[boss.id] === 'no' && v.passed).slice(0, 4)
  const doors: Door[] = [
    { id: 'mayor', name: 'What the mayor can and can’t do', says: `Mayor votes: ${m.votes.toLowerCase()}. Can veto: ${m.veto.toLowerCase()}` },
    ...(timed ? [{ id: 'chain', name: 'Voters, council, city manager', says: 'What each one does' }] : []),
    { id: 'rules', name: 'The rules', says: r.groups.map((g) => g.group).join('. ') },
    ...(timed ? [{ id: 'history', name: 'Council history', says: `Since ${erasOf(timed)[0].from}` }] : []),
    { id: 'charter', name: 'Read the charter', says: 'And how this page was checked' },
  ]
  return (
    <Layout title={`Who runs ${city}`} path={powerPath(city)} description={`What ${city}’s charter says about who holds power: the mayor, council and who runs the city day to day.`} className={cityClass(city)} doors={doors} lead={<>{r.lede} If you want a rule changed, start with <Link href="/districts">your council member</Link>.</>}>
      <CityTop city={city} title={`Who runs ${city}`} onPick={(c) => router.push(powerPath(c))}>
      <p className="intro">{r.lede} If you want a rule changed, start with <Link href="/districts">your council member</Link>.</p>
      <nav className="jump" aria-label="On this page">{doors.map((d) => <a key={d.id} href={`#${d.id}`}>{d.id === 'mayor' ? 'The mayor' : d.name}</a>)}<Link href="/power">All cities</Link></nav>
      </CityTop>

      <section aria-labelledby="mayor">
        <h2 id="mayor">What the mayor can and can’t do</h2>
        <div className={`cans ${cityClass(city)}`}>
          <div><h3>Can</h3><ul>{m.can.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="cant"><h3>Can’t</h3><ul>{m.cant.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
        <p className="lede">These are the main powers, not every one.</p>
        <h3 className="path-title">The mayor said no and it passed anyway</h3>
        {tiesOnly(boss) ? <p className="lede">{called(boss.id)} votes only to break a tie, so it always goes the mayor’s way.</p>
          : lost.length ? <><p className="lede">{called(boss.id)} said no to each of these. Newest first.</p><ul className="plain">{lost.map((v) => <li key={v.id}><Link href={`/decisions/${v.id}`}>{v.title}</Link>. {result(v)}.</li>)}</ul></>
            : <p className="lede">None on this site so far.</p>}
        <Sources items={MAYOR_FROM[city]} />
      </section>

      {timed && (
        <section aria-labelledby="chain">
          <h2 id="chain">Voters, council, city manager</h2>
        <ol className="chain">
          <li><h3>Voters</h3><p>Elect 10 council members, one per district, and a mayor citywide. Voters also have to approve any change to the charter. They can collect signatures to pass or undo many city laws, though not all. San Antonio leaves out taxes, spending and zoning, for example. They can also vote a member out early, called a recall. In San Antonio and Austin, that starts with signatures from 10% of the voters that member represents. Other cities set their own number.</p></li>
          <li className="has-seats"><h3>Council</h3><p>Eleven people with one vote each. The mayor is one of them. Six votes pass most things. An emergency law, which takes effect right away, needs eight. Council also picks a few officials itself, such as the city clerk and the auditor.</p>
            <div className="seats11" role="img" aria-label="Eleven votes. One is the mayor’s.">{Array.from({ length: 11 }, (_, i) => <span key={i} className={i === 0 ? 'm' : undefined}>{i === 0 ? 'Mayor' : ''}</span>)}</div></li>
          <li><h3>City manager</h3><p>Hired by council, not elected. Runs the city day to day, writes the first draft of the budget, and hires and fires most of the people who run city departments.</p></li>
          <li><h3>City departments</h3><p>Police, streets, parks and the rest. The city manager is their boss. Council members can’t give them orders. The city manager picks the police chief and the fire chief, but council has to approve the choice.</p></li>
        </ol>
          <Sources items={timed === 'Austin' ? [ATX2, ATX5, CHIEFS] : [CODE, STAFF, CHIEFS]} />
        </section>
      )}

      <section aria-labelledby="rules">
        <h2 id="rules">The rules</h2>
        <p className="lede">These come from the charter, the city’s constitution. Tap a subject to open it.</p>
        {r.groups.map((g, i) => (
          <details key={g.group} className="era rules" open={i === 0}>
            <summary><h3>{g.group}</h3><span>{g.rows.length} questions</span></summary>
            <dl>{g.rows.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
          </details>
        ))}
        {SHOWN[city] && <p className="lede">{SHOWN[city]}</p>}
        {twin && <p><Link href={`/power/compare#${twin[1]}`}>See these beside {twin[0]}’s rules</Link></p>}
        <Sources items={r.sources} />
      </section>

      {timed && (
        <section aria-labelledby="history">
          <h2 id="history">Council history</h2>
          <p className="lede">Tap a time period to see what changed. <button className="link" onClick={openAll}>Open them all</button></p>
          {erasOf(timed).map((e) => (
            <details key={e.id} id={e.id} className="era">
              <summary><h3>{e.name}</h3><span>{e.start ?? e.from} to {e.to}</span></summary>
              <ol className="years">{e.moments.map((x) => <li key={x.year}><b>{x.year}</b><div><h4>{x.head}</h4><p>{x.text}</p><Sources items={x.sources} /></div></li>)}</ol>
            </details>
          ))}
          <div className="everyone"><h3>Everyone who has served</h3><p>The city keeps the full list of names.</p><Sources items={EVERYONE[timed]} /></div>
        </section>
      )}

      <section aria-labelledby="charter">
        <h2 id="charter">Read the charter</h2>
        <p><a href={CHARTERS[city]}>{city}’s charter</a>, {city === 'Midland' || city === 'Laredo' ? 'on the city’s website' : 'in the city’s online code'}.{['Austin', 'Brownsville', 'Odessa', 'Corpus Christi'].includes(city) && ' It doesn’t show the November 2026 changes yet.'}</p>
        <h3 className="path-title">How this page was checked</h3>
        <p>This is a summary of the charter, not the whole thing, and it is not legal advice.</p>
        {r.checked.map((x) => <p key={x}>{x}</p>)}
        {city === 'Austin' && <Sources items={[SHELVED]} />}
        {!timed && <p>{city}’s council history is not written yet.</p>}
        <p>See something wrong or missing? <Link href="/report">Tell us</Link>.</p>
      </section>
    </Layout>
  )
}

export const getStaticPaths: GetStaticPaths = () => ({ paths: CITIES.map((c) => ({ params: { city: slug(c) } })), fallback: false })
export const getStaticProps: GetStaticProps = ({ params }) => ({ props: { city: CITIES.find((c) => slug(c) === params!.city)! } })
