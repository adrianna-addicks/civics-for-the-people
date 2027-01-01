import { useState } from 'react'
import { CityTop } from '../components/CityTop'
import { Layout } from '../components/Layout'
import { Sources } from '../components/Sources'
import { BOARD_MAP, BOARD_SOURCES, BOARD_VOTES, COLLEGE_TAX, FIND_DISTRICT, KINDS, OPEN, READ, SCHOOLS, SCORECARD, TAX_SOURCES, TRUSTEES, TUITION, TUITION_SOURCES, type BoardVote, type Kind, type School } from '../lib/colleges'
import { CITIES, cityClass, formatDate, slug, type City } from '../lib/council'
import { HAS_COLLEGES } from '../lib/links'
import { usePlace } from '../lib/place'
import { money, setAddress, stat, useAddress, useNarrow, value } from '../lib/stats'

const n = (x: number) => x.toLocaleString('en-US')
const bill = (cents: number, home: number) => (cents * home) / 10000
const WORDS = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine']

function Board() {
  const [on, setOn] = useState<number | null>(null), { box, districts } = BOARD_MAP
  const pick = (d: number) => setOn(on === d ? null : d), who = TRUSTEES.find((t) => t.d === on), narrow = useNarrow(760)
  return (
    <section aria-labelledby="board">
      <h2 id="board">Who’s on the Alamo Colleges board</h2>
      <p className="xc-about">The board has nine seats, one for each district in Bexar County. Terms are six years. Tap a district to find who holds it. <a href={FIND_DISTRICT} target="_blank" rel="noreferrer">Look up your district by address</a></p>
      <div className="precinct-in board-in">
        <div className="board-map"><svg viewBox={`-4 -4 ${box[0] + 8} ${box[1] + 8}`} role="group" aria-label="Alamo Colleges trustee districts">
          <defs><pattern id="nobody" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#fff" /><rect width="3" height="9" fill="#b5afc2" /></pattern></defs>
          {districts.map((p, i) => { const t = TRUSTEES[i]; return (
            <g key={t.d} className={`${t.open ? 'nobody' : ''}${on === t.d ? ' on' : ''}`} role="button" tabIndex={0} aria-pressed={on === t.d} aria-label={`District ${t.d}: ${t.open ? 'open seat' : t.name}`} onClick={() => pick(t.d)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(t.d) } }}><path d={p.shape} /></g>) })}
          {districts.map((p, i) => <text key={i} x={p.x} y={p.y + 6} aria-hidden="true">{i + 1}</text>)}
        </svg>
          <p className="picked-d" aria-live="polite">{who ? <><b>District {who.d}: {who.open ? 'open seat' : who.name}.</b> {narrow ? `${who.open ?? `${who.before} Term ends ${who.ends}.`}` : who.open ? 'Nobody holds it right now.' : `Term ends ${who.ends}.`}</> : OPEN > 0 ? 'Striped districts have an open seat.' : ''}</p></div>
        <details className="all-nine" open={!narrow}><summary>See all nine seats</summary><ul className="trustees">{TRUSTEES.map((t) => (
          <li key={t.d} className={`${t.open ? 'nobody' : ''}${on === t.d ? ' on' : ''}`}>
            <span className="n" aria-hidden="true">{t.d}</span>
            <div>
              <h3><span className="sr">District {t.d}: </span>{t.open ? 'Open seat' : t.name}{t.role && <> <small>{t.role}</small></>}</h3>
              <p>{t.open ?? t.before}</p>
              <p className="small">{t.since ? `Since ${t.since}. Term ends ${t.ends}.` : `The term runs to ${t.ends}.`} <a href={t.source.url} target="_blank" rel="noreferrer">{t.source.label}</a></p>
            </div>
          </li>))}</ul></details>
      </div>
      <p className="note"><b>Next regular election: May 2028</b>, for Districts 1, 2 and 3. If only one person files for a seat, there’s no vote. That happened with Districts 5 and 7 in 2024, and Districts 4 and 8 in 2026.</p>
      <p className="note">There’s also a student trustee, David Bermejo, for 2026–27. He isn’t listed in the board’s roll calls.</p>
      <Sources items={BOARD_SOURCES} />
    </section>
  )
}

