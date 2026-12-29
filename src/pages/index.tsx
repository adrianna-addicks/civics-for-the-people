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

const MAYORS = data.officials.filter((o) => o.seat === 'Mayor' && !tiesOnly(o)).map((o) => ({ id: o.id, city: o.city, ...outvoted(o.id) }))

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
    <Layout title="Civics for the People" path="/" description="How city councils in San Antonio, Austin, Houston, Dallas, Fort Worth, El Paso, McAllen, Brownsville, Midland and Odessa vote, who votes together, and whether their decisions support or contradict each other." className="home" phone={<PhoneHome surprise={(c) => draw(c ? byCity(c) : data.votes)} />}>
      <div className="band cover">
        <p className="hey"><span>Oh, you just stumbled in?</span> <span>You’re here now.</span> <span>Might as well learn something.</span></p>
        <h1>Pick your city</h1>
        <PickCity />
      </div>

      <div className="band shout">
        <p className="yell"><Link href="/together"><span className="say yes">Yes.</span> <span className="say no">No.</span> <span className="say what">Wait,&nbsp;What?</span></Link></p>
        <div className="cover-foot">
          <p>{data.votes.length} council votes from {CITIES.length} Texas cities, right at your fingertips: who said yes, who said no, and how one decision affects the next.</p>
          <p className="go"><Link href="/decisions" className="primary" onClick={surprise}>Surprise me</Link><Link href="/quiz">Take the quiz</Link></p>
        </div>
      </div>

      <section aria-labelledby="mayors" className="pull">
        <h2 id="mayors">How often does each mayor get outvoted?</h2>
        <dl>{MAYORS.map((m) => <div key={m.id}><dt><CityName city={m.city} /> <Link href={`/members/${slug(m.id)}`}>{called(m.id)}</Link></dt><dd>{m.lost} of {m.of}</dd></div>)}</dl>
        <p className="note">Counts only the votes on this site, where members disagreed. The lists cover different months and subjects, so compare with care. El Paso’s mayor votes only to break a tie, so that city isn’t here. Most of the time, everyone votes the same way. <Link href="/patterns">See who matches and who doesn’t</Link></p>
        <p><Link href="/power">Why a mayor can be outvoted: who runs each city</Link></p>
      </section>

      <section aria-labelledby="pairs">
        <h2 id="pairs">Do These Votes Go Together?</h2>
        <p className="lede">Each box compares two votes by the same council on the same subject. Some back each other up. Some don’t.</p>
        <ul className="pairs">{FEATURED.map((p) => <PairCard key={p.a} pair={p} level="h3" />)}</ul>
        <p><Link href="/patterns">See all {PAIRS.length} pairs, and what each city did next</Link></p>
      </section>
    </Layout>
  )
}
