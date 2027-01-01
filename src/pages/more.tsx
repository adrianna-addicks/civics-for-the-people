import Link from 'next/link'
import { Layout } from '../components/Layout'
import { CITIES } from '../lib/council'

const REST: [string, string, string][] = [
  ['/compare', 'City numbers', `Rent, home values, salaries, taxes and more in all ${CITIES.length} cities`],
  ['/compare/two', 'Two cities side by side', 'Pick any two and see every number'],
  ['/who-voted', 'Who voted how', 'Every person and every vote on one page'],
  ['/together', 'Compare members', 'How often any two vote the same way'],
  ['/power', 'Who runs the city', 'What the mayor, council and city manager can do, and council history'],
  ['/elections', 'Who’s up for election', 'Seats on the ballot in 2027, and the dates to know'],
  ['/ballot', 'Council said, voters said', 'City questions that went on the ballot, and how both sides voted'],
  ['/colleges', 'Colleges', 'Who runs them, what they cost and who graduates. Austin, Brownsville, McAllen and San Antonio so far'],
  ['/patterns', 'Related votes', 'Decisions on the same subject, and what happened after'],
  ['/votes', 'Vote maps', 'How each district voted'],
  ['/quiz', 'Quiz', 'Vote on five real items, then see what council did'],
  ['/districts', 'Find a district', `Every council member in all ${CITIES.length} cities`],
  ['/#full', 'Full home page', 'Map of cities, mayors and related votes'],
  ['/method', 'Sources and methods', 'Where these records come from'],
  ['/report', 'Report an error', 'Tell us if something is wrong'],
]

export default function More() {
  return (
    <Layout title="More" path="/more" description="Everything else on Civics for the People.">
      <h1>More</h1>
      <ul className="doors in-pairs">{REST.map(([href, name, says]) => <li key={href}><Link href={href}><span>{name}<small>{says}</small></span></Link></li>)}</ul>
    </Layout>
  )
}
