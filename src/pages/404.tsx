import Link from 'next/link'
import { Layout } from '../components/Layout'

export default function NotFound() {
  return (
    <Layout title="Page not found" path="/404" description="This page does not exist or has moved.">
      <h1>Page not found</h1>
      <p className="intro">The address may be wrong, or the page may have moved.</p>
      <ul className="plain">
        <li><Link href="/">Pick your city</Link></li>
        <li><Link href="/decisions">Look up a vote</Link></li>
        <li><Link href="/districts">Find your council member</Link></li>
        <li><Link href="/report">Report a broken link</Link></li>
      </ul>
    </Layout>
  )
}
