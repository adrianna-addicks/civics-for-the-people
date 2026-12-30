import Link from 'next/link'
import { CITIES, type City } from '../lib/council'
import { KINDS, money, onWhat, votedPath, votesOn, type Entry, type Kind, type Stat } from '../lib/stats'

/** The big underlined words in a headline. They are a normal menu, so phones open their own list. */
export function BigPick({ label, shown, value, onPick, children }: { label: string; shown: string; value: string; onPick: (v: string) => void; children: React.ReactNode }) {
  return <label className="big-pick"><span aria-hidden="true">{shown}</span><select aria-label={label} value={value} onChange={(e) => onPick(e.target.value)}>{children}</select></label>
}

/** The two views of the same numbers. */
export function CompareTabs({ at }: { at: 'all' | 'two' }) {
  return <nav className="xc-views" aria-label="Ways to compare"><Link href="/compare" aria-current={at === 'all' ? 'page' : undefined}>All {CITIES.length} cities</Link><Link href="/compare/two" aria-current={at === 'two' ? 'page' : undefined}>Two cities side by side</Link></nav>
}

export function Kinds({ now, onPick }: { now: Kind; onPick: (k: Kind) => void }) {
  return <div className="kinds-row" role="group" aria-label="Kinds of numbers">{KINDS.map((k) => <button key={k} type="button" aria-pressed={k === now} onClick={() => onPick(k)}>{k}</button>)}</div>
}

/** Where a number came from. */
export function From({ entry }: { entry: Entry }) {
  return entry.source ? <p className="from">From: <a href={entry.url} target="_blank" rel="noreferrer">{entry.source}</a></p> : null
}

/** The council votes behind a number. Only on things council has a say in, never on rent, income or who lives there. */
export function VotesBehind({ stat, city, name }: { stat: Stat; city: City; name?: boolean }) {
  const count = stat.votes ? votesOn(city, stat.votes).length : 0
  return count ? <Link className="go-votes" href={votedPath(city, stat.votes)}>See {name ? `${city}’s ` : ''}{count} vote{count > 1 ? 's' : ''} on {onWhat(stat.votes)}</Link> : null
}

export function HomeValue({ home, onHome, onDrag, children }: { home: number; onHome: (n: number) => void; onDrag?: (on: boolean) => void; children?: React.ReactNode }) {
  return <div className="yours"><label htmlFor="home">Taxable value of the home</label><input id="home" type="range" min={50000} max={500000} step={5000} value={home} onChange={(e) => onHome(Number(e.target.value))} onPointerDown={() => onDrag?.(true)} onPointerUp={() => onDrag?.(false)} onPointerCancel={() => onDrag?.(false)} /><output htmlFor="home">{money(home)}</output>{children}</div>
}
