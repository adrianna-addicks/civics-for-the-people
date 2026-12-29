import { useEffect, useState } from 'react'
import { DecisionRow } from '../../components/DecisionRow'
import { PhoneVotes, SearchBox } from '../../components/Phone'
import { Layout } from '../../components/Layout'
import { search, topicsOf, byCity, CITIES, cityClass, formatDate, type City } from '../../lib/council'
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
  const found = search(topic ? all.filter((v) => v.topic === topic) : all, typed), shown = found
  return (
    <Layout title="Look up a vote" path="/decisions" description="Council votes where members disagreed: what it did, who voted for it, and what happened next." phone={<PhoneVotes />}>
      <h1>Look up a vote</h1>
      <p className="intro">Votes where council members disagreed, newest first. Open one to see what it did, what it did not do, and what happened next.</p>
      <CitySwitch city={city} onPick={(c) => { setCity(c); setTopic(null); setTyped(''); remember(c) }} />
      <SearchBox city={city} typed={typed} onType={(s) => { setTyped(s); setTopic(null) }} found={typed.trim() ? found.length : null} />
      <div className="topics" role="group" aria-label="Subject">
        {[null, ...topics].map((t) => <button key={t ?? 'all'} aria-pressed={t === topic} onClick={() => { setTopic(t); setTyped('') }}>{t ?? 'All subjects'}</button>)}
      </div>
      {shown.length > 0 && <p className="note">{shown.length} {city} {shown.length === 1 ? 'vote' : 'votes'}, {formatDate(shown[shown.length - 1].date)} to {formatDate(shown[0].date)}. Picked because members disagreed, so this is not a full voting record.</p>}
      <ul className={`entries ${cityClass(city)}`}>{(every ? shown : shown.slice(0, 8)).map((v) => <DecisionRow key={v.id} vote={v} />)}</ul>
      {!every && shown.length > 8 && <p className="show-all"><button className="primary" onClick={() => setEvery(true)}>Show all {shown.length}</button></p>}
    </Layout>
  )
}
