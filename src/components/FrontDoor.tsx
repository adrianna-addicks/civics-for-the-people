import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState } from 'react'
import { CITIES, cityClass, type City } from '../lib/council'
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

/** Pick a city, then find your council member. On a computer the cities are buttons, on a phone they are a list. */
export function FindMember({ phone, children }: { phone?: boolean; children?: React.ReactNode }) {
  const router = useRouter(), { city, setCity } = usePlace()
  const [picked, setPicked] = useState<City | null>(null)
  const now = picked ?? city ?? CITIES[0]
  const go = () => { setCity(now); router.push('/districts') }
  return (
    <section className="finder" aria-labelledby={phone ? 'find-phone' : 'find'}>
      <h2 id={phone ? 'find-phone' : 'find'}>Find your council member</h2>
      <p>Your council member works for you. Start with where you live.</p>
      {phone
        ? <label className={cityClass(now)}><span>Your city</span><select value={now} onChange={(e) => { setPicked(e.target.value as City); setCity(e.target.value as City) }}>{CITIES.map((c) => <option key={c}>{c}</option>)}</select></label>
        : <div className="chips" role="group" aria-label="Your city">{CITIES.map((c) => <button key={c} className={cityClass(c)} aria-pressed={c === now} onClick={() => setPicked(c)}>{c}</button>)}</div>}
      <div className="finder-go"><button className="find" onClick={go}>Find my council member</button>{children}</div>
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
        <li><span><b>Pick your city.</b> There are {CITIES.length}.</span></li>
        <li><span><b>Find your council member.</b> See their votes.</span></li>
        <li><span><b>Look around.</b> Rent, bills, salaries and more.</span></li>
      </ol>
    </section>
  )
}
