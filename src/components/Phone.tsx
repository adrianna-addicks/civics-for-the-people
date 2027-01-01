import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState } from 'react'
import { useHash } from '../lib/hash'
import { ReadThrough } from './ReadThrough'
import { followCount, followUp, beforeJoining, search, shortOf, stageOf, cityPath, topicsOf, byCity, called, councilPath, standIn, isAtLarge, CITIES, cityClass, data, describe, districtName, districtNumber, formatDate, fullName, membersOf, yesMeant, result, seatLabel, seatVote, slug, type City, type Vote, howCommon, ONLY_CAST, neither } from '../lib/council'
import { HAS_COLLEGES, LOOKUP, LOOKUP_SAYS, powerPath } from '../lib/links'
import { COMING } from '../lib/texas'
import { usePlace } from '../lib/place'
import { HowTo, PickFirst, Signs } from './FrontDoor'
import { takeaways } from '../lib/takeaways'
import { isUp, UP } from '../lib/elections'
import { TERMS } from '../lib/terms'
import { CityFacts } from './CityTop'
import { Sticker } from './Cover'
import { STATS } from '../lib/stats'
import { CityName } from './CityName'
import { NextSource, nextText } from './Next'
import { MemberVote } from './MemberVote'

/** The phone version. Same addresses and same facts as the computer pages, one question per screen. */

const COLOR = { yes: 'yes', no: 'no' } as Record<string, string>
const official = (id: string | null) => data.officials.find((o) => o.id === id)

/** Top of every phone screen: the name, and which city you are looking at. */
export function PhoneBar({ home }: { home: boolean }) {
  const { city, setCity } = usePlace(), router = useRouter()
  const pick = (c: City) => {
    setCity(c)
    // These pages belong to one city, so switching goes back to that city's list.
    if (router.pathname.startsWith('/cities')) router.push(cityPath(c))
    else if (router.pathname === '/power/[city]') router.push(powerPath(c))
    else if (router.pathname.includes('[')) router.push(router.pathname.startsWith('/decisions') ? '/decisions' : '/districts')
  }
  return (
    <div className={home ? 'phone-bar at-home' : 'phone-bar'}>
      <Link href="/" aria-label="Civics for the People, home">Civics</Link>
      <label className={city ? cityClass(city) : undefined}><span className="sr">City</span><select value={city ?? ''} onChange={(e) => pick(e.target.value as City)}>{!city && <option value="">Pick a city</option>}{CITIES.map((c) => <option key={c}>{c}</option>)}</select></label>
    </div>
  )
}

/** Four buttons that never move. */
export function PhoneTabs() {
  const at = useRouter().pathname
  const tabs: [string, string, boolean][] = [
    ['/', 'Home', at === '/' || at.startsWith('/cities')],
    ['/districts', 'Members', at.startsWith('/members') || at.startsWith('/districts')],
    ['/decisions', 'Votes', at.startsWith('/decisions') || at.startsWith('/votes') || at.startsWith('/who-voted')],
    ['/more', 'More', !['/', '/members', '/districts', '/decisions', '/cities', '/votes', '/who-voted'].some((p) => at === p || (p !== '/' && at.startsWith(p)))],
  ]
  return <nav className="phone-tabs" aria-label="Main">{tabs.map(([href, name, on]) => <Link key={name} href={href} aria-current={on ? 'page' : undefined}>{name}</Link>)}</nav>
}

