import Head from 'next/head'
import { useEffect, useMemo, useState } from 'react'
import { Members } from '../components/Members'
import { RollCall } from '../components/RollCall'
import { Sources } from '../components/Sources'
import { VoteMap } from '../components/VoteMap'
import { CITIES, data, formatDate, orderByAgreement, type City } from '../lib/council'

const slug = (c: City) => c.toLowerCase().replace(' ', '-')
const ISSUES = 'https://github.com/adrianna-addicks/civics-for-the-people/issues'

export default function Home() {
  const [city, setCity] = useState<City>('San Antonio')
  const [selected, setSelected] = useState<string | null>(null)

  useEffect(() => {
    const read = () => {
      const match = CITIES.find((c) => `#${slug(c)}` === window.location.hash)
      if (match) { setCity(match); setSelected(null) }
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])

  const choose = (c: City) => {
    setCity(c)
    setSelected(null)
    window.history.replaceState(null, '', `#${slug(c)}`)
  }

  const votes = useMemo(() => data.votes.filter((v) => v.city === city).sort((a, b) => b.date.localeCompare(a.date)), [city])
  const members = useMemo(() => orderByAgreement(data.officials.filter((o) => o.city === city), votes), [city, votes])
  const shifts = data.shifts.filter((s) => s.city === city)
  const pending = votes.some((v) => !v.official)

  return (
    <>
      <Head>
        <title>Civics for the People: how city council votes</title>
        <meta name="description" content="Every council member’s vote on the issues that split San Antonio and Austin city councils, with sources." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main>
        <header>
          <p className="site">Civics for the People</p>
          <h1 className="sr">How city council votes in {city}</h1>
          <div className="cities" role="group" aria-label="City">
            {CITIES.map((c) => <button key={c} aria-pressed={city === c} onClick={() => choose(c)}>{c}</button>)}
          </div>
          <p className="intro">
            {votes.length} votes that split the {city} City Council from {formatDate(votes[votes.length - 1].date)} to {formatDate(votes[0].date)}, and how each member voted.
          </p>
        </header>

        <RollCall key={city} members={members} votes={votes} selected={selected} onSelect={setSelected} />
        <VoteMap members={members} votes={votes} selected={selected} onSelect={setSelected} />
        <Members key={`${city}-members`} members={members} votes={votes} />

        {shifts.length > 0 && (
          <section aria-labelledby="shifts">
            <h2 id="shifts">Where positions moved</h2>
            <p className="lede">A change is listed only when both sides of it are on record. Each one includes the reason the member gave.</p>
            {shifts.map((s) => (
              <article key={s.official} className="shift">
                <h3>{s.official}</h3>
                <dl>
                  <dt>Before</dt><dd>{s.before}</dd>
                  <dt>After</dt><dd>{s.after}</dd>
                  <dt>Reason</dt><dd>{s.reason}</dd>
                </dl>
                <Sources items={s.sources} />
              </article>
            ))}
          </section>
        )}

        <section aria-labelledby="about">
          <h2 id="about">About this record</h2>
          <div className="about">
            <p>These are selected votes where the council disagreed, not a full voting record. Most council votes are unanimous, so the percentages here make members look more divided than they usually are.</p>
            {city === 'Austin' && (
              <p>In 2026, Austin’s council agreed on all but 99 of 1,372 votes, according to <a href="https://austincurrent.org/2026/12/17/austin-council-meeting-consensus-2026-watson-adler/" target="_blank" rel="noreferrer">Austin Current</a>.</p>
            )}
            <p>Votes were transcribed from city minutes and vote sheets.{pending && ' The December 17, 2026 votes come from news coverage until the city posts its minutes.'} Statements are paraphrased; follow the source for exact words.</p>
            <p>Two people agree when both vote yes, both vote no or both abstain. Absences do not count. A member’s side wins when they vote yes on something that passes or no on something that fails.</p>
            <p>Updated {formatDate(data.asOf)}. <a href={ISSUES} target="_blank" rel="noreferrer">Report an error</a></p>
          </div>
        </section>
      </main>
    </>
  )
}
