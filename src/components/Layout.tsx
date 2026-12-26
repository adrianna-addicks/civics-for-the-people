import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import type { ReactNode } from 'react'
import { data, formatDate } from '../lib/council'

export const SITE = 'https://civics-for-the-people-xfny.vercel.app'
export const ISSUES = 'https://github.com/adrianna-addicks/civics-for-the-people/issues'

const NAV = [['/districts', 'Districts'], ['/decisions', 'Decisions'], ['/votes', 'Who votes together'], ['/arena', 'Arena case file'], ['/quiz', 'Quiz'], ['/method', 'How we know']]

interface Props { title: string; description: string; path: string; image?: string; children: ReactNode; className?: string }

export function Layout({ title, description, path, image = '/share.png', children, className }: Props) {
  const at = useRouter().pathname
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
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <a className="skip" href="#main">Skip to the page</a>
      <div className={path === '/' ? 'masthead cover-top' : 'masthead'}><div className="masthead-in">
        <Link href="/" className="wordmark"><span>Civics</span> <span className="scrawl">for the People</span></Link>
        <nav aria-label="Main">
          {NAV.map(([href, label]) => <Link key={href} href={href} aria-current={at === href || at.startsWith(`${href}/`) ? 'page' : undefined}>{label}</Link>)}
        </nav>
      </div></div>
      <main id="main" className={className}>{children}</main>
      <footer><div className="footer-in">
        <p>Run by Adrianna Addicks, a San Antonio resident. Records updated {formatDate(data.asOf)}.</p>
        <p><Link href="/method">How we know</Link> <Link href="/method#corrections">Corrections</Link> <a href={ISSUES} target="_blank" rel="noreferrer">Report an error</a></p>
      </div></footer>
    </>
  )
}