/** The front page always opens with the same cover as the computer version, whether or not a city is saved. `front` is off on a city's own page. */
export function PhoneHome({ surprise, front, at }: { surprise: (city: City | null) => void; front?: boolean; at?: City }) {
  const { city: saved, member } = usePlace(), city = at ?? saved, me = official(member)
  return (
    <>
      {front && <div className="ask">
        <p className="wordmark"><span>Civics</span> <span className="scrawl">for the People</span></p>
        <h1>Your city council voted. You should be informed.</h1>
        <HowTo phone />
        <PickFirst phone />
        <Signs />
        <p className="counted"><b>{data.votes.length} council votes from {CITIES.length} Texas cities.</b> This is a sample, not the whole picture. The goal is to keep going back for past votes and show them in maps and charts, so you have another way to get informed.</p>
      </div>}
      {!front && city && <div className={`band city-top sub ${cityClass(city)}`}><div><h1>{city}</h1><CityFacts city={city} /><p className="more-links"><Link href="/compare">See all {STATS.length} numbers for {city}</Link></p></div><Sticker city={city} /></div>}
      <div className={`known ${city ? cityClass(city) : ''}`}>
        <h2>Look something up</h2>
        <ul className="doors">
          {(me || !front) && <li className="own"><Link href={me ? `/members/${slug(me.id)}` : '/districts'}><span>{me ? fullName(me) : 'Find my council member'}<small>{me ? `Your council member, ${me.seat}` : 'Pick your district'}</small></span></Link></li>}
          {me && city && membersOf(city).some(isAtLarge) && <li><Link href="/districts"><span>Who else represents you<small>The mayor and {membersOf(city).filter(isAtLarge).length} members elected by the whole city</small></span></Link></li>}
          <li className="sky"><Link href="/decisions"><span>Look up a vote<small>Search, or pick a subject</small></span></Link></li>
          <li><Link href="/who-voted"><span>Who voted how<small>Every person and every vote on one page</small></span></Link></li>
          <li><Link href="/compare"><span>City numbers<small>Rent, home values, salaries, taxes and more</small></span></Link></li>
          <li><Link href={powerPath(city)}><span>Who runs the city<small>What the mayor and council do</small></span></Link></li>
          <li><Link href="/elections"><span>Who’s up for election<small>{city && UP[city] ? `${UP[city]!.seats} ${city} seats are on the ballot in 2027` : 'Seats on the ballot in 2027, and the dates'}</small></span></Link></li>
          <li><Link href="/ballot"><span>Council said, voters said<small>City questions on the ballot, and how both sides voted</small></span></Link></li>
          {(!city || HAS_COLLEGES.includes(city)) && <li><Link href="/colleges"><span>Colleges and universities<small>Who runs them, what they cost and who graduates</small></span></Link></li>}
        </ul>
        <button className="surprise" onClick={() => surprise(city)}>Show a random vote</button>
        {front && <>
          <h2>See more</h2>
          <ul className="doors">
            <li><a href="#cities"><span>See the cities on a map<small>All {CITIES.length}, with how many votes each one has</small></span></a></li>
            <li><a href="#mayors"><span>How often the mayor didn’t get their way<small>They said no and it passed, or yes and it failed</small></span></a></li>
            <li><a href="#pairs"><span>Related votes<small>Two votes on the same subject, side by side</small></span></a></li>
            <li><Link href="/quiz"><span>Take the quiz<small>Vote on five real items yourself</small></span></Link></li>
          </ul>
        </>}
        {city && <ReadThrough city={city} name={front} />}
        {!front && <p className="tell aim">This is a sample, not the whole picture. The goal is to keep going back for past votes and show them in maps and charts, so you have another way to get informed.</p>}
      </div>
    </>
  )
}

