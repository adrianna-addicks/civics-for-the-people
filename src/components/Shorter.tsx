import { useEffect, useState } from 'react'
import type { Vote } from '../lib/council'

/** Trims a long list of votes by subject, then to the newest few, with a button for the rest. `keep` is always shown. */
export function useShorter(votes: Vote[], first: number, keep: string | null = null) {
  const [topic, setTopic] = useState<string | null>(null)
  const [all, setAll] = useState(false)
  const topics = [...new Set(votes.map((v) => v.topic).filter((t): t is string => !!t))]
  // A link straight to one vote has to be able to find it.
  useEffect(() => {
    if (!keep) return
    const at = votes.findIndex((v) => v.id === keep)
    if (at >= first) setAll(true)
    if (at >= 0) setTopic((t) => (t && votes[at].topic !== t ? null : t))
  }, [keep, votes, first])
  const matching = topic && topics.includes(topic) ? votes.filter((v) => v.topic === topic) : votes
  const shown = all ? matching : matching.slice(0, first)
  const pick = (
    <div className="topics" role="group" aria-label="Subject">
      {[null, ...topics].map((t) => <button key={t ?? 'all'} aria-pressed={topic === t} onClick={() => { setTopic(t); setAll(false) }}>{t ?? 'All subjects'}</button>)}
    </div>
  )
  const more = matching.length > first && (
    <p className="more"><button onClick={() => setAll(!all)}>{all ? `Show only the newest ${first}` : `Show all ${matching.length} votes`}</button></p>
  )
  return { shown, pick, more }
}
