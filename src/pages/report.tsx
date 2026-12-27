import { useState } from 'react'
import { EMAIL, Layout } from '../components/Layout'

export default function Report() {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const copy = async () => { try { await navigator.clipboard.writeText(EMAIL); setState('copied') } catch { setState('failed') } }
  return (
    <Layout title="Report an error" path="/report" description="Found a mistake, or named on this site and want to respond? Here is how to reach us.">
      <h1>See something wrong?</h1>
      <p className="intro">Tell us. If you’re named on this site, you can also ask for a correction or for added context.</p>
      <p className="report-email">{EMAIL}</p>
      <p className="report-go">
        <a className="primary" href={`mailto:${EMAIL}?subject=${encodeURIComponent('Something to fix on Civics for the People')}`}>Write an email</a>
        <button onClick={copy}>{state === 'copied' ? 'Address copied' : 'Copy the address'}</button>
        <span className="sr" aria-live="polite">{state === 'copied' ? 'Address copied' : state === 'failed' ? 'Copying is blocked in this browser.' : ''}</span>
      </p>
      <section aria-labelledby="include">
        <h2 id="include">What helps</h2>
        <ul className="plain">
          <li><strong>Where it is.</strong> The page, or the name of the vote.</li>
          <li><strong>What’s wrong.</strong> One sentence is plenty.</li>
          <li><strong>How you know.</strong> A link to city minutes, a vote sheet or a news story, if you have one.</li>
        </ul>
      </section>
    </Layout>
  )
}
