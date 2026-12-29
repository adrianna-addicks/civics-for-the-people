import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { Layout } from '../components/Layout'
import { DistrictMap } from '../components/DistrictMap'
import { MemberLine, type Part } from '../components/MemberLine'
import { RollCall } from '../components/RollCall'
import { Threads } from '../components/Threads'
import { CITIES, cityClass, data, formatDate, slug, type City } from '../lib/council'
import { CitySwitch } from '../components/PickCity'
import { usePlace } from '../lib/place'

const PICKED: Record<City, string> = {
  'San Antonio': 'Every vote with at least one no since Mayor Jones took office in June 2025 is here, whatever the subject, as far as the city has posted its records. That is about 80 of roughly 1,450 recorded votes.',
  Austin: 'Every vote with at least one no in council’s posted minutes from January 2025 to November 19, 2026 is here, whatever the subject. That is about 180 of roughly 3,300 recorded votes.',
  Houston: 'Every vote with at least one no in council’s posted minutes from January 2, 2024, when Mayor Whitmire’s council took office, to December 9, 2026 is here, whatever the subject. That is about 100 of roughly 5,700 recorded votes. Votes on changes to the yearly budget and building plan are missing, because the minutes do not say who voted which way.',
  Dallas: 'Votes with at least one no since the current council took office, from June 25, 2025 to October 28, 2026. That is about 140 of roughly 1,850 recorded votes. Most failed amendments are described with the vote they tried to change.',
  'El Paso': 'Votes with at least one no since the current council took office, from January 22, 2025 to November 23, 2026. The mayor votes only to break a tie. Failed amendments are described with the vote they tried to change, unless the mayor broke the tie.',
  'Fort Worth': 'Every vote with at least one no in the council’s posted minutes from January 9, 2024 to November 17, 2026 is here, whatever the subject. That is about 40 of roughly 1,500 recorded votes.',
  McAllen: 'Every vote with at least one no in the commission’s posted minutes from January 8, 2024 to November 9, 2026 is here, whatever the subject. That is about 35 of roughly 900 recorded votes. The minutes often do not say how the mayor voted, so some votes are marked “not recorded.”',
  Brownsville: 'Every vote with at least one no in the commission’s posted minutes from January 2, 2024 to November 17, 2026 is here, whatever the subject. That is about 35 of roughly 1,000 recorded votes.',
  Midland: 'Every vote with at least one no in council’s posted minutes from January 14, 2025 to October 27, 2026 is here, whatever the subject. That is about 36 of roughly 700 recorded votes.',
  Odessa: 'Every vote with at least one no in council’s posted minutes from November 26, 2024, when Mayor Hendrick’s council began meeting, to November 24, 2026 is here, whatever the subject. That is 19 of roughly 770 recorded votes.',
}

type View = 'map' | 'member' | 'alike' | 'roll'
const VIEWS: [View, string, string][] = [
  ['map', 'Map', 'How each district voted'],
  ['member', 'One member', 'What to know about them'],
  ['alike', 'Who votes alike', 'The lines between them'],
  ['roll', 'Every vote', 'The full roll call'],
]

/** Waits for the row to be drawn, then brings it into view. */
const find = (id: string) => window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'center' }), 80)