export function PhoneDistricts() {
  const { city, member, setMember, setCity } = usePlace(), router = useRouter()
  if (!city) return <><h1>Pick your city</h1><div className="big-two">{CITIES.map((c) => <button key={c} className={cityClass(c)} onClick={() => setCity(c)}>{c}</button>)}</div></>
  const members = membersOf(city), mayor = members[0]
  const me = official(member)
  // The first pick is saved as your own. After that you are only looking around.
  const go = (id: string) => { if (!me) setMember(id); router.push(`/members/${slug(id)}`) }
  return (
    <div className={cityClass(city)}>
      <h1>{me ? (city === 'McAllen' || city === 'Brownsville' ? 'City commissioners' : 'Council members') : 'Tap your district'}</h1>
      <p className="tell">{me ? 'Tap anyone to see how they vote.' : 'See who speaks for your part of the city and how they vote. You can look at everyone else too.'}</p>
      <Link className="mayor-row" href={`/members/${slug(mayor.id)}`}>{city === 'Fort Worth' && <b>1</b>} <span>{fullName(mayor)}<small>Elected by the whole city</small></span></Link>
      {city === 'Fort Worth' && <p className="tell">In Fort Worth, number 1 is the mayor’s seat, so districts start at 2.</p>}
      <div className="numbers">{members.filter((m) => districtNumber(m)).map((m) => <button key={m.id} aria-pressed={m.id === member} onClick={() => go(m.id)}><span className="sr">District </span><b>{districtName(m.city, districtNumber(m))}</b> <span>{called(m.id)}{m.id === member && <small>Yours</small>}</span></button>)}</div>
      {!me && <p className="tell quiet">Your pick is saved only on your phone, so you don’t have to find it again.</p>}
      <ul className="doors">
        {members.filter(isAtLarge).map((m) => <li key={m.id}><Link href={`/members/${slug(m.id)}`}><span>{fullName(m)}<small>At-large, elected by the whole city</small></span></Link></li>)}
        <li><a href={LOOKUP[city]} target="_blank" rel="noreferrer"><span>Not sure?<small>{LOOKUP_SAYS(city)}, then come back</small></span></a></li>
        <li><a href="#full"><span>District map</span></a></li>
      </ul>
    </div>
  )
}

export function PhoneVotes() {
  const { city: home } = usePlace(), city = home ?? 'San Antonio'
  const [typed, setTyped] = useState('')
  const all = byCity(city), topics = topicsOf(all), hash = useHash()
  // Each subject has its own address, so Back returns to it.
  const on = topics.find((t) => hash === `subject-${slug(t)}`) ?? null
  const found = typed.trim() ? search(all, typed) : null
  const known = hash === 'followed', c = followCount(all)
  return (
    <div className={cityClass(city)}>
      <h1>{on ?? (known ? 'What happened next' : 'Look up a vote')}</h1>
      {!on && !known && (
        <>
          <SearchBox city={city} typed={typed} onType={setTyped} found={found?.length ?? null} />
        </>
      )}
      {!on && !known && found && <VoteDoors votes={found} />}
      {!on && !known && !found && (
        <>
          <ul className="doors"><li className="own"><Link href={`/decisions/${all[0].id}`}><span>Newest vote<small>Then tap Next vote</small></span></Link></li><li><a href="#followed"><span>What happened next<small>Found for {c.found} of {c.passed} votes that passed</small></span></a></li></ul>
          <h2>Pick a subject</h2>
          <ul className="doors">{topics.map((t) => <li key={t}><a href={`#subject-${slug(t)}`}><span>{t}<small>{all.filter((v) => v.topic === t).length} {all.filter((v) => v.topic === t).length === 1 ? 'vote' : 'votes'}</small></span></a></li>)}</ul>
          <p className="tell">{all.length} {city} votes, and who said yes, who said no and who sat it out. If nobody said no, it’s not here. {howCommon(city)} <a href="#full">See them in one list</a></p>
        </>
      )}
      {known && (
        <>
          <a className="back" href="#subjects">Look up a vote</a>
          <p className="tell">{c.passed} {city} votes on this site passed. These are the {c.found} where this site found what came next. For the other {c.passed - c.found}, nothing is on file. That does not mean nothing happened.</p>
          <VoteDoors votes={all.filter((v) => followUp(v) === 'found')} />
        </>
      )}
      {on && (
        <>
          <a className="back" href="#subjects">All subjects</a>
          <VoteDoors votes={all.filter((v) => v.topic === on)} />
        </>
      )}
    </div>
  )
}

const VoteDoors = ({ votes }: { votes: Vote[] }) => <ul className="doors">{votes.map((v) => <li key={v.id}><Link href={`/decisions/${v.id}`}><span>{v.title}<small>{result(v)}, {formatDate(v.date)}</small></span></Link></li>)}</ul>

