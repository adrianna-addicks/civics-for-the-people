import { useState } from 'react'
import { SCORECARD } from '../lib/colleges'
import { formatDate, type City } from '../lib/council'
import { money, useNarrow } from '../lib/stats'
import { SYSTEMS, universities, type SystemKey, type University } from '../lib/universities'
import { Sources } from './Sources'
import { VoteCard } from './VoteCard'

const n = (x: number) => x.toLocaleString('en-US'), or = (x: number | null, say: (x: number) => string) => (x === null ? 'Not listed' : say(x))
const COUNT = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine']
const yes = (x: number) => (x >= 99 ? 'Almost everybody' : `${x}%`)

const Row = ({ name, says }: { name: string; says: string }) => <div><dt>{name}</dt><dd>{says}</dd></div>
function Card({ u }: { u: University }) {
  const narrow = useNarrow(760), one = u.kind === 'private', finish = or(u.finish, (x) => `${x}%`)
  const all = <>
    <h4>Tuition and fees for a year, before aid</h4>
    <dl>{one ? <Row name="Everybody" says={or(u.texas, money)} /> : <><Row name="You live in Texas" says={or(u.texas, money)} /><Row name="You live outside Texas" says={or(u.outside, money)} /></>}</dl>
    <h4>What a year really costs, after aid</h4>
    <dl><Row name="Average student" says={or(u.cost, money)} /><Row name="Family makes under $30,000" says={or(u.low, money)} /><Row name="Family makes over $110,000" says={or(u.high, money)} /></dl>
    <h4>Students</h4>
    <dl><Row name="Get in, out of everyone who applies" says={yes(u.admit)} /><Row name="Undergraduates" says={or(u.students, n)} /><Row name="Graduate students" says={n(u.grads)} /><Row name="Graduate within 8 years" says={finish} /><Row name="Pay 4 years after graduating" says={or(u.pay, money)} /></dl>
  </>
  return (
    <li className="asked uni">
      <h3><a href={SCORECARD(u)} target="_blank" rel="noreferrer">{u.name}</a></h3>
      {u.board && <p className="when-on">{u.board === 'tsu' ? 'Has its own board' : `Run by the ${SYSTEMS[u.board].name}`}</p>}
      {narrow ? <><dl><Row name="A year after aid, average student" says={or(u.cost, money)} /><Row name="Get in, out of everyone who applies" says={yes(u.admit)} /><Row name="Graduate within 8 years" says={finish} /></dl><details><summary>See all the numbers</summary>{all}</details></> : all}
    </li>
  )
}

function Regents({ boards, city, on, setOn }: { boards: SystemKey[]; city: City; on: SystemKey; setOn: (k: SystemKey) => void }) {
  const b = SYSTEMS[on], years = Array.from(new Set(b.regents.map((r) => r.ends))), here = b.regents.filter((r) => r.from === city), past = (y: string) => y === 'May 2025'
  return (
    <section aria-labelledby="regents">
      <h2 id="regents">Who runs the state universities</h2>
      <p className="xc-about">You don’t vote for these boards. The governor picks the members, called regents, and the Texas Senate has to say yes. They choose who leads each university, set tuition, and since 2025, state law has them check which classes every student has to take.</p>
      {boards.length > 1 && <div className="picks" role="group" aria-label="Which board">{boards.map((k) => <button key={k} type="button" aria-pressed={k === on} onClick={() => setOn(k)}>{SYSTEMS[k].name}</button>)}</div>}
      <div className="regents" aria-live="polite">
        <h3 className="sr">{b.name}</h3>
        <p className="from-here"><b>{here.length ? `${COUNT[here.length]} of the nine seats ${here.length > 1 ? 'are' : 'is'} held by somebody from ${city}.` : `Nobody on this board is from ${city}.`}</b>{b.empty && ` ${b.empty}`}</p>
        <div className="terms">{years.map((y) => <div key={y}><h3>{past(y) ? 'Term ended' : 'Term ends'} {y}</h3><ul>{b.regents.filter((r) => r.ends === y).map((r) => <li key={r.name} className={r.from === city ? 'here' : ''}><b>{r.name}</b>{r.role && <small>{r.role}</small>}<p>{r.job}.</p><p>{r.from}</p></li>)}</ul></div>)}</div>
      </div>
      <p className="note">Terms are six years. There’s also a student regent, who can’t vote. Greg Abbott was governor when everyone here was picked. Gina Hinojosa becomes governor on January 19, 2027, and picks the next ones.</p>
      {b.notes.map((x) => <p key={x} className="note">{x}</p>)}
      <p className="note"><b>Want to go to a meeting?</b> <a href={b.meetings.url} target="_blank" rel="noreferrer">{b.meetings.label}</a></p>
      <Sources items={[...b.sources, { label: 'Texas Senate, Senate Bill 37', url: 'https://capitol.texas.gov/tlodocs/89R/analysis/html/SB00037F.HTM' }, { label: 'Dallas Morning News, who picked the regents', url: 'https://www.dallasnews.com/news/education/article/gina-hinojosa-texas-universities-regents-22513127.php' }, { label: 'FOX 7, Jan. 19 swearing-in', url: 'https://www.fox7austin.com/news/texas-inauguration-2027-schedule-events-announced-gina-hinojosa-vikki-goodwin-swearing-in' }]} />
    </section>
  )
}

