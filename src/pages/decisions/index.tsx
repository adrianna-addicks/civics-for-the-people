import { useEffect, useState } from 'react'
import { DecisionRow } from '../../components/DecisionRow'
import { PhoneVotes } from '../../components/Phone'
import { Layout } from '../../components/Layout'
import { byCity, CITIES, cityClass, formatDate, type City } from '../../lib/council'
import { usePlace } from '../../lib/place'

export default function Decisions() {
  const [city, setCity] = useState<City>('San Antonio')
  const [topic, setTopic] = useState<string | null>(null)
  const { city: home } = usePlace()
  useEffect(() => { if (home) { setCity(home); setTopic(null) } }, [home])
  const all = byCity(city)
  const topics = [...new Set(all.map((v) => v.topic).filter((t): t is string => !!t))]
  const shown = topic ? all.filter((v) => v.topic === topic) : all
  return (
    <Layout title="Decisions" path="/decisions" description="Every council vote on file where members disagreed: what it did, who voted for it, and what happened next." phone={<PhoneVotes />}>
      <h1>Decisions</h1>
      <p className="intro">Votes where council members disagreed, newest first. Open one to see what it did, what it did not do, and what happened next.</p>
      <div className="switch" role="group" aria-label="City">
        {CITIES.map((c) => <button key={c} className={cityClass(c)} aria-pressed={c === city} onClick={() => { setCity(c); setTopic(null) }}>{c}</button>)}
      </div>
      <div className="topics" role="group" aria-label="Subject">
        {[null, ...topics].map((t) => <button key={t ?? 'all'} aria-pressed={t === topic} onClick={() => setTopic(t)}>{t ?? 'All subjects'}</button>)}
      </div>
      <p className="note" aria-live="polite">{shown.length} {city} votes, {formatDate(shown[shown.length - 1].date)} to {formatDate(shown[0].date)}. Picked because members disagreed, so this is not a full voting record.</p>
      <ul className={`entries ${cityClass(city)}`}>{shown.map((v) => <DecisionRow key={v.id} vote={v} />)}</ul>
    </Layout>
  )
}
