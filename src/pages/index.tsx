import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, type MouseEvent } from 'react'
import { CityName } from '../components/CityName'
import { PhoneHome } from '../components/Phone'
import { Layout } from '../components/Layout'
import { PickCity } from '../components/PickCity'
import { PairCard } from '../components/PairCard'
import { byCity, called, CITIES, cityPath, data, outvoted, slug, tiesOnly, type Vote } from '../lib/council'
import { PAIRS, type Pair } from '../lib/links-between'

/** One of each kind. */
const pick = (a: string) => PAIRS.find((p) => p.a === a) as Pair
const FEATURED = [pick('au-2026-08-12-911fund'), pick('sa-2026-06-11-bondplan'), pick('sa-2026-10-29-dc')]

const MAYORS = data.officials.filter((o) => o.seat === 'Mayor' && !tiesOnly(o)).map((o) => ({ id: o.id, city: o.city, ...outvoted(o.id) })).filter((m) => m.of >= 10)

export default function Home() {
  const router = useRouter()
  // Links shared before December 26, 2026 pointed at sections of this page.
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return
    const vote = data.votes.find((v) => v.id === hash), member = data.officials.find((o) => `member-${slug(o.id)}` === hash)
    if (vote) router.replace(`/decisions/${vote.id}`)
    else if (member) router.replace(`/members/${slug(member.id)}`)
    else { const c = CITIES.find((x) => slug(x) === hash); if (c) router.replace(cityPath(c)) }
  }, [router])

  /** Opens one vote at random. Without scripts, the link goes to the full list. */
  const draw = (of: Vote[]) => router.push(`/decisions/${of[Math.floor(Math.random() * of.length)].id}`)
  const surprise = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    draw(data.votes)
  }

  return (
    <Layout title="Civics for the People" path="/" description="How city councils in San Antonio, Austin, Houston, Dallas, Fort Worth, El Paso, Laredo, McAllen, Brownsville, Midland and Odessa vote, who votes together, and how their decisions relate to each other." className="home" phone={<PhoneHome surprise={(c) => draw(c ? byCity(c) : data.votes)} />}>
      <div className="band cover">
        <p className="hey"><span>Oh, you just stumbled in?</span> <span>You’re here now.</span> <span>Might as well learn something.</span></p>
        <p className="what-is">See how your city council votes, and how your member voted.</p>
        <h1>Pick your city</h1>
        <PickCity />
      </div>

      <div className="band shout">
        <p className="yell"><Link href="/together"><span className="say yes">Voted yes.</span> <span className="say no">Voted no.</span></Link></p>
        <p className="yell sat"><Link href="/method#words"><span className="say abstained">Abstained.</span> <span className="say recused">Recused.</span></Link></p>
        <div className="cover-foot">
          <p>{data.votes.length} council votes from {CITIES.length} Texas cities. Look up who voted yes, who voted no, who sat it out, and what happened next.</p>
          <p className="aim">This is a sample, not the whole picture. The goal is to keep going back for past votes and show them in maps and charts, so you have another way to get informed.</p>
          <p className="go"><Link href="/decisions" className="primary" onClick={surprise}>Show a random vote</Link><Link href="/quiz">Take the quiz</Link></p>
        </div>
      </div>

      <section aria-labelledby="mayors" className="went">
        <h2 id="mayors">When it didn’t go the mayor’s way</h2>
        <p className="lede">How many times the mayor voted one way and it came out the other. For example, {called(MAYORS[0].id)} said yes or no on {MAYORS[0].of} votes here, and {MAYORS[0].lost} came out the other way.</p>
        <dl>{MAYORS.map((m) => <div key={m.id}><dt><CityName city={m.city} /> <Link href={`/members/${slug(m.id)}`}>{called(m.id)}</Link></dt><dd>{m.lost} of {m.of}<small> votes</small></dd></div>)}</dl>
        <p className="note">Votes a mayor missed or sat out aren’t counted. The cities cover different months and subjects, so this is not a ranking. El Paso’s mayor votes only to break a tie, and McAllen’s record rarely says how the mayor voted, so neither is listed.</p>
        <p><Link href="/power">What each mayor can and can’t do</Link></p>
        <p><Link href="/patterns">See which members vote alike</Link></p>
      </section>

      <section aria-labelledby="pairs">
        <h2 id="pairs">Related votes</h2>
        <p className="lede">Each box shows two votes by the same council on the same subject, and how the second one relates to the first.</p>
        <ul className="pairs">{FEATURED.map((p) => <PairCard key={p.a} pair={p} level="h3" />)}</ul>
        <p><Link href="/patterns">See all {PAIRS.length} pairs, and what happened after the vote</Link></p>
      </section>
    </Layout>
  )
}
