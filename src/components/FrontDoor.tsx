import Link from 'next/link'
import { CITIES, cityClass, cityPath } from '../lib/council'
import { usePlace } from '../lib/place'

/** The four things a member can do on a vote. The first two open who voted how, the others open what the words mean. */
export function Signs() {
  return (
    <p className="signs">
      <Link href="/who-voted"><span className="say yes">Voted yes.</span></Link> <Link href="/who-voted"><span className="say no">Voted no.</span></Link>{' '}
      <Link href="/method#words"><span className="say abstained">Abstained.</span></Link> <Link href="/method#words"><span className="say recused">Recused.</span></Link>
    </p>
  )
}

/** The first thing to do on the front page. Each city opens its own page. */
export function PickFirst({ phone, children }: { phone?: boolean; children?: React.ReactNode }) {
  const { setCity } = usePlace(), id = phone ? 'pick-phone' : 'pick'
  return (
    <section className="finder" aria-labelledby={id}>
      <h2 id={id}>Pick a city</h2>
      <ul className="chips">{CITIES.map((c) => <li key={c}><Link href={cityPath(c)} className={cityClass(c)} onClick={() => setCity(c)}>{c}</Link></li>)}</ul>
      {children && <div className="finder-go">{children}</div>}
    </section>
  )
}

/** Three steps, right under the headline. */
export function HowTo({ phone }: { phone?: boolean }) {
  const id = phone ? 'how-phone' : 'how'
  return (
    <section className="how-to" aria-labelledby={id}>
      <h2 id={id}>How to use this site</h2>
      <ol>
        <li><span><b>Pick a city.</b> There are {CITIES.length}.</span></li>
        <li><span><b>Meet your council.</b> See how they voted.</span></li>
        <li><span><b>Look around.</b> Rent, bills, salaries and more.</span></li>
      </ol>
    </section>
  )
}
