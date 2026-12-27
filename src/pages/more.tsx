import Link from 'next/link'
import { Layout } from '../components/Layout'

const REST: [string, string, string][] = [
  ['/power', 'Who runs the city?', 'What the mayor, council and city manager can do, and how it got that way'],
  ['/patterns', 'Who votes together?', 'Who agrees, who doesn’t, and which decisions clash'],
  ['/votes', 'Vote maps', 'See any vote on a map of the districts'],
  ['/quiz', 'Take the quiz', 'Five real votes. What would you have done?'],
  ['/districts', 'Find a district', 'Every council member in both cities'],
  ['/#full', 'The big front page', 'Maps, trading cards and matchups'],
  ['/method', 'How we know', 'Where these records come from'],
  ['/report', 'Report an error', 'Tell us if something is wrong'],
]

export default function More() {
  return (
    <Layout title="More" path="/more" description="Everything else on Civics for the People.">
      <h1>More</h1>
      <ul className="doors">{REST.map(([href, name, says]) => <li key={href}><Link href={href}><span>{name}<small>{says}</small></span></Link></li>)}</ul>
    </Layout>
  )
}