/** The big votes by the board picked above: the ones about this city first, then the ones about every school. */
function RegentVotes({ boards, city, on, setOn }: { boards: SystemKey[]; city: City; on: SystemKey; setOn: (k: SystemKey) => void }) {
  const { name, votes } = SYSTEMS[on], narrow = useNarrow(760), ready = boards.filter((k) => SYSTEMS[k].votes)
  const pick = boards.length > 1 && <div className="picks" role="group" aria-label="Whose votes">{boards.map((k) => <button key={k} type="button" aria-pressed={k === on} onClick={() => setOn(k)}>{SYSTEMS[k].name}</button>)}</div>
  if (!votes) return (
    <section aria-labelledby="regent-votes">
      <h2 id="regent-votes">Big votes by this board</h2>{pick}
      <p className="xc-about" aria-live="polite">{name} votes aren’t here yet.{ready.length > 0 && ` The ${ready.map((k) => SYSTEMS[k].name).join(' and the ')}’s are.`}</p>
    </section>
  )
  const here = votes.list.filter((v) => v.cities?.includes(city)), every = votes.list.filter((v) => !v.cities)
  return (
    <section aria-labelledby="regent-votes">
      <h2 id="regent-votes">Big {name} votes about {city}</h2>{pick}
      <p className="xc-about">{votes.about}</p>
      <ul className="asked-list">{here.map((v) => <VoteCard key={v.title} v={v} />)}</ul>
      {every.length > 0 && <details key={on} className="every-vote" open={!narrow}><summary>Big votes about every {name.replace(' System', '')} school</summary>
        <ul className="asked-list">{every.map((v) => <VoteCard key={v.title} v={v} />)}</ul>
      </details>}
    </section>
  )
}

/** The universities part of a city's colleges page: what each one costs, who gets in, who finishes, and who sits on the state boards and what they voted on. */
export function Universities({ city, read }: { city: City; read: string }) {
  const t = universities(city), [on, setOn] = useState(t.boards[0]), board = { boards: t.boards, city, on, setOn }
  return <>
    <section aria-labelledby="state-unis">
      <h2 id="state-unis">State universities</h2>
      <p className="xc-about">The state pays for part of these. They don’t charge a property tax. You don’t vote on who runs them. Their names and their big votes are at the bottom of this page.</p>
      <ul className="asked-list unis">{t.state.map((u) => <Card key={u.id} u={u} />)}</ul>
      {t.also && <p className="note">{t.also}</p>}
    </section>
    <section aria-labelledby="private-unis">
      <h2 id="private-unis">Private universities</h2>
      {t.private.length ? <><p className="xc-about">These pick their own boards and aren’t paid for with a property tax. Look at the cost after aid, since few students pay the full price.</p><ul className="asked-list unis">{t.private.map((u) => <Card key={u.id} u={u} />)}</ul><p className="note">These are the ones with at least 500 undergraduates. Smaller ones are under “Every school in town.”</p></> : <p className="xc-about">The government doesn’t list any in {city}.</p>}
      <details className="how-pct"><summary>What these numbers mean</summary>
        <p><b>Tuition and fees</b> is the full price for a year. <b>What a year really costs</b> counts tuition, books, housing and food, minus grants and scholarships. At state schools it’s for Texans. That’s why it can be more than tuition.</p>
        <p><b>Graduate within 8 years</b> is out of everyone who started there. People who transfer somewhere else first don’t count as graduating.</p>
        <p><b>Pay</b> is the middle graduate four years later. It only counts people who got federal aid.</p>
        <p>These are the newest numbers the government has, and they can be a year or two old. Check the university’s own site for this year’s price. Read on {formatDate(read)}.</p>
        <Sources items={[{ label: 'College Scorecard', url: 'https://collegescorecard.ed.gov/' }]} />
      </details>
    </section>
    <Regents {...board} />
    <RegentVotes {...board} />
  </>
}