export default function Votes() {
  const [city, setCity] = useState<City>('San Antonio')
  const [selected, setSelected] = useState<string | null>(null)
  const [vote, setVote] = useState<string | null>(null)
  const [view, setView] = useState<View>('map')
  const [part, setPart] = useState<Part>('know')

  const { city: home, setCity: remember } = usePlace()
  useEffect(() => { if (home && !window.location.hash) { setCity(home); setSelected(null); setVote(null) } }, [home])

  // Addresses: #austin, #austin-alike, #<vote id>, #member-<name>
  useEffect(() => {
    const read = () => {
      const hash = window.location.hash.slice(1)
      const c = CITIES.find((x) => hash === slug(x) || VIEWS.some(([w]) => hash === `${slug(x)}-${w}`))
      const v = data.votes.find((x) => x.id === hash)
      const m = data.officials.find((x) => `member-${slug(x.id)}` === hash)
      const found = c ?? v?.city ?? m?.city
      if (!found) return
      setCity(found)
      setSelected(m?.id ?? null)
      setVote(v?.id ?? null)
      setView(v ? 'roll' : m ? 'member' : VIEWS.find(([w]) => hash.endsWith(`-${w}`))?.[0] ?? 'map')
      if (v) find(v.id)
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])

  const address = (hash: string) => window.history.replaceState(null, '', `#${hash}`)
  const choose = (c: City) => { setCity(c); remember(c); setSelected(null); setVote(null); address(`${slug(c)}-${view}`) }
  // Changing the view starts it from the top.
  const show = (w: View, hash = `${slug(city)}-${w}`) => {
    setView(w)
    address(hash)
    requestAnimationFrame(() => document.getElementById('views')?.scrollIntoView({ block: 'start' }))
  }
  const openVote = (id: string | null) => { setVote(id); address(id ?? `${slug(city)}-roll`) }
  const showVote = (id: string) => { setView('roll'); openVote(id); find(id) }
  // Tapping a district opens its member.
  const follow = (id: string) => { setSelected(id); setPart('know'); show('member', `member-${slug(id)}`) }
  const pick = (id: string | null) => { setSelected(id); if (view === 'member' && id) address(`member-${slug(id)}`) }

  const votes = useMemo(() => data.votes.filter((v) => v.city === city).sort((a, b) => b.date.localeCompare(a.date)), [city])
  const members = useMemo(() => data.officials.filter((o) => o.city === city), [city])
  const next = VIEWS[(VIEWS.findIndex(([w]) => w === view) + 1) % VIEWS.length]

  return (
    <Layout title="Vote maps" path="/votes" description="When council members in Texas cities disagree, who stands together? How each member voted, what they said, and where to check it.">
        <header>
          <h1 className="sr">How city council votes in {city}</h1>
          <CitySwitch className="cities" city={city} onPick={choose} />
          <p className="intro">
            When {city}’s council members disagree, who stands together? Here are {votes.length} of those votes, from {formatDate(votes[votes.length - 1].date)} to {formatDate(votes[0].date)}, and what members said.
          </p>
        </header>

        <div id="views" className={`views ${cityClass(city)}`} role="group" aria-label="What to look at">
          {VIEWS.map(([w, name, says]) => <button key={w} aria-pressed={view === w} onClick={() => show(w)}><b>{name}</b><span>{says}</span></button>)}
        </div>

        <div hidden={view !== 'map'}><DistrictMap key={`map-${city}`} members={members} votes={votes} selected={selected} onSelect={follow} /></div>
        <div hidden={view !== 'member'} className={cityClass(city)}><MemberLine key={`line-${city}`} members={members} votes={votes} selected={selected} onSelect={pick} onOpen={showVote} part={part} onPart={setPart} /></div>
        <div hidden={view !== 'alike'}><Threads key={city} members={members} votes={votes} selected={selected} onSelect={setSelected} /></div>
        <div hidden={view !== 'roll'}><RollCall key={`roll-${city}`} members={members} votes={votes} selected={selected} onSelect={setSelected} open={vote} onOpen={openVote} /></div>

        <p className="next-view"><button onClick={() => show(next[0])}>Next: {next[1]}</button></p>

        <details className="about-record">
          <summary><span>About this record</span></summary>
          <div className="about">
            <p>{PICKED[city]} Votes at one meeting on the same subject with the same yes and no votes are listed once.</p>
            <p>
              Most council votes are unanimous, so these make members look more divided than they usually are. They cannot measure who holds power.
              {city === 'Austin' && <> In 2026, Austin’s council agreed on all but 99 of 1,372 votes, according to <a href="https://austincurrent.org/2026/12/17/austin-council-meeting-consensus-2026-watson-adler/" target="_blank" rel="noreferrer">Austin Current</a>.</>}
            </p>
            <p>Two members agree when both vote yes, both vote no or both abstain. Absences do not count. Voting alike does not show that members worked together.</p>
            <p>Votes come from city minutes and vote sheets.{city === 'San Antonio' && ' The December 17, 2026 votes come from news coverage until the city posts its minutes.'} Statements are paraphrased; follow the source for the full record.</p>
            <p>District shapes are simplified from the city’s boundary file.{city === 'Austin' && ' Austin’s file credits Citygate GIS, the Travis County Clerk and the City of Austin.'}</p>
            <p>Updated {formatDate(data.asOf)}. <Link href="/report">Report an error</Link></p>
          </div>
        </details>
    </Layout>
  )
}
