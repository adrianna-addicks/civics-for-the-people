import { EVIDENCE, evidenceOf, type Vote } from '../lib/council'

export function Badge({ vote }: { vote: Vote }) {
  const e = evidenceOf(vote)
  return <span className={`badge ${e}`} title={EVIDENCE[e].means}>{EVIDENCE[e].label}</span>
}