/** Finds votes in one city by the words in them. */
export function SearchBox({ city, typed, onType, found }: { city: City; typed: string; onType: (s: string) => void; found: number | null }) {
  return (
    <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); (document.activeElement as HTMLElement | null)?.blur() }}>
      <label>Search {city} votes <input type="search" value={typed} placeholder="Try: police, taxes, housing" enterKeyHint="search" autoComplete="off" onChange={(e) => onType(e.target.value)} /></label>
      <p aria-live="polite">{found === null ? '' : found ? `${found} ${found === 1 ? 'vote' : 'votes'} found` : 'No votes found. Try one word, or pick a subject. If nobody said no, it’s not here.'}</p>
    </form>
  )
}

/** Lets a first-time reader pick a district without leaving the vote. */
function PickHere({ city }: { city: City }) {
  const { setMember } = usePlace()
  return (
    <details className="pick-here"><summary>How did your member vote?</summary>
      <p className="tell">Tap your district. Not sure which one? <a href={LOOKUP[city]} target="_blank" rel="noreferrer">{LOOKUP_SAYS(city)}</a>, then come back.</p>
      <div className="numbers">{membersOf(city).filter((m) => districtNumber(m)).map((m) => <button key={m.id} onClick={() => setMember(m.id)}><span className="sr">District </span><b>{districtName(city, districtNumber(m))}</b> <span>{called(m.id)}</span></button>)}</div>
    </details>
  )
}

/** One vote on one screen: what it was, what happened, and how your member voted. */
export function PhoneVote({ vote }: { vote: Vote }) {
  const { member } = usePlace(), me = official(member)
  const all = byCity(vote.city), at = all.findIndex((v) => v.id === vote.id), next = all[at + 1], members = membersOf(vote.city)
  const mine = me && me.city === vote.city ? seatVote(vote, me.id) : null
  const temp = me && standIn(vote, me.id), between = neither(vote)
  return (
    <div className={`one-vote ${cityClass(vote.city)}`}>
      <p className="crumb"><CityName city={vote.city} /> <span>{formatDate(vote.date)}</span></p>
      <h1>{vote.title}</h1>
      <p className="tell">{vote.description}{yesMeant(vote) && <> <strong>{yesMeant(vote)}</strong></>}</p>
      <p className={vote.passed ? 'came-out passed' : 'came-out failed'}><b>{vote.passed ? (stageOf(vote) ? `Passed ${stageOf(vote)} vote` : 'Passed') : 'Failed'}</b> <span>{vote.tally.yes} yes, {vote.tally.no} no{between.abstained > 0 && `, ${between.abstained} abstained`}{between.recused > 0 && `, ${between.recused} recused`}{shortOf(vote) && `. ${shortOf(vote)}`}</span></p>
      {me && mine
        ? <p className={`mine ${COLOR[mine] ?? 'none'}`} role="status"><span>{temp ? temp.name : called(me.id)}<small>{temp ? `Held ${me.seat} that day` : me.seat === 'Mayor' ? 'Elected citywide' : `Your member, ${me.seat}`}</small></span> <b>{describe(mine).replace('Voted ', '')}</b></p>
        : <PickHere city={vote.city} />}
      <p className="tell"><strong>What happened next:</strong> {nextText(vote) ?? 'Not known yet. This site has no source for what came after this vote. That does not mean nothing happened.'}</p><NextSource vote={vote} />
      <details><summary>See how everyone voted</summary>
        <ul className="all-votes">{members.map((m) => { const p = seatVote(vote, m.id); return <li key={m.id}><Link href={`/members/${slug(m.id)}`}>{standIn(vote, m.id)?.name ?? called(m.id)}</Link> <b className={COLOR[p] ?? 'none'}>{describe(p).replace('Voted ', '')}</b></li> })}</ul>
          {between.says && <p className="tell">{between.says}</p>}
      </details>
      <ul className="doors">
        <li><a href="#full"><span>Full details<small>Reasons and sources</small></span></a></li>
        <li className="own"><Link href={next ? `/decisions/${next.id}` : '/decisions'}><span>{next ? 'Next vote' : 'That’s all of them. Pick a subject'}</span></Link></li>
      </ul>
    </div>
  )
}