function Cost() {
  const [home, setHome] = useState(300000), city = value(stat('tax')!, 'San Antonio', home)!, now = bill(COLLEGE_TAX.now, home), before = bill(COLLEGE_TAX.before, home)
  const rows: [string, number, string][] = [['College tax now', now, 'now'], ['College tax last year', before, ''], ['City of San Antonio tax now', city, '']]
  return (
    <section aria-labelledby="tax">
      <h2 id="tax">What it costs you</h2>
      <p className="xc-about">If you own a home in Bexar County, part of your property tax goes to Alamo Colleges, even if you never take a class. The rate went up in September 2026, from {COLLEGE_TAX.before} cents to {COLLEGE_TAX.now} cents per $100.</p>
      <div className="yours"><label htmlFor="home">Taxable value of the home</label><input id="home" type="range" min={50000} max={600000} step={5000} value={home} onChange={(e) => setHome(Number(e.target.value))} /><output htmlFor="home">{money(home)}</output></div>
      <ul className="tax-bars" aria-live="polite">{rows.map(([name, x, k]) => <li key={name} className={k}><span>{name}</span><span className="vote-bar" aria-hidden="true"><i style={{ width: `${(x / city) * 100}%` }} /></span><b>{money(Math.round(x))} a year</b></li>)}</ul>
      <p className="note">At this value, the college tax is {money(Math.round(now) - Math.round(before))} more than last year. County and school taxes are separate. A rate above {COLLEGE_TAX.election} cents would have needed an election.</p>
      <Sources items={TAX_SOURCES} />
    </section>
  )
}

function Votes() {
  return (
    <section aria-labelledby="votes">
      <h2 id="votes">Big votes by the board</h2>
      <p className="xc-about">These are here because of the money, not because anyone voted no. This site read the minutes of 40 board meetings from January 2024 to September 2026 and didn’t find a no vote in any of them. Some minutes only say an item was approved.</p>
      <ul className="asked-list">{BOARD_VOTES.map((v) => <Card key={v.on} v={v} />)}</ul>
    </section>
  )
}
function Card({ v }: { v: BoardVote }) {
  const p = v.public, pct = p ? (p.yes / (p.yes + p.no)) * 100 : 0
  return (
    <li className="asked">
      <h3>{v.title}</h3>
      <p className="when-on">{formatDate(v.on)}</p>
      <p>{v.about}</p>
      <div className={p ? 'ask-sides' : ''}>
        <div><p className="who-said">The board voted</p>{v.yes !== undefined
          ? <><span className="seat-row" aria-hidden="true">{Array.from({ length: v.yes }, (_, i) => <i key={i} className="yes" />)}</span><p className="said"><b>{v.yes} yes, {v.no} no</b>{v.note && <small>{v.note}</small>}</p></>
          : <p className="all-yes">Everyone there voted yes.<small>The minutes don’t give a count.</small></p>}</div>
        {p && <div><p className="who-said">Then people voted</p><span className="vote-bar" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span><p className="said"><b>{Math.round(pct)}% yes</b><small>{n(p.yes)} yes, {n(p.no)} no. {formatDate(p.on)}</small></p></div>}
      </div>
      <Sources items={v.sources} />
    </li>
  )
}

