import Link from 'next/link'
import { useEffect, useState } from 'react'
import { DecisionRow } from '../../components/DecisionRow'
import { PhoneVotes, SearchBox } from '../../components/Phone'
import { Layout } from '../../components/Layout'
import { followCount, followUp, howCommon, search, topicsOf, byCity, CITIES, cityClass, formatDate, type City } from '../../lib/council'
import { CitySwitch } from '../../components/PickCity'
import { usePlace } from '../../lib/place'

export default function Decisions() {
  const [city, setCity] = useState<City>('San Antonio')
  const [topic, setTopic] = useState<string | null>(null)
  const { city: home, setCity: remember } = usePlace()
  useEffect(() => { if (home) { setCity(home); setTopic(null) } }, [home])
  const all = byCity(city)
  const topics = topicsOf(all)
  const [every, setEvery] = useState(false)
  const [typed, setTyped] = useState('')
  const [known, setKnown] = useState(false)
  const [year, setYear] = useState<string | null>(null)
  const years = [...new Set(all.map((v) => v.date.slice(0, 4)))]
  const c = followCount(all)
  const inYear = year && years.includes(year) ? all.filter((v) => v.date.startsWith(year)) : all
  const found = search(topic ? inYear.filter((v) => v.topic === topic) : inYear, typed), shown = known ? found.filter((v) => followUp(v) === 'found') : found
  return (
    <Layout title="Look up a vote" path="/decisions" description="Council votes with at least one yes and one no: what each one did, who voted for it, and what happened next." phone={<PhoneVotes />}>
      <h1>Look up a vote</h1>
      <p className="intro">Council votes with at least one yes and one no, newest first. Open one to see what it did, what it did not do, and what happened next.</p>
      <CitySwitch city={city} onPick={(c) => { setCity(c); setTopic(null); setTyped(''); remember(c) }} />
      <SearchBox city={city} typed={typed} onType={(s) => { setTyped(s); setTopic(null) }} found={typed.trim() ? shown.length : null} />
      <div className="topics" role="group" aria-label="Subject">
        {[null, ...topics].map((t) => <button key={t ?? 'all'} aria-pressed={t === topic} onClick={() => { setTopic(t); setTyped('') }}>{t ?? 'All subjects'}</button>)}
      </div>
      {years.length > 1 && <div className="topics years-row" role="group" aria-label="Year">
        {[null, ...years].map((y) => <button key={y ?? 'all'} aria-pressed={y === (year && years.includes(year) ? year : null)} onClick={() => setYear(y)}>{y ?? 'All years'}</button>)}
      </div>}
      <p className="known"><label><input type="checkbox" checked={known} onChange={(e) => setKnown(e.target.checked)} /> Show only votes with a follow-up</label> <span>Found for {c.found} of the {c.passed} {city} votes that passed. <Link href="/method#followups">What this means</Link></span></p>
      {known && !shown.length && <p>No follow-ups found here yet. Uncheck the box to see every vote.</p>}
      {!known && !typed.trim() && !shown.length && <p>No {city} votes on this subject that year. Pick another year or subject.</p>}
      {shown.length > 0 && <p className="note">{shown.length} {city} {shown.length === 1 ? 'vote' : 'votes'}, {formatDate(shown[shown.length - 1].date)} to {formatDate(shown[0].date)}. Each had at least one yes and one no, so this is not a full voting record. {howCommon(city)} <Link href="/method#download">Download the data</Link></p>}
      <ul className={`entries ${cityClass(city)}`}>{(every ? shown : shown.slice(0, 8)).map((v) => <DecisionRow key={v.id} vote={v} />)}</ul>
      {!every && shown.length > 8 && <p className="show-all"><button className="primary" onClick={() => setEvery(true)}>Show all {shown.length}</button></p>}
    </Layout>
  )
}
