import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import { Card } from '../components/Card'
import { DecisionRow } from '../components/DecisionRow'
import { Kpi } from '../components/Kpi'
import { Layout } from '../components/Layout'
import { Ladder } from '../components/Ladder'
import { Maps } from '../components/Maps'
import { Tab } from '../components/Tab'
import { byCity, data, districtNumber, meetings, membersOf, slug } from '../lib/council'

const votes = byCity('San Antonio')
const close = votes.filter((v) => Math.abs(v.tally.yes - v.tally.no) === 1)
const official = votes.filter((v) => v.official)

const START = [
  ['/districts', 'Who represents me?', 'Find your district and see how your seat voted.'],
  ['/decisions/sa-2026-09-17-budget', 'Why did the city’s property tax rate go up?', 'The 2027 budget vote, and all eleven reasons.'],
  ['/arena', 'Who is paying for the arena?', 'What has been proposed, approved, signed and paid.'],
  ['/decisions', 'What did council decide?', 'Every split vote on file, in plain words.'],
  ['/votes', 'Who votes together?', 'Follow one member, or see the whole council.'],
  ['/quiz', 'What would I have done?', 'Five real votes. You go first.'],
]

export default function Home() {
  const router = useRouter()
  // Links shared before December 26, 2026 pointed at sections of this page.
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return
    const vote = data.votes.find((v) => v.id === hash), member = data.officials.find((o) => `member-${slug(o.id)}` === hash)
    if (vote) router.replace(`/decisions/${vote.id}`)
    else if (member) router.replace(`/members/${slug(member.id)}`)
    else if (hash === 'austin' || hash === 'san-antonio') router.replace(`/votes#${hash}`)
  }, [router])

  return (
    <Layout title="Civics for the People" path="/" description="Find out who represents you, what they voted for, what it costs, and what happens after a decision is made." className="home">
      <div className="band cover">
        <div className="cover-words">
          <h1>You live here. You should know how it works.</h1>
          <div>
            <h2><Link href="/arena" className="slab">Who’s Picking Up the Check?</Link></h2>
            <p>The Spurs want a new downtown arena. Here is who would pay, and how much of it is settled.</p>
            <p className="go"><Link href="/arena" className="primary">Open the arena case file</Link><Link href="/districts">Find your district</Link></p>
          </div>
        </div>
        <Tab />
      </div>

      <section aria-labelledby="start" className="band questions">
        <h2 id="start">What Do You Want to Know?</h2>
        <ul className="start">
          {START.map(([href, q, a]) => <li key={href}><Link href={href}><span className="q">{q}</span><span className="a">{a}</span></Link></li>)}
        </ul>
      </section>

      <section aria-labelledby="maps" className="band mapped">
        <h2 id="maps">Get on the Map</h2>
        <Maps />
      </section>

      <section aria-labelledby="seats" className="band lineup">
        <h2 id="seats">Collect All Eleven</h2>
        <p className="lede">They work for you. Ten represent a district, and Mayor Gina Ortiz Jones is elected by the whole city. Each has one vote. The numbers count {votes.length} votes that split the council. “Other” means abstained, recused, away or not yet in the seat.</p>
        <ul className="deck">
          {[...membersOf('San Antonio')].sort((x, y) => districtNumber(x) - districtNumber(y)).map((m) => <li key={m.id}><Card member={m} /></li>)}
          <li><Link href="/quiz" className="card you"><span className="card-top"><b>?</b><span>Your seat</span></span><span className="you-ask">How would you vote?</span><span className="card-name">You</span><span className="card-stats"><span>Take the quiz</span></span></Link></li>
        </ul>
      </section>

      <section aria-labelledby="recent">
        <h2 id="recent">They Didn’t All Agree</h2>
        <ul className="entries">{votes.slice(0, 5).map((v) => <DecisionRow key={v.id} vote={v} />)}</ul>
        <p><Link href="/decisions">See every decision on file</Link></p>
      </section>

      <section aria-labelledby="numbers">
        <h2 id="numbers">What’s on File</h2>
        <div className="kpis">
          <Kpi value={`${votes.length}`} label={`votes that split San Antonio’s council, from ${meetings(votes)} meetings`}
            how="Votes since August 2025 where members divided on the arena, the budget, data centers, the censure of the mayor or immigration, and a named roll call could be found."
            not="How often the council disagrees. Most council votes are unanimous, and not every split vote has been added yet." />
          <Kpi value={`${close.length} of ${votes.length}`} label="were decided by a single vote"
            how="Votes where yes and no differed by exactly one." not="Whether one person was “the deciding vote.” Every member on the winning side was equally needed." />
          <Kpi value={`${official.length} of ${votes.length}`} label="come from the city’s own records"
            how="Roll calls taken from city minutes or a vote sheet. The rest come from news coverage and are marked provisional."
            not="Whether the minutes themselves are free of mistakes. Where records disagree, the page says so." />
          <Kpi value="$489 million" label="is the most the city has proposed to pay toward a Spurs arena"
            how="The cap in the August 2025 term sheet: $489 million or 38% of the arena’s cost, whichever is less."
            not="What has been spent. The term sheet is not binding, and the final agreements had not been signed as of November 2026." />
        </div>
      </section>

      <section aria-labelledby="after">
        <h2 id="after">A Yes Isn’t a Check</h2>
        <p className="lede">Approving a project and paying for it are different things. Here is how far each piece of the arena money has actually gone.</p>
        <Ladder />
        <p><Link href="/arena">Open the arena case file</Link></p>
      </section>
    </Layout>
  )
}
