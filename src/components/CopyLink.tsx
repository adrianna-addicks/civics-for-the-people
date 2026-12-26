import { useState } from 'react'

/** Copies an address that opens this exact vote or member. */
export function CopyLink({ id, label }: { id: string; label: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const address = () => `${window.location.origin}/#${id}`
  const copy = async () => {
    try { await navigator.clipboard.writeText(address()); setState('copied') } catch { setState('failed') }
  }
  return (
    <p className="copy">
      <button onClick={copy}>{state === 'copied' ? 'Link copied' : label}</button>
      <span aria-live="polite">{state === 'copied' ? <span className="sr">Link copied</span> : state === 'failed' ? address() : ''}</span>
    </p>
  )
}
