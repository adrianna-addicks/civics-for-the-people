import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, type MouseEvent } from 'react'
import { CityName } from '../components/CityName'
import { Sticker } from '../components/Cover'
import { Deck } from '../components/Deck'
import { DecisionRow } from '../components/DecisionRow'
import { PhoneHome } from '../components/Phone'
import { Doors, Layout } from '../components/Layout'
import { Maps } from '../components/Maps'
import { PairCard } from '../components/PairCard'
import { byCity, called, CITIES, cityClass, data, outvoted, slug, type Vote } from '../lib/council'
import { PAIRS, type Pair } from '../lib/links-between'

/** One of each kind, from both cities. */
const pick = (a: string) => PAIRS.find((p) => p.a === a) as Pair
const FEATURED = [pick('au-2026-08-12-911fund'), pick('sa-2026-06-11-bondplan'), pick('sa-2026-10-29-dc')]

const MAYORS = data.officials.filter((o) => o.seat === 'Mayor').map((o) => ({ id: o.id, city: o.city, ...outvoted(o.id) }))

export default function Home() {
  const router = useRouter()
  // Links shared before December 26, 2026 pointed at sections of this page.
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return
    const vote = data.votes.find((v) => v.id === hash), member = data.officials.find((o) => `member-${slug(o.id)}` === hash)
    if (vote) router.replace(`/decisions/${vote.id}`)
    else if (member) router.replace(`/members/${slug(member.id)}`)
    else if (hash === 'austin' || hash === 'san-antonio') router.replace(`/votes#${hash}`)
  }, [router])

  /** Opens one vote at random. Without scripts, the link goes to the full list. */
  const draw = (of: Vote[]) => router.push(`/decisions/${of[Math.floor(Math.random() * of.length)].id}`)
  const surprise = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    draw(data.votes)
  }

  return (
    <Layout title="Civics for the People" path="/" description="How the San Antonio and Austin councils vote, who votes together, and whether their decisions support or contradict each other." className="home" phone={<PhoneHome surprise={(c) => draw(c ? byCity(c) : data.votes)} />}>
      <div className="band cover">
        <div className="cover-art">
          <figure><Link href="/votes#san-antonio" aria-label="See San Antonio’s vote maps"><Sticker city="San Antonio" /><span className="map-name">San Antonio</span></Link></figure>
          <h1><span>Oh, you just stumbled in?</span> <span>You’re here now.</span> <span>Might as well learn something.</span></h1>
          <figure><Link href="/votes#austin" aria-label="See Austin’s vote maps"><Sticker city="Austin" /><span className="map-name">Austin</span></Link></figure>
        </div>
        <h2><Link href="/together"><span className="say yes">Yes.</span> <span className="say no">No.</span> <span className="say what">Wait,&nbsp;What?</span></Link></h2>
        <div className="cover-doors"><p>What do you want to know?</p><Doors /></div>
        <div className="cover-foot">
          <ul className="two-cities">
            {CITIES.map((c) => (
              <li key={c} className={cityClass(c)}><Link href={`/votes#${slug(c)}`}><b>{c}</b><span><strong>{byCity(c).length}</strong> votes where the council disagreed</span></Link></li>
            ))}
          </ul>
          <p>You live here. Know your local politics. {data.votes.length} council votes from two cities, right at your fingertips: who said yes, who said no, and how one decision affects the next.</p>
          <p className="go"><Link href="/decisions" className="primary" onClick={surprise}>Surprise me</Link><Link href="/quiz">Take the quiz</Link></p>
        </div>
      </div>

      <section aria-labelledby="maps" className="band mapped">
        <h2 id="maps">Get on the Map</h2>
        <Maps />
      </section>

      <section aria-labelledby="mayors" className="pull">
        <h2 id="mayors">How often does each mayor get outvoted?</h2>
        <dl>{MAYORS.map((m) => <div key={m.id}><dt><CityName city={m.city} /> <Link href={`/members/${slug(m.id)}`}>{called(m.id)}</Link></dt><dd>{m.lost} of {m.of}</dd></div>)}</dl>
        <p className="note">Counts only the votes on this site, where members disagreed. San Antonio’s go back to June 2025 and Austin’s are nearly all from 2026, on different subjects, so compare with care. Most of the time, everyone votes the same way. <Link href="/patterns">See who matches and who doesn’t</Link></p>
        <p><Link href="/power">Why a mayor can be outvoted: who runs each city</Link></p>
      </section>

      <section aria-labelledby="pairs">
        <h2 id="pairs">Do These Votes Go Together?</h2>
        <p className="lede">Each box compares two votes by the same council on the same subject. Some back each other up. Some don’t.</p>
        <ul className="pairs">{FEATURED.map((p) => <PairCard key={p.a} pair={p} level="h3" />)}</ul>
        <p><Link href="/patterns">See all {PAIRS.length} pairs, and what each city did next</Link></p>
      </section>

      <section aria-labelledby="seats" className="band lineup">
        <h2 id="seats">Meet Your Council</h2>
        <Deck />
      </section>

      <section aria-labelledby="recent">
        <h2 id="recent">They Didn’t All Agree</h2>
        {CITIES.map((c) => <div key={c} className={`topic by-city ${cityClass(c)}`}><h3>{c}</h3><ul className="entries">{byCity(c).slice(0, 2).map((v) => <DecisionRow key={v.id} vote={v} level="h4" />)}</ul></div>)}
        <p><Link href="/decisions">See every decision on file</Link></p>
      </section>
    </Layout>
  )
}