export function PhoneMember({ id }: { id: string }) {
  const { member, setMember, setCity } = usePlace(), m = official(id)!, t = TERMS[id], { stands, facts, joined } = takeaways(id)
  const council = membersOf(m.city), after = council[(council.indexOf(m) + 1) % council.length]
  const votes = byCity(m.city), subjects = [...topicsOf(votes), ...(votes.some((v) => !v.topic) ? ['Other'] : [])]
  return (
    <div className={cityClass(m.city)}>
      <Link className="back top" onClick={() => setCity(m.city)} href={councilPath(m.city)}>All council members</Link>
      <p className="crumb"><CityName city={m.city} /> <span>{seatLabel(m)}{id === member && ', your member'}</span></p>
      <h1>{fullName(m)}</h1>
      {m.status && <p className="tell"><strong>{m.status}</strong></p>}
      <p className="tell"><strong>{m.seat === 'Mayor' ? 'Before this job' : 'Before council'}:</strong> {t.before}</p>
      <dl className="quick"><div><dt>{m.seat === 'Mayor' ? 'Mayor since' : 'On council since'}</dt><dd>{t.since}</dd></div><div><dt>This term ends</dt><dd>{t.ends}</dd></div></dl>
      {isUp(m) && <p className="tell"><Link href={`/elections#${slug(m.city)}`}>This seat is on the ballot {UP[m.city]!.on.day.replace(/^\w+, /, '')}</Link></p>}
      <h2>{joined ? 'Newest votes since joining' : 'Five key votes'}</h2>
      <ul className="all-votes big">{stands.map((s) => <li key={s.vote.id}><Link href={`/decisions/${s.vote.id}`}>{s.title}</Link> <b className={s.word === 'Yes' ? 'yes' : s.word === 'No' ? 'no' : 'none'}>{s.word}</b></li>)}</ul>
      <details><summary>Voting summary</summary>
        <dl className="usual">
          <div><dt>Went their way</dt><dd>{facts.won}</dd></div>
          {(['abstain', 'recused'] as const).map((p) => { const n = votes.filter((v) => v.votes[id] === p && !standIn(v, id)).length; return n > 0 && <div key={p}><dt>{p === 'abstain' ? 'Abstained' : 'Recused'}</dt><dd>{n} {n === 1 ? 'time' : 'times'}</dd></div> })}
          <div><dt>Votes most like</dt><dd>{facts.most}</dd></div>
          <div><dt>Votes least like</dt><dd>{facts.least}</dd></div>
          {facts.best && <div><dt>Went their way most on</dt><dd>{facts.best}</dd></div>}
          {facts.worst && <div><dt>Went their way least on</dt><dd>{facts.worst}</dd></div>}
        </dl>
        <p className="tell">This is a count of who said yes, who said no and who sat it out. If nobody said no, it’s not here. {ONLY_CAST}</p>
      </details>
      <details><summary>Term limits</summary><p className="tell">{t.note}{t.unsure && <> Know for sure? <Link href="/report">Send a correction</Link>.</>}</p></details>
      <h2>Every vote on file</h2>
      {subjects.map((s) => { const of = votes.filter((v) => (v.topic ?? 'Other') === s); const early = of.filter((v) => beforeJoining(v, id)).length; return <details key={s}><summary>{s} ({early ? `${of.length - early}, plus ${early} before joining` : of.length})</summary><ul className="entries">{of.map((v) => <MemberVote key={v.id} vote={v} id={id} />)}</ul></details> })}
      <ul className="doors">
        <li><Link href={`/together#${slug(id)}`}><span>Compare with other members<small>How often they vote the same way</small></span></Link></li>
        <li className="own"><Link href={`/members/${slug(after.id)}`}><span>Next: {called(after.id)}<small>{seatLabel(after)}</small></span></Link></li>
        <li><Link onClick={() => setCity(m.city)} href={councilPath(m.city)}><span>Pick someone else</span></Link></li>
        {id !== member && districtNumber(m) > 0 && <li><button onClick={() => { setMember(id); window.scrollTo(0, 0) }}><span>This is my district<small>Save {called(id)} as my council member</small></span></button></li>}
      </ul>
      <p className="whole"><a href="#full">See everything on one page</a></p>
    </div>
  )
}