const COLS: [keyof School, string, (x: number) => string][] = [['students', 'Undergraduates', n], ['cost', 'Cost a year after aid', money], ['finish', 'Graduate within 8 years', (x) => `${x}%`], ['pay', 'Pay 4 years after graduating', money]]
function Rows({ list }: { list: School[] }) {
  return (
    <ul className="schools">
      <li className="head" aria-hidden="true"><span>College</span>{COLS.map(([k, name]) => <span key={k}>{name}</span>)}</li>
      {list.map((x) => <li key={x.id}><h4><a href={SCORECARD(x)} target="_blank" rel="noreferrer">{x.name}</a></h4>{COLS.map(([k, name, say]) => { const y = x[k] as number | null; return <p key={k} className={y === null ? 'none' : ''}><span>{name}</span><b>{y === null ? 'Not listed' : say(y)}</b></p> })}</li>)}
    </ul>
  )
}
/** Schools the government lists with no undergraduate numbers of their own. */
const bare = (x: School) => x.students === null
function Every() {
  const [kind, setKind] = useState<Kind>('community'), now = KINDS.find((k) => k.kind === kind)!, names = SCHOOLS.filter((x) => bare(x) && x.kind === kind).map((x) => x.name)
  return (
    <section aria-labelledby="every">
      <h2 id="every">Every college in town</h2>
      <p className="xc-about">Pick a kind to see who picks its board. Biggest school first. The numbers are for undergraduates and come from the U.S. Department of Education. Tap a name to see its page there.</p>
      <div className="picks" role="group" aria-label="Kind of college">{KINDS.map((k) => <button key={k.kind} type="button" aria-pressed={k.kind === kind} onClick={() => setKind(k.kind)}>{k.name}</button>)}</div>
      <div className="school-kind" aria-live="polite">
        <h3>{now.name}</h3><p>{now.who}</p>
        <Rows list={SCHOOLS.filter((x) => x.kind === kind && !bare(x))} />
        {kind === 'community' && <p className="note">Northeast Lakeview is in Universal City, just outside San Antonio.</p>}
        {kind === 'state' && <p className="note">UTSA and UT Health San Antonio became one school, UT San Antonio, on September 1, 2025. The government still lists them apart.</p>}
        {names.length > 0 && <p className="note">Also in town, but without undergraduate numbers: {names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0]}.</p>}
        {now.sources.length > 0 && <Sources items={now.sources} />}
      </div>
      <details className="how-pct"><summary>What these numbers mean</summary>
        <p><b>Cost a year after aid</b> is what students pay on average after grants and scholarships. At state schools it’s the cost for Texans.</p>
        <p><b>Graduate within 8 years</b> is out of everyone who started there. People who transfer somewhere else first don’t count as graduating, and plenty of community college students transfer.</p>
        <p><b>Pay</b> is the middle graduate four years later. Half make more, half make less. It only counts people who got federal aid.</p>
        <p>The schools teach different things, so this isn’t a ranking. Read on {formatDate(READ)}.</p>
        <Sources items={[{ label: 'College Scorecard', url: 'https://collegescorecard.ed.gov/' }]} />
      </details>
    </section>
  )
}

/** Who runs the colleges, what they cost and who graduates. San Antonio is the first city. */
export default function Colleges() {
  const { city: own, setCity } = usePlace(), city = own ?? 'San Antonio', here = HAS_COLLEGES.includes(city)
  useAddress((h) => { const c = CITIES.find((x) => slug(x) === h); if (c) setCity(c) })
  const choose = (c: City) => { setCity(c); setAddress(slug(c)) }
  return (
    <Layout title="Colleges" path="/colleges" className="xc elections ballot colleges" description="Who runs San Antonio’s colleges, what they cost you in taxes and tuition, and how many students graduate.">
      <CityTop city={city} title={`${city} colleges`} onPick={choose}>
        {here ? <>
          <p className="xc-about"><b>You elect the board that runs Alamo Colleges.</b> It sets a property tax and the tuition for five community colleges. {WORDS[OPEN]} of its nine seats are empty right now.</p>
          <dl className="facts dates">
            <div><dt>College tax a year on a $300,000 home</dt><dd>{money(Math.round(bill(COLLEGE_TAX.now, 300000)))}</dd></div>
            <div><dt>A year of tuition and fees if you live in Bexar County</dt><dd>{money(TUITION[0].year)}</dd></div>
            <div><dt>Next regular board election</dt><dd>May 2028</dd></div>
          </dl>
        </> : <><p className="xc-about"><b>{city}’s colleges aren’t here yet.</b> San Antonio is the first city.</p><p><button type="button" className="show-rest" onClick={() => choose('San Antonio')}>See San Antonio’s colleges</button></p></>}
      </CityTop>
      {here && <div className={`college-page ${cityClass(city)}`}>
        <Board /><Cost />
        <section aria-labelledby="tuition">
          <h2 id="tuition">What it costs a student</h2>
          <p className="xc-about">This is for any of the five Alamo Colleges. Where you live changes the price. Textbooks are included.</p>
          <ul className="tuition">{TUITION.map((t) => <li key={t.who}><h3>{t.who}</h3><p><b>{money(t.year)}</b> for a year of full-time classes</p><p className="small">${t.hour} a credit hour, plus fees</p></li>)}</ul>
          <p className="note">A year here is 15 credit hours in the fall and 15 in the spring. Some programs, like nursing and welding, charge more. This is before any financial aid.</p>
          <Sources items={TUITION_SOURCES} />
        </section>
        <Votes /><Every />
      </div>}
    </Layout>
  )
}
