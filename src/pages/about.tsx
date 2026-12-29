import Link from 'next/link'
import { EMAIL, Layout } from '../components/Layout'
import { CITIES } from '../lib/council'

export default function About() {
  return (
    <Layout title="About this site" path="/about" description="Who runs Civics for the People, who pays for it, how votes are picked and how to reach us.">
      <h1>About this site</h1>
      <p className="intro">Civics for the People shows how city council members vote in {CITIES.length} Texas cities, and links to the records.</p>
      <section aria-labelledby="who">
        <h2 id="who">Who runs it</h2>
        <p>Adrianna Addicks, a San Antonio resident, runs this site and pays for it herself. No city runs it, and it has no ads.</p>
      </section>
      <section aria-labelledby="picked">
        <h2 id="picked">How votes are picked</h2>
        <p>The rule is the same in every city: list every vote where at least one member said yes and at least one said no. Subjects are not picked. They are labels added afterward to help you search.</p>
        <p><Link href="/method#choose">What was searched in each city</Link></p>
      </section>
      <section aria-labelledby="quotes">
        <h2 id="quotes">Votes and reasons</h2>
        <p>Votes come from city records, except a few marked as from the news. Reasons come from meeting records and news coverage, reworded and linked. If only one side’s reason was found, the page says so.</p>
      </section>
      <section aria-labelledby="reach">
        <h2 id="reach">Questions and corrections</h2>
        <p>Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. If you’re named here, you can ask for a correction or for added context. <Link href="/report">What to include</Link></p>
      </section>
    </Layout>
  )
}
