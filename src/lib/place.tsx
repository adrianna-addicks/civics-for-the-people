import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { data, slug, type City } from './council'

/** Where the reader lives, kept only on their own phone. Nothing is sent anywhere. */
interface Saved { city: City | null; members: Partial<Record<City, string>> }
interface Place extends Saved { member: string | null; setCity: (c: City) => void; setMember: (id: string) => void }

const KEY = 'place'
const Context = createContext<Place>({ city: null, members: {}, member: null, setCity: () => {}, setMember: () => {} })
export const usePlace = () => useContext(Context)

/** Runs before the page is drawn, so a returning reader never sees the first question flash by. */
export const EARLY = `try{var p=JSON.parse(localStorage.getItem('${KEY}'));if(p&&p.city)document.documentElement.dataset.city=p.city==='Austin'?'austin':'san-antonio'}catch(e){}`

export function PlaceProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<Saved>({ city: null, members: {} })
  useEffect(() => {
    try {
      const p = JSON.parse(window.localStorage.getItem(KEY) ?? 'null') as Saved | null
      if (p?.city) setSaved({ city: p.city, members: p.members ?? {} })
    } catch { /* Storage can be blocked. The site still works, it just asks again. */ }
  }, [])
  const value = useMemo<Place>(() => {
    const keep = (p: Saved) => {
      setSaved(p)
      if (p.city) document.documentElement.dataset.city = slug(p.city)
      try { window.localStorage.setItem(KEY, JSON.stringify(p)) } catch { /* as above */ }
    }
    const id = saved.city ? saved.members[saved.city] : undefined
    return {
      ...saved,
      member: data.officials.some((o) => o.id === id) ? id! : null,
      setCity: (city) => keep({ ...saved, city }),
      setMember: (m) => { const city = data.officials.find((o) => o.id === m)!.city; keep({ city, members: { ...saved.members, [city]: m } }) },
    }
  }, [saved])
  return <Context.Provider value={value}>{children}</Context.Provider>
}
