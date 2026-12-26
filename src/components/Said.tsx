import { called, describe, type Vote } from '../lib/council'

export function Said({ vote }: { vote: Vote }) {
  if (!vote.said.length) return null
  return (
    <ul className="said">
      {vote.said.map((s) => (
        <li key={s.who + s.text}>
          <strong>{called(s.who)}</strong> <span className="how">{describe(vote.votes[s.who]).toLowerCase()}</span>
          <br />{s.text} <a href={s.source.url} target="_blank" rel="noreferrer">{s.source.label}</a>
        </li>
      ))}
    </ul>
  )
}
