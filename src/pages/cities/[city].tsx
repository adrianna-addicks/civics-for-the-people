import type { GetStaticPaths, GetStaticProps } from 'next'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import { CityFacts, CityTop } from '../../components/CityTop'
import { Deck } from '../../components/Deck'
import { DecisionRow } from '../../components/DecisionRow'
import { Doors, Layout } from '../../components/Layout'
import { Maps } from '../../components/Maps'
import { PairCard } from '../../components/PairCard'
import { PhoneHome } from '../../components/Phone'
import { ReadThrough } from '../../components/ReadThrough'
import { byCity, called, CITIES, cityClass, cityPath, data, formatDate, meetings, membersOf, outvoted, slug, tiesOnly, type City, howCommon } from '../../lib/council'
import { powerPath } from '../../lib/links'
import { PAIRS } from '../../lib/links-between'
import { usePlace } from '../../lib/place'
import { STATS } from '../../lib/stats'

/** One city's front page. Opening it makes that city the reader's, so every other page follows. */
export default function CityHome({ city }: { city: City }) {
  const router = useRouter(), { setCity } = usePlace()
  useEffect(() => { setCity(city) }, [city]) // eslint-disable-line react-hooks/exhaustive-deps
  const votes = byCity(city), members = membersOf(city), mayor = members[0], lost = outvoted(mayor.id), pairs = PAIRS.filter((p) => p.city === city)
  const draw = (c: City | null) => { const of = c ? byCity(c) : data.votes; router.push(`/decisions/${of[Math.floor(Math.random() * of.length)].id}`) }
  return (
    <Layout title={city} path={cityPath(city)} description={`Who sits on the ${city} city council, how they vote, who votes together, and who runs the city.`} className={`city-home ${cityClass(city)}`} phone={<PhoneHome at={city} surprise={draw} />}>
      <CityTop main city={city} title={city} onPick={(c) => router.push(cityPath(c))}>
          <p className="intro">{members.length} people on council. {votes.length} votes from {meetings(votes)} meetings between {formatDate(votes[votes.length - 1].date)} and {formatDate(votes[0].date)}. See who said yes, who said no and who sat it out. {howCommon(city)} It’s a sample, not the whole picture.</p>
          <ReadThrough city={city} />
      </CityTop>

      <section aria-labelledby="numbers" className="starts">
        <h2 id="numbers">{city} in numbers</h2>
        <CityFacts city={city} />
        <p><Link href="/compare">See all {STATS.length} numbers for {city}</Link></p>
      </section>

      <section aria-labelledby="start">
        <h2 id="start">Look something up</h2>
        <Doors city={city} />
      </section>

      <section aria-labelledby="recent">
        <h2 id="recent">Recent votes</h2>
        <ul className="entries">{votes.slice(0, 4).map((v) => <DecisionRow key={v.id} vote={v} level="h3" />)}</ul>
        <p><Link href="/decisions">See all {votes.length} {city} votes</Link></p>
      </section>

      <section aria-labelledby="maps" className="band mapped">
        <h2 id="maps">District map</h2>
        <Maps key={city} city={city} />
      </section>

      <section aria-labelledby="mayor" className="went one">
        <h2 id="mayor">{tiesOnly(mayor) ? 'Ties the mayor has broken' : 'How often the mayor didn’t get their way'}</h2>
        <p className="lede">{tiesOnly(mayor)
          ? `${called(mayor.id)} votes only when council ties. That happened on ${lost.of} of the ${votes.length} votes here.`
          : `${called(mayor.id)} said yes or no on ${lost.of} votes here. ${lost.lost === 0 ? 'Every one went the way the mayor voted.' : `${lost.lost === 1 ? 'Once' : lost.lost === 2 ? 'Twice' : `${lost.lost} times`}, the mayor said no and it passed anyway, or said yes and it failed.`}`}</p>
        <dl><div><dt><Link href={`/members/${slug(mayor.id)}`}>{called(mayor.id)}</Link></dt><dd>{((n) => `${n} ${n === 1 ? 'time' : 'times'}`)(tiesOnly(mayor) ? lost.of : lost.lost)}<small>out of {tiesOnly(mayor) ? votes.length : lost.of} votes</small></dd></div></dl>
        {!tiesOnly(mayor) && <p className="note">Votes the mayor missed or sat out aren’t counted, and neither are votes where the record doesn’t say how the mayor voted.</p>}
        <p><Link href={`${powerPath(city)}#mayor`}>What the mayor can and can’t do</Link></p>
      </section>

      <section aria-labelledby="seats" className="band lineup">
        <h2 id="seats">Council members</h2>
        <Deck city={city} />
      </section>

      {pairs.length > 0 && (
        <section aria-labelledby="pairs">
          <h2 id="pairs">Related votes</h2>
          <p className="lede">Each box shows two votes by this council on the same subject, and how the second one relates to the first.</p>
          <ul className="pairs">{pairs.slice(0, 2).map((p) => <PairCard key={p.a + p.b} pair={p} level="h3" />)}</ul>
          <p><Link href="/patterns">See all related votes</Link></p>
        </section>
      )}
    </Layout>
  )
}

export const getStaticPaths: GetStaticPaths = () => ({ paths: CITIES.map((c) => ({ params: { city: slug(c) } })), fallback: false })
export const getStaticProps: GetStaticProps = ({ params }) => ({ props: { city: CITIES.find((c) => slug(c) === params!.city)! } })
