import Link from 'next/link'
import { CityName } from './CityName'
import { byCity, byOne, called, meetings, membersOf, outvoted, sharedVotes, slug, tiesOnly, type City } from '../lib/council'

/** Plain counts for one council. Every figure is worked out from the roll calls, with the number behind it. */
export function Pattern({ city }: { city: City }) {
  const votes = byCity(city), members = membersOf(city), mayor = members[0]
  const pairs = members.flatMap((m, i) => members.slice(i + 1).map((n) => ({ m, n, ...sharedVotes(m.id, n.id, votes) }))).filter((p) => p.shared >= 10)
  const rate = (p: { same: number; shared: number }) => p.same / p.shared
  const best = Math.max(...pairs.map(rate)), worst = Math.min(...pairs.map(rate))
  const at = (r: number) => pairs.filter((p) => rate(p) === r).sort((a, b) => b.shared - a.shared)
  const against = members.map((m) => ({ m, n: outvoted(m.id).lost, of: outvoted(m.id).of })).sort((a, b) => b.n - a.n)
  const heavy = against.filter((x) => x.of >= 10 && !tiesOnly(x.m)), top = Math.max(...heavy.map((x) => x.n / x.of)), losing = heavy.filter((x) => x.n / x.of === top)
  const boss = against.find((x) => x.m.id === mayor.id)!
  const one = votes.filter((v) => byOne(v)).length
  const Name = ({ id }: { id: string }) => <Link href={`/members/${slug(id)}`}>{called(id)}</Link>
  const Pairs = ({ of }: { of: typeof pairs }) => <>{of.map((p) => <span key={p.m.id + p.n.id} className="line"><Name id={p.m.id} /> and <Name id={p.n.id} /> cast the same vote <b>{p.same} of {p.shared}</b> times.</span>)}</>
  return (
    <div className="panel pattern">
      <h3><CityName city={city} /></h3>
      <dl>
        <div><dt>Vote alike most often</dt><dd><Pairs of={at(best)} /></dd></div>
        <div><dt>Vote alike least often</dt><dd><Pairs of={at(worst)} /></dd></div>
        <div><dt>Result differed from their vote most often</dt><dd>{losing.map((x) => <span key={x.m.id} className="line"><Name id={x.m.id} />, on <b>{x.n} of {x.of}</b> votes, or {Math.round(top * 100)}%.</span>)}</dd></div>
        <div><dt>The mayor</dt><dd>{tiesOnly(mayor) ? <><Name id={mayor.id} /> votes only to break ties, <b>{boss.of}</b> so far.</> : <><Name id={mayor.id} /> voted differently from the result on <b>{boss.n} of {boss.of}</b>.</>}</dd></div>
        <div><dt>Decided by one vote</dt><dd><b>{one} of {votes.length}</b>. {city === 'San Antonio' || city === 'Austin' ? 'It takes six yes votes to pass. These got just enough, or fell short with five, sometimes because others abstained.' : 'One vote the other way would have changed the result.'}{tiesOnly(mayor) && ' Votes where a switch would only have made a tie are not counted, because the mayor breaks ties.'}</dd></div>
      </dl>
      <p className="note">From {votes.length} votes with at least one yes and one no, at {meetings(votes)} meetings. Pairs need at least 10 votes in common, and members need at least 10 votes.</p>
    </div>
  )
}
