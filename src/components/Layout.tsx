import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { data, formatDate, type City } from '../lib/council'
import { HAS_COLLEGES, powerPath } from '../lib/links'
import { usePlace } from '../lib/place'
import { PhoneBar, PhoneTabs } from './Phone'

export const SITE = 'https://www.civicsforthepeople.org'
export const EMAIL = 'hello@civicsforthepeople.org'

/** The same choices everywhere, in words that say what is inside. `also` lists pages that belong under each one. `under` keeps a page out of the top menu and lights up another choice instead. */
const NAV: { href: string; label: string; ask: string; says: string; also: string[]; under?: string }[] = [
  { href: '/districts', label: 'Council members', ask: 'Find my council member', says: 'Search by district', also: ['/members'] },
  { href: '/decisions', label: 'Votes', ask: 'Look up a vote', says: 'By subject, newest first', also: ['/votes'] },
  { href: '/who-voted', label: 'Who voted how', ask: 'Who voted how', says: 'Every person, every vote, on one page', also: ['/together'] },
  { href: '/compare', label: 'City numbers', ask: 'City numbers', says: 'Rent, home values, salaries, taxes and more', also: [] },
  { href: '/power', label: 'Who runs the city', ask: 'Who runs the city', says: 'What the mayor, council and city manager do', also: [] },
  { href: '/elections', label: 'Elections', ask: 'Who’s up for election', says: 'Seats on the ballot in 2027, and the dates', also: [] },
  { href: '/ballot', label: 'Council said, voters said', ask: 'Council said, voters said', says: 'City questions on the ballot, and how both sides voted', also: [], under: '/elections' },
  { href: '/colleges', label: 'Colleges', ask: 'Colleges and universities', says: 'Who runs them, what they cost and who graduates', also: [], under: '/more' },
  { href: '/more', label: 'More', ask: 'More', says: '', also: ['/patterns', '/quiz', '/method', '/report'] },
]

/** Big plain choices for the computer pages. `not` leaves out the page you are on. */
export function Doors({ not, city }: { not?: string; city?: City }) {
  const own = city && powerPath(city)
  return <ul className="doors in-row">{NAV.filter((n) => n.href !== '/more' && n.href !== not && (n.href !== '/colleges' || !city || HAS_COLLEGES.includes(city))).map((n) => <li key={n.href}><Link href={own && n.href === '/power' ? own : n.href}><span>{n.ask}<small>{city === 'Houston' && n.href === '/power' ? 'What the mayor and council do' : n.says}</small></span></Link></li>)}</ul>
}

interface Props { title: string; description: string; path: string; image?: string; children: ReactNode; className?: string
  /** What a phone shows first. The computer page is one tap away at #full. */
  phone?: ReactNode
  /** For long pages: a phone gets this list and opens one part at a time. */
  doors?: Door[]; lead?: ReactNode }

export interface Door { id: string; name: string; says?: string }

export function Layout({ title, description, path, image = '/cards/home.png', children, className, phone, doors, lead }: Props) {
  const { pathname: at, events } = useRouter(), { city: saved } = usePlace()
  const main = useRef<HTMLElement>(null)
  const short = !!(phone || doors)
  const [open, setOpen] = useState<string | null>(null)

  // Only phones use this. #full opens the whole page, and any other address opens the part it points to.
  useEffect(() => {
    if (!short) return
    const read = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1))
      main.current?.querySelectorAll('[data-open]').forEach((e) => e.removeAttribute('data-open'))
      const el = hash ? document.getElementById(hash) : null
      let top = el && main.current?.contains(el) ? el : null
      while (top && top.parentElement !== main.current) top = top.parentElement
      top?.setAttribute('data-open', '')
      const now = hash === 'full' ? 'full' : top ? hash : null
      setOpen(now)
      if (!window.matchMedia('(max-width: 760px)').matches) return
      requestAnimationFrame(() => (!top || top.getAttribute('aria-labelledby') === hash ? window.scrollTo(0, 0) : el!.scrollIntoView()))
    }
    if (window.location.hash) read()
    window.addEventListener('hashchange', read)
    events.on('hashChangeComplete', read)
    return () => { window.removeEventListener('hashchange', read); events.off('hashChangeComplete', read) }
  }, [path, short, doors, events])

  const mode = !short ? undefined : !open ? 'short' : open === 'full' ? 'full' : 'one'
  const next = doors && doors[doors.findIndex((d) => d.id === open) + 1]
  const here = NAV.find((n) => [n.href, ...n.also].some((h) => at === h || at.startsWith(`${h}/`)))
  const full = path === '/' ? title : `${title} | Civics for the People`
  return (
    <>
      <Head>
        <title>{full}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="canonical" href={SITE + path} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE + path} />
        <meta property="og:image" content={SITE + image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={image === '/cards/home.png' ? 'Your city council voted. You should be informed.' : title} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <PhoneBar home={path === '/'} />
      <a className="skip" href="#main">Skip to the page</a>
      <div className={path === '/' ? 'masthead cover-top' : 'masthead'}><div className="masthead-in">
        <Link href="/" className="wordmark"><span>Civics</span> <span className="scrawl">for the People</span></Link>
        <nav aria-label="Main">
          {NAV.filter((n) => !n.under).map((n) => <Link key={n.href} href={n.href === '/power' ? powerPath(saved) : n.href} aria-current={n === here ? 'page' : n.href === here?.under ? 'true' : undefined}>{n.label}</Link>)}
        </nav>
      </div></div>
      {short && mode === 'short' && (
        <main className="phone">
          {phone ?? <><h1>{title}</h1>{lead && <p className="tell">{lead}</p>}<ul className="doors">{doors!.map((d) => <li key={d.id}><a href={`#${d.id}`}><span>{d.name}{d.says && <small>{d.says}</small>}</span></a></li>)}</ul></>}
        </main>
      )}
      {short && mode !== 'short' && <p className="phone-back"><a href="#start">Back</a></p>}
      <main id="main" ref={main} className={className} data-phone={mode}>{children}</main>
      {mode === 'one' && <p className="phone-next">{next && doors!.some((d) => d.id === open) ? <a href={`#${next.id}`}>Next: {next.name}</a> : <a href="#start">{doors ? 'Back to the list' : 'Back to the summary'}</a>}</p>}
      {path !== '/' && path !== '/more' && !path.startsWith('/cities') && <aside className="keep-going" aria-labelledby="keep-going"><h2 id="keep-going">Other pages</h2><Doors not={here?.href} city={saved ?? undefined} /></aside>}
      <footer><div className="footer-in">
        <p>Run by Adrianna Addicks, a San Antonio resident. Records updated {formatDate(data.asOf)}.</p>
        <p><Link href="/method">Sources and methods</Link> <Link href="/report">Report an error</Link></p>
      </div></footer>
      <PhoneTabs />
    </>
  )
}
