// Stops the build if any roll call does not match its tally, or a vote has no source.
import { readFileSync } from 'node:fs'

const data = JSON.parse(readFileSync(new URL('../src/data/council.json', import.meta.url)))
const errors = []

for (const vote of data.votes) {
  const roster = data.officials.filter((o) => o.city === vote.city).map((o) => o.id)
  const listed = Object.keys(vote.votes)
  for (const id of roster) if (!listed.includes(id)) errors.push(`${vote.id}: no vote for ${id}`)
  for (const id of listed) if (!roster.includes(id)) errors.push(`${vote.id}: ${id} is not on this council`)

  // Two 2025 tallies include a temporary District 2 member who is not on the roster.
  const extra = vote.temporaryMemberVotes ?? 0
  const missing = ['yes', 'no', 'abstain'].reduce(
    (sum, key) => sum + Math.abs(vote.tally[key] - Object.values(vote.votes).filter((v) => v === key).length), 0)
  if (missing !== extra) errors.push(`${vote.id}: roll call does not match the tally`)
  for (const s of vote.said) if (!roster.includes(s.who) || !s.source?.url) errors.push(`${vote.id}: statement from ${s.who} is not attributable`)
  if (!vote.sources.length) errors.push(`${vote.id}: no source`)
}

for (const step of data.arena)
  if (step.voteId && !data.votes.some((v) => v.id === step.voteId)) errors.push(`Arena story: no vote ${step.voteId}`)

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`${data.votes.length} roll calls match their tallies.`)
