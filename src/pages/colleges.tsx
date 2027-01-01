import { useState } from 'react'
import { CityTop } from '../components/CityTop'
import { Layout } from '../components/Layout'
import { Sources } from '../components/Sources'
import { Universities } from '../components/Universities'
import { COLLEGES, KINDS, SCORECARD, type BoardVote, type College, type Kind, type School, type Trustee } from '../lib/colleges'
import { CITIES, cityClass, formatDate, slug, type City } from '../lib/council'
import { usePlace } from '../lib/place'
import { money, setAddress, stat, useAddress, useNarrow, value } from '../lib/stats'

const n = (x: number) => x.toLocaleString('en-US')
const bill = (cents: number, home: number) => (cents * home) / 10000
const WORDS = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
const HERE = Object.keys(COLLEGES).sort() as City[]

function Board({ c }: { c: College }) {
  const [on, setOn] = useState<number | null>(null), { trustees, map, find, next } = c.board, unit = c.board.unit ?? (map ? 'District' : 'Place'), where = (t: Trustee) => t.seat ?? `${unit} ${t.d}`, wide = trustees.filter((t) => t.seat), some = trustees.some((t) => t.open)
  const pick = (d: number) => setOn(on === d ? null : d), who = trustees.find((t) => t.d === on), narrow = useNarrow(760)
  const years = Array.from(new Set(trustees.map((t) => t.ends))).sort((a, b) => a.slice(-4).localeCompare(b.slice(-4)))
  const seat = (t: Trustee) => ({ 'aria-pressed': on === t.d, 'aria-label': `${where(t)}: ${t.open ? 'open seat' : t.name}`, onClick: () => pick(t.d) })
  return (
    <section aria-labelledby="board">
      <h2 id="board">Who’s on the {c.name} board</h2>
      <p className="xc-about">{c.board.about}{find && <> <a href={find.url} target="_blank" rel="noreferrer">{find.label}</a></>}</p>
      <div className={`precinct-in board-in${map && map.box[0] > map.box[1] * 1.4 ? ' wide' : ''}`}>
        <div className="board-map">{map ? <svg viewBox={`-4 -4 ${map.box[0] + 8} ${map.box[1] + 8}`} role="group" aria-label={`${c.name} trustee districts`}>
          <defs><pattern id="nobody" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#fff" /><rect width="3" height="9" fill="#b5afc2" /></pattern></defs>
          {map.districts.map((p, i) => { const t = trustees[i]; return (
            <g key={t.d} className={`${t.open ? 'nobody' : ''}${on === t.d ? ' on' : ''}`} role="button" tabIndex={0} {...seat(t)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(t.d) } }}><path d={p.shape} /></g>) })}
          {map.districts.map((p, i) => <text key={i} x={p.x} y={p.y + 6} aria-hidden="true">{i + 1}</text>)}
        </svg> : <div className="seat-years">{years.map((y) => <div key={y}><h3>Up in {y}</h3><p>{trustees.filter((t) => t.ends === y).map((t) => <button key={t.d} type="button" {...seat(t)}>{t.d}</button>)}</p></div>)}</div>}
          {map && wide.length > 0 && <div className="wide-seats"><h3>Everybody votes on these</h3><p className="picks">{wide.map((t) => <button key={t.d} type="button" {...seat(t)}>{t.name}</button>)}</p></div>}
          <p className="picked-d" aria-live="polite">{who ? <><b>{where(who)}: {who.open ? 'open seat' : who.name}.</b> {narrow ? who.open ?? `${who.before ? `${who.before} ` : ''}Term ends ${who.ends}.` : who.open ? 'Nobody holds it right now.' : `Term ends ${who.ends}.`}{who.area && ` Covers ${who.area}`}</> : some ? 'Striped districts have an open seat.' : `Tap a ${unit.toLowerCase()} to see who it is.`}</p></div>
        <details className="all-nine" open={!narrow}><summary>See all {WORDS[trustees.length]} seats</summary><ul className="trustees">{trustees.map((t) => (
          <li key={t.d} className={`${t.open ? 'nobody' : ''}${on === t.d ? ' on' : ''}`}>
            <span className={`n${t.seat ? ' all' : ''}`} aria-hidden="true">{t.seat ? 'All' : t.d}</span>
            <div>
              <h3><span className="sr">{where(t)}: </span>{t.open ? 'Open seat' : t.name}{t.role && <> <small>{t.role}</small></>}</h3>
              <p>{t.open ?? t.before ?? t.area}</p>
              <p className="small">{t.since ? `Since ${t.since}. Term ends ${t.ends}.` : `The term runs to ${t.ends}.`} <a href={t.source.url} target="_blank" rel="noreferrer">{t.source.label}</a></p>
            </div>
          </li>))}</ul></details>
      </div>
      <p className="note"><b>Next regular election: {next[0]}</b>, {next[1]}</p>
      {c.board.notes.map((x) => <p key={x} className="note">{x}</p>)}
      <Sources items={c.board.sources} />
    </section>
  )
}

