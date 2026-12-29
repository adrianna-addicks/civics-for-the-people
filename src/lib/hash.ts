import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

/** What follows the # in the address, kept up to date for links, Back, and the menu. */
export function useHash() {
  const [hash, setHash] = useState(''), { events } = useRouter()
  useEffect(() => {
    const read = () => setHash(decodeURIComponent(window.location.hash.slice(1)))
    read()
    window.addEventListener('hashchange', read)
    events.on('hashChangeComplete', read)
    return () => { window.removeEventListener('hashchange', read); events.off('hashChangeComplete', read) }
  }, [events])
  return hash
}
