import { useEffect, useState } from 'react'
import stats from '../data/stats.json'
import shapes from '../data/shapes.json'
import { byCity, slug, type City, type Vote } from './council'

/** City numbers. Each one was read in a city, county, utility or Census record. When there is no record, `value` is null and the page says so. */
export type Kind = 'Bills' | 'Homes' | 'Income and jobs' | 'Getting around' | 'City hall' | 'People'
export interface Entry {
  value: number | null; note: string; source: string; url: string
  /** What the number was counted on. Two cities get a difference only when these match. */
  basis?: string
  /** Shown when there is no number, in place of "Not found". */
  instead?: string
  /** Goes in front of the number, such as "Up to". */
  before?: string
}
export interface Stat { key: string; group: Kind; ask: string; name: string; format: string; about: string; mine: string; votes: string; cities: Record<City, Entry> }
export const STATS = stats.stats as unknown as Stat[]
/** The day the numbers were last checked. */
export const CHECKED: string = stats.updated
export const KINDS: Kind[] = ['Bills', 'Homes', 'Income and jobs', 'Getting around', 'City hall', 'People']
export const stat = (key: string) => STATS.find((s) => s.key === key)
export const ROWS = Object.keys(STATS[0].cities) as City[]
export const SHAPES = shapes as unknown as Record<City, { outer: string; lines: string; bounds: number[] }>
export const COLOR: Record<City, string> = { 'San Antonio': '#ffe600', Austin: '#ff5c9e', Houston: '#b9a2ff', Dallas: '#9ea3ad', 'Fort Worth': '#c9f0ff', 'El Paso': '#bd8449', 'Corpus Christi': '#a9f0b4', Laredo: '#b3b552', McAllen: '#e2b877', Brownsville: '#ff9b8e', Midland: '#6cb8ff', Odessa: '#8fdc4a', Lubbock: '#e15aff' }

const n = (x: number, d = 0) => x.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })
const FORMAT: Record<string, (x: number) => string> = {
  usd: (x) => `${x < 0 ? '-' : ''}$${n(Math.abs(x))}`, usd2: (x) => `$${n(x, x % 1 ? 2 : 0)}`, num: (x) => n(x), pct: (x) => `${n(x)}%`, pct1: (x) => `${x > 0 ? '+' : ''}${n(x, 1)}%`, pctx1: (x) => `${n(x, 1)}%`, year: String, min: (x) => `${n(x, 1)} min`, dec1: (x) => n(x, 1), dec2: (x) => n(x, 2),
}
export const money = FORMAT.usd
export const write = (s: Stat, x: number) => FORMAT[s.format](x)
/** Property tax is stored as cents per $100 and shown as a yearly bill on a home of this taxable value. */
export const value = (s: Stat, c: City, home: number) => { const v = s.cities[c].value; return v === null ? null : s.key === 'tax' ? (v * home) / 10000 : v }
export const show = (s: Stat, c: City, home: number) => { const v = value(s, c, home), e = s.cities[c]; return v === null ? e.instead ?? 'Not found' : `${e.before ?? ''}${write(s, v)}` }
/** The size of a gap, in the stat's own units. */
export const gap = (s: Stat, z: number) => `${s.format.startsWith('usd') ? '$' : ''}${n(Math.abs(z), s.format === 'usd2' || s.format === 'dec2' ? 2 : s.format.endsWith('1') || s.format === 'min' ? 1 : 0)}`

/** The middle line on the two-city page. It gives a difference only when both cities counted the same thing. */
export function between(s: Stat, a: City, b: City, home: number) {
  const x = value(s, a, home), y = value(s, b, home)
  if (x === null || y === null) return ''
  if (s.cities[a].basis !== s.cities[b].basis) return s.group === 'People' || s.group === 'Income and jobs' ? 'From different survey years' : s.key === 'turnout' ? 'Different kinds of elections' : s.key === 'trash' ? 'Cart sizes differ' : 'Not counted the same way'
  if (write(s, x) === write(s, y)) return 'About the same'
  const more = x > y ? a : b, g = gap(s, x - y)
  if (s.format === 'year') return `${g} year${g === '1' ? '' : 's'} newer in ${more}`
  if (s.format === 'min') return `${g} minutes longer in ${more}`
  return s.key === 'age' ? `${g} years older in ${more}` : s.format.startsWith('pct') ? `${g} point${g === '1' ? '' : 's'} higher in ${more}` : `${g} more in ${more}`
}

/** Subjects grouped for the votes page. Every vote is in exactly one. */
export const SUBJECTS: { key: string; name: string; on: string }[] = [
  { key: 'all', name: 'Everything', on: '' }, { key: 'homes', name: 'Homes and land', on: 'homes and land' }, { key: 'money', name: 'City money', on: 'city money' },
  { key: 'water', name: 'Water and power', on: 'water, power and data centers' }, { key: 'safety', name: 'Police, fire, immigration', on: 'police, fire and immigration' }, { key: 'streets', name: 'Streets', on: 'streets and bridges' },
  { key: 'buildings', name: 'Big buildings', on: 'arenas and big buildings' }, { key: 'life', name: 'Parks, health, shops', on: 'parks, health and shops' }, { key: 'council', name: 'Council rules', on: 'how council runs itself' },
]
const GROUP = new Map<string | null, string>(Object.entries(stats.topics as Record<string, (string | null)[]>).flatMap(([g, ts]) => ts.map((t) => [t, g] as [string | null, string])))
/** A subject nobody has sorted yet goes under Council rules, so it still shows up. */
export const subjectOf = (v: Vote) => GROUP.get(v.topic) ?? 'council'
/** Oldest first. */
export const votesOn = (c: City, subject: string) => byCity(c).filter((v) => subject === 'all' || subjectOf(v) === subject).reverse()
export const onWhat = (subject: string) => SUBJECTS.find((s) => s.key === subject)!.on

export const votedPath = (c: City | null, subject = 'all', vote?: string) => `/who-voted#${c ? slug(c) : 'every-city'}${subject === 'all' ? '' : `+${subject}`}${vote ? `+${vote}` : ''}`
export const twoPath = (a: City, b: City) => `/compare/two#${slug(a)}+${slug(b)}`

/** True on phones and narrow windows. False while the page is being built. */
export function useNarrow(px = 900) {
  const [narrow, set] = useState(false)
  useEffect(() => { const m = window.matchMedia(`(max-width: ${px}px)`), read = () => set(m.matches); read(); m.addEventListener('change', read); return () => m.removeEventListener('change', read) }, [px])
  return narrow
}
/** Reads the part of the address after #, now and whenever it changes. */
export function useAddress(read: (hash: string) => void) {
  useEffect(() => {
    const go = () => read(decodeURIComponent(window.location.hash.slice(1)))
    go(); window.addEventListener('hashchange', go); return () => window.removeEventListener('hashchange', go)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
}
/** Next keeps its own copy of the address and uses it when someone presses Back, so that copy changes too. */
export const setAddress = (hash: string) => { const at = `${window.location.pathname}#${hash}`; window.history.replaceState({ ...window.history.state, url: at, as: at }, '', at) }