function Cost({ c, city }: { c: College; city: City }) {
  const [home, setHome] = useState(300000), { tax } = c, town = value(stat('tax')!, city, home)!, now = bill(tax.now, home), before = bill(tax.before, home), more = Math.round(now) - Math.round(before)
  const rows: [string, number, string][] = [['College tax now', now, 'now'], ['College tax last year', before, ''], [`City of ${city} tax now`, town, '']]
  return (
    <section aria-labelledby="tax">
      <h2 id="tax">What it costs you</h2>
      <p className="xc-about">{tax.about}</p>
      <div className="yours"><label htmlFor="home">Taxable value of the home</label><input id="home" type="range" min={50000} max={600000} step={5000} value={home} onChange={(e) => setHome(Number(e.target.value))} /><output htmlFor="home">{money(home)}</output></div>
      <ul className="tax-bars" aria-live="polite">{rows.map(([name, x, k]) => <li key={name} className={k}><span>{name}</span><span className="vote-bar" aria-hidden="true"><i style={{ width: `${(x / town) * 100}%` }} /></span><b>{money(Math.round(x))} a year</b></li>)}</ul>
      <p className="note">At this value, the college tax is {more ? `${money(Math.abs(more))} ${more > 0 ? 'more' : 'less'} than` : 'about the same as'} last year. County and school taxes are separate. {tax.note}</p>
      <Sources items={tax.sources} />
    </section>
  )
}

