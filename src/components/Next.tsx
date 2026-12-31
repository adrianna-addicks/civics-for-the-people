import Link from 'next/link'
import { data, slug, stageOf, type Vote } from '../lib/council'
import { questionFor } from '../lib/ballot'
import { Sources } from './Sources'

/** What is known about a decision after the vote, with where it comes from. */
export const nextText = (v: Vote) => v.next ?? (stageOf(v) ? 'This was not the final vote. This site lists final votes only when at least one person voted no.' : !v.passed ? 'It failed, so there was nothing to carry out.' : null)

export function NextSource({ vote }: { vote: Vote }) {
  const later = vote.nextVote && data.votes.find((v) => v.id === vote.nextVote)
  return <>{later && <p><Link href={`/decisions/${later.id}`}>See that vote: {later.title}</Link></p>}{questionFor(vote.id) && <p><Link href={`/ballot#${slug(vote.city)}`}>See council’s vote next to the public vote</Link></p>}{!!vote.nextSources?.length && <Sources items={vote.nextSources} />}</>
}
