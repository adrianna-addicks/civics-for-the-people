import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import { Cover } from '../components/Cover'
import { Deck } from '../components/Deck'
import { DecisionRow } from '../components/DecisionRow'
import { Layout } from '../components/Layout'
import { Maps } from '../components/Maps'
import { PairCard } from '../components/PairCard'
import { Pattern } from '../components/Pattern'
import { byCity, CITIES, data, slug } from '../lib/council'
import { PAIRS, type Pair } from '../lib/links-between'

/** One of each kind, from both cities. */
const pick = (a: string) => PAIRS.find((p) => p.a === a) as Pair
const FEATURED = [pick('au-2026-05-28-policy'), pick('sa-2026-09-10-land'), pick('sa-2026-10-29-dc')]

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

  return (
    <Layout title="Civics for the People" path="/" description="How the San Antonio and Austin councils vote, who votes together, and whether their decisions support or contradict each other." className="home">
      <div className="band cover">
        <div className="cover-words">
          <h1>You live here. You should know how it works.</h1>
          <div>
            <h2><Link href="/patterns" className="slab">Do the Votes Add Up?</Link></h2>
            <p>Two city councils, {data.votes.length} split votes. See who votes together, and when one decision backs up or undercuts the next.</p>
            <p className="go"><Link href="/patterns" className="primary">See what adds up</Link><Link href="/districts">Find your district</Link></p>
          </div>
        </div>
        <Cover />
      </div>

      <section aria-labelledby="maps" className="band mapped">
        <h2 id="maps">Get on the Map</h2>
        <Maps />
      </section>

      <section aria-labelledby="patterns">
        <h2 id="patterns">How Each Council Votes</h2>
        <div className="two">{CITIES.map((c) => <Pattern key={c} city={c} />)}</div>
      </section>

      <section aria-labelledby="pairs">
        <h2 id="pairs">One Decision Meets Another</h2>
        <ul className="pairs">{FEATURED.map((p) => <PairCard key={p.a} pair={p} level="h3" />)}</ul>
        <p><Link href="/patterns">See all {PAIRS.length}, and what each city did next</Link></p>
      </section>

      <section aria-labelledby="seats" className="band lineup">
        <h2 id="seats">Collect All Eleven</h2>
        <Deck />
      </section>

      <section aria-labelledby="recent">
        <h2 id="recent">They Didn’t All Agree</h2>
        {CITIES.map((c) => <div key={c} className="topic"><h3>{c}</h3><ul className="entries">{byCity(c).slice(0, 3).map((v) => <DecisionRow key={v.id} vote={v} level="h4" />)}</ul></div>)}
        <p><Link href="/decisions">See every decision on file</Link></p>
      </section>
    </Layout>
  )
}