function Votes({ c }: { c: College }) {
  return (
    <section aria-labelledby="votes">
      <h2 id="votes">Big votes by the board</h2>
      <p className="xc-about">{c.votes.about}</p>
      <ul className="asked-list">{c.votes.list.map((v) => <Card key={v.title} v={v} />)}</ul>
    </section>
  )
}
function Count({ yes, no, abstain = 0, note }: { yes: number; no: number; abstain?: number; note?: string }) {
  const kinds = [...Array(yes).fill('yes'), ...Array(no).fill('no'), ...Array(abstain).fill('abstain')]
  return <><span className="seat-row" aria-hidden="true">{kinds.map((k, i) => <i key={i} className={k} />)}</span><p className="said"><b>{yes} yes, {no} no{abstain > 0 && `, ${abstain} abstained`}</b>{note && <small>{note}</small>}</p></>
}
function Card({ v }: { v: BoardVote }) {
  const p = v.public, pct = p ? (p.yes / (p.yes + p.no)) * 100 : 0, [big, small] = v.uncounted ?? ['Everyone there voted yes.', 'The minutes don’t give a count.']
  return (
    <li className="asked">
      <h3>{v.title}</h3>
      <p className="when-on">{v.when ?? formatDate(v.on)}</p>
      <p>{v.about}</p>
      <div className={p || v.rounds ? 'ask-sides' : ''}>
        {v.rounds ? v.rounds.map((x) => <div key={x.name}><p className="who-said">{x.name}</p><Count {...x} /></div>)
          : <div><p className="who-said">The board voted</p>{v.yes !== undefined ? <Count yes={v.yes} no={v.no ?? 0} abstain={v.abstain} note={v.note} /> : <p className="all-yes">{big}<small>{small}</small></p>}</div>}
        {p && <div><p className="who-said">{p.who ?? 'Then people voted'}</p><span className="vote-bar" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span><p className="said"><b>{Math.round(pct)}% yes</b><small>{n(p.yes)} yes, {n(p.no)} no. {formatDate(p.on)}</small></p></div>}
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
function Every({ c, city }: { c: College; city: City }) {
  const [kind, setKind] = useState<Kind>('community'), now = KINDS.find((k) => k.kind === kind)!, list = c.schools.filter((x) => x.kind === kind), names = list.filter(bare).map((x) => x.name)
  return (
    <section aria-labelledby="every">
      <h2 id="every">Every college in town</h2>
      <p className="xc-about">Pick a kind to see who picks its board. Biggest school first. The numbers are for undergraduates and come from the U.S. Department of Education. Tap a name to see its page there.</p>
      <div className="picks" role="group" aria-label="Kind of college">{KINDS.map((k) => <button key={k.kind} type="button" aria-pressed={k.kind === kind} onClick={() => setKind(k.kind)}>{k.name}</button>)}</div>
      <div className="school-kind" aria-live="polite">
        <h3>{now.name}</h3><p>{now.who || c.who}</p>
        {list.length ? <Rows list={list.filter((x) => !bare(x))} /> : <p className="note">The government doesn’t list any in {city}.</p>}
        {c.kinds[kind] && <p className="note">{c.kinds[kind]}</p>}
        {names.length > 0 && <p className="note">Also in town, but without undergraduate numbers: {names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0]}.</p>}
        {now.sources.length > 0 && <Sources items={now.sources} />}
      </div>
      <details className="how-pct"><summary>What these numbers mean</summary>
        <p><b>Cost a year after aid</b> is what students pay on average after grants and scholarships. At state schools it’s the cost for Texans.</p>
        <p><b>Graduate within 8 years</b> is out of everyone who started there. People who transfer somewhere else first don’t count as graduating, and plenty of community college students transfer.</p>
        <p><b>Pay</b> is the middle graduate four years later. Half make more, half make less. It only counts people who got federal aid.</p>
        <p>The schools teach different things, so this isn’t a ranking. Read on {formatDate(c.read)}.</p>
        <Sources items={[{ label: 'College Scorecard', url: 'https://collegescorecard.ed.gov/' }]} />
      </details>
    </section>
  )
}

type Part = 'board' | 'universities' | 'every'
const PARTS: Part[] = ['board', 'universities', 'every']

/** Who runs the colleges and universities, what they cost and who graduates. Three parts, one on the screen at a time. The address remembers which one: #austin/universities. */
export default function Colleges() {
  const { city: own, setCity } = usePlace(), city = own ?? 'San Antonio', c = COLLEGES[city], [part, setPart] = useState<Part>('board')
  useAddress((h) => { const [a, b] = h.split('/'), x = CITIES.find((y) => slug(y) === a); if (x) setCity(x); setPart(PARTS.find((p) => p === b) ?? 'board') })
  const go = (x: City, p: Part) => { setCity(x); setPart(p); setAddress(p === 'board' ? slug(x) : `${slug(x)}/${p}`) }, choose = (x: City) => go(x, part)
  const doors: [Part, string, string][] = c ? [['board', c.name, 'The board you vote on, your tax, tuition and big votes'], ['universities', 'Universities', 'What they cost, who gets in and who runs them'], ['every', 'Every school in town', `All ${WORDS[c.schools.length] ?? c.schools.length} the government lists, side by side`]] : []
  return (
    <Layout title="Colleges and universities" path="/colleges" className="xc elections ballot colleges" description="Who runs your city’s colleges and universities, what they cost in taxes and tuition, and how many students graduate.">
      <CityTop city={city} title={`${city} colleges`} onPick={choose}>
        {c ? <>
          <div className="college-parts" role="group" aria-label="What to show">{doors.map(([p, name, says]) => <button key={p} type="button" aria-pressed={part === p} onClick={() => go(city, p)}><b>{name}</b><span>{says}</span></button>)}</div>
        </> : <><p className="xc-about"><b>{city}’s colleges aren’t here yet.</b> These cities are.</p><p className="picks">{HERE.map((x) => <button key={x} type="button" onClick={() => choose(x)}>{x}</button>)}</p></>}
      </CityTop>
      {c && <div key={city} className={`college-page ${cityClass(city)}`}>
        {part === 'board' && <>
          <section aria-label={c.name}>
            <p className="xc-about"><b>{c.lead[0]}</b> {c.lead[1]}</p>
            <dl className="facts dates">
              <div><dt>College tax a year on a $300,000 home</dt><dd>{money(Math.round(bill(c.tax.now, 300000)))}</dd></div>
              <div><dt>A year of tuition and fees if you live in {c.live}</dt><dd>{money(c.tuition.rows[0].year)}</dd></div>
              <div><dt>Next regular board election</dt><dd>{c.board.next[0]}</dd></div>
            </dl>
          </section>
          <Board c={c} /><Cost c={c} city={city} />
          <section aria-labelledby="tuition">
            <h2 id="tuition">What it costs a student</h2>
            <p className="xc-about">{c.tuition.about}</p>
            <ul className="tuition">{c.tuition.rows.map((t) => <li key={t.who}><h3>{t.who}</h3><p><b>{money(t.year)}</b> for a year of full-time classes</p><p className="small">{t.per}</p></li>)}</ul>
            <p className="note">A year here is 15 credit hours in the fall and 15 in the spring, before any financial aid.</p>
            {c.tuition.notes.map((x) => <p key={x} className="note">{x}</p>)}
            <Sources items={c.tuition.sources} />
          </section>
          <Votes c={c} />
        </>}
        {part === 'universities' && <Universities city={city} read={c.read} />}
        {part === 'every' && <Every c={c} city={city} />}
      </div>}
    </Layout>
  )
}
