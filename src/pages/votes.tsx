import { useEffect, useMemo, useState } from 'react'
import { Layout, ISSUES } from '../components/Layout'
import { DistrictMap } from '../components/DistrictMap'
import { Members } from '../components/Members'
import { MemberLine } from '../components/MemberLine'
import { RollCall } from '../components/RollCall'
import { Threads } from '../components/Threads'
import { CITIES, cityClass, data, formatDate, slug, type City } from '../lib/council'


export default function Votes() {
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
    <Layout title="Vote maps" path="/votes" description="When San Antonio and Austin council members disagree, who stands together? How each member voted, what they said, and where to check it.">
        <header>
          <h1 className="sr">How city council votes in {city}</h1>
          <div className="cities" role="group" aria-label="City">
            {CITIES.map((c) => <button key={c} className={cityClass(c)} aria-pressed={city === c} onClick={() => choose(c)}>{c}</button>)}
          </div>
          <p className="intro">
            When {city}’s council members disagree, who stands together? Here are {votes.length} of those votes, from {formatDate(votes[votes.length - 1].date)} to {formatDate(votes[0].date)}, and what members said.
          </p>
        </header>

        <DistrictMap key={`map-${city}`} members={members} votes={votes} selected={selected} onSelect={follow} />
        <MemberLine members={members} votes={votes} selected={selected} onSelect={setSelected} onOpen={showVote} />
        <Threads key={city} members={members} votes={votes} selected={selected} onSelect={setSelected} />
        <RollCall members={members} votes={votes} selected={selected} onSelect={setSelected} open={vote} onOpen={openVote} />
        <Members members={members} votes={votes} open={member} onOpen={openMember} />

        <section aria-labelledby="about">
          <h2 id="about">About this record</h2>
          <div className="about">
            <p>
              {sa
                ? 'A vote is listed when members disagreed on the arena, the budget, council rules, data centers, housing, the censure of the mayor or immigration, and a named roll call could be found.'
                : 'A vote is listed when members disagreed on the budget, borrowing, council rules, housing, development or 911 dispatch, and a named roll call could be found.'}
              {' '}Votes at one meeting on the same subject with the same yes and no votes are listed once. {sa ? 'Not every such vote has been added yet.' : 'Rezonings of a single property and ordinary contracts are left out.'}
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
    </Layout>
  )
}
