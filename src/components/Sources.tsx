import type { Source } from '../lib/council'

export function Sources({ items }: { items: Source[] }) {
  return (
    <p className="sources">
      {items.length > 1 ? 'Sources: ' : 'Source: '}
      {items.map((s, i) => (
        <span key={s.url}>
          {i > 0 && ', '}
          <a href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
        </span>
      ))}
    </p>
  )
}
