import Head from 'next/head'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArenaStory } from '../components/ArenaStory'
import { DistrictMap } from '../components/DistrictMap'
import { Members } from '../components/Members'
import { MemberLine } from '../components/MemberLine'
import { RollCall } from '../components/RollCall'
import { Threads } from '../components/Threads'
import { CITIES, data, formatDate, slug, type City } from '../lib/council'

const SITE = 'https://civics-for-the-people-xfny.vercel.app'
const ISSUES = 'https://github.com/adrianna-addicks/civics-for-the-people/issues'
const ABOUT = 'When the San Antonio and Austin councils split, who stands together? How each member voted, what they said, and where to check it.'

export default function Home() {
  const [city, setCity] = useState<City>('San Antonio')
  const [selected, setSelected] = useState<string | null>(null)
  const [vote, setVote] = useState<string | null>(null)
  const [member, setMember] = useState<string | null>(null)

  // Addresses: #austin, #<vote id>, #member-<name>
  useEffect(() => {
    const read = () => {
      const hash = window.location.hash.slice(1)
      const c = CITIES.find((x) => slug(x) === hash)
      const v = data.votes.find((x) => x.id === hash)
      const m = data.officials.find((x) => `member-${slug(x.id)}` === hash)
      const found = c ?? v?.city ?? m?.city
      if (!found) return
      setCity(found)
      setSelected(null)
      setVote(v?.id ?? null)
      setMember(m?.id ?? null)
      if (v || m) requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ block: 'center' })))
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])

  const address = (hash: string) => window.history.replaceState(null, '', `#${hash}`)
  const choose = (c: City) => { setCity(c); setSelected(null); setVote(null); setMember(null); address(slug(c)) }
  const openVote = (id: string | null) => { setVote(id); address(id ?? slug(city)) }
  const showVote = (id: string) => {
    openVote(id)
    requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'center' })))
  }
  // Tapping a district opens its member's line, just below the map.
  const follow = (id: string) => {
    setSelected(id)
    requestAnimationFrame(() => document.getElementById('follow')?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }))
  }
  const openMember = (id: string | null) => { setMember(id); address(id ? `member-${slug(id)}` : slug(city)) }

  const votes = useMemo(() => data.votes.filter((v) => v.city === city).sort((a, b) => b.date.localeCompare(a.date)), [city])
  const members = useMemo(() => data.officials.filter((o) => o.city === city), [city])
  const sa = city === 'San Antonio'

  return (
    <>
      <Head>
        <title>Civics for the People: how city council votes</title>
        <meta name="description" content={ABOUT} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <meta property="og:title" content="Civics for the People" />
        <meta property="og:description" content={ABOUT} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE} />
        <meta property="og:image" content={`${SITE}/share.png`} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <main>
        <header>
          <p className="site">Civics for the People</p>
          <h1 className="sr">How city council votes in {city}</h1>
          <div className="cities" role="group" aria-label="City">
            {CITIES.map((c) => <button key={c} aria-pressed={city === c} onClick={() => choose(c)}>{c}</button>)}
          </div>
          <p className="intro">
            When {city}’s council splits, who stands together? Here are {votes.length} votes that divided it, from {formatDate(votes[votes.length - 1].date)} to {formatDate(votes[0].date)}, and what members said.
          </p>
          {sa && <p className="more"><Link href="/quiz">How would you have voted?</Link> Five questions.</p>}
          <p className="runner">Run by Adrianna Addicks, a San Antonio resident. <a href="#about">About this record</a></p>
        </header>

        <DistrictMap key={`map-${city}`} members={members} votes={votes} selected={selected} onSelect={follow} />
        <MemberLine members={members} votes={votes} selected={selected} onSelect={setSelected} onOpen={showVote} />
        <Threads key={city} members={members} votes={votes} selected={selected} onSelect={setSelected} />
        {sa && <ArenaStory steps={data.arena} votes={votes} />}
        <RollCall members={members} votes={votes} selected={selected} onSelect={setSelected} open={vote} onOpen={openVote} />
        <Members members={members} votes={votes} open={member} onOpen={openMember} />

        <section aria-labelledby="about">
          <h2 id="about">About this record</h2>
          <div className="about">
            <p>
              {sa
                ? 'A vote is listed when members split on the arena, the budget, data centers, the censure of the mayor or immigration, and a named roll call could be found.'
                : 'A vote is listed when members split on the budget, borrowing, housing, development or 911 dispatch, and a named roll call could be found.'}
              {' '}Votes at one meeting on the same subject with the same split are listed once. Not every such vote has been added yet.
            </p>
            <p>
              Most council votes are unanimous, so these make members look more divided than they usually are. They cannot measure who holds power.
              {!sa && <> In 2026, Austin’s council agreed on all but 99 of 1,372 votes, according to <a href="https://austincurrent.org/2026/12/17/austin-council-meeting-consensus-2026-watson-adler/" target="_blank" rel="noreferrer">Austin Current</a>.</>}
            </p>
            <p>Two members agree when both vote yes, both vote no or both abstain. Absences do not count. Voting alike does not show that members worked together.</p>
            <p>Votes come from city minutes and vote sheets.{sa && ' The December 17, 2026 votes come from news coverage until the city posts its minutes.'} Statements are paraphrased; follow the source for the full record.</p>
            <p>District shapes are simplified from the city’s boundary file.{!sa && ' Austin’s file credits Citygate GIS, the Travis County Clerk and the City of Austin.'}</p>
            <p>Updated {formatDate(data.asOf)}. <a href={ISSUES} target="_blank" rel="noreferrer">Report an error</a></p>
          </div>
        </section>
      </main>
    </>
  )
}
