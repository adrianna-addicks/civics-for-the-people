// Draws the picture people see when they share a link: one for every vote, and one for the site. Runs before each build.
// Cards show the count and never name a member. Names are on the vote's own page, next to the sources.
import { createRequire } from 'node:module'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const { ImageResponse } = createRequire(import.meta.url)('next/og')
const { votes, officials } = JSON.parse(readFileSync(new URL('../src/data/council.json', import.meta.url)))
const dir = new URL('../public/cards/', import.meta.url)
const font = (file, name, weight, style = 'normal') => ({ name, weight, style, data: readFileSync(new URL(`fonts/${file}.ttf`, import.meta.url)) })
const fonts = [font('kanit', 'Kanit', 900, 'italic'), font('barlow-600', 'Barlow', 600), font('barlow-800', 'Barlow', 800), font('marker', 'Marker', 400)]

// The same color each city has on the site.
const COLOR = { 'San Antonio': '#ffe600', Austin: '#ff5c9e', Houston: '#b9a2ff', Dallas: '#9ea3ad', 'Fort Worth': '#c9f0ff', 'El Paso': '#bd8449', 'Corpus Christi': '#a9f0b4', Laredo: '#b3b552', McAllen: '#e2b877', Brownsville: '#ff9b8e', Midland: '#6cb8ff', Odessa: '#8fdc4a' }
const INK = '#15121c', SKY = '#35d3c3'
const MONTHS = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.']
const day = (d) => `${MONTHS[Number(d.slice(5, 7)) - 1]} ${Number(d.slice(8))}, ${d.slice(0, 4)}`

const el = (style, ...children) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children: children.length === 1 ? children[0] : children } })
const LOUD = { fontFamily: 'Kanit', fontStyle: 'italic', fontWeight: 900, letterSpacing: '-0.03em', textTransform: 'uppercase' }
const sign = (text, size, color, background, turn) => el({ ...LOUD, fontSize: size, lineHeight: 1, padding: `${size * 0.1}px ${size * 0.3}px ${size * 0.16}px`, color, background, border: `5px solid ${INK}`, transform: `rotate(${turn}deg)` }, text)
const wordmark = (size, tag) => el({ alignItems: 'center' },
  el({ ...LOUD, fontSize: size, lineHeight: 1 }, 'Civics'),
  el({ marginLeft: size / 4, padding: `${size * 0.08}px ${size / 4}px ${size * 0.12}px`, fontFamily: 'Marker', fontWeight: 400, fontSize: size / 2, lineHeight: 1.1, background: tag, transform: 'rotate(-3deg)' }, 'for the People'))
const foot = (tag) => el({ alignItems: 'center', justifyContent: 'space-between', paddingTop: 18, borderTop: `5px solid ${INK}` }, wordmark(38, tag), el({ fontSize: 26, fontWeight: 800 }, 'civicsforthepeople.org'))
const page = (background, ...children) => el({ width: '100%', height: '100%', flexDirection: 'column', justifyContent: 'space-between', padding: '44px 52px 40px', color: INK, background, fontFamily: 'Barlow', fontWeight: 600 }, ...children)

async function draw(name, body) {
  const res = new ImageResponse(body, { width: 1200, height: 630, fonts })
  writeFileSync(new URL(`${name}.png`, dir), Buffer.from(await res.arrayBuffer()))
}

/** Counts whoever held each seat that day, the same way the vote's page does. */
function recused(v) {
  const others = new Map([...(v.temporary ? [v.temporary] : []), ...(v.former ?? [])].map((o) => [o.holds, o.vote]))
  return officials.filter((o) => o.city === v.city && (others.get(o.id) ?? v.votes[o.id]) === 'recused').length
}

function card(v) {
  const out = recused(v), n = v.title.length, size = n > 46 ? 60 : n > 34 ? 66 : n > 20 ? 76 : 88
  // Some laws need more than one vote. Same test as stageOf in src/lib/council.ts.
  const early = v.passed && (/first (of two votes|vote)\b|ahead to a final vote/.test(v.outcome) ? 'first' : /second of three votes/.test(v.outcome) ? 'second' : null)
  return page(COLOR[v.city],
    el({ alignItems: 'center', justifyContent: 'space-between' },
      el({ ...LOUD, fontSize: 32, lineHeight: 1.1, padding: '5px 18px 8px', color: '#fff', background: INK }, `${v.city} council`),
      el({ fontSize: 26, fontWeight: 800 }, v.official ? day(v.date) : `${day(v.date)}, from news coverage`)),
    el({ ...LOUD, fontSize: size, lineHeight: 0.98, maxWidth: 1090 }, v.title),
    el({ alignItems: 'center', gap: 22 },
      sign(`${v.passed ? 'Passed' : 'Failed'} ${v.tally.yes}–${v.tally.no}`, 60, '#fff', INK, -2),
      ...(v.tally.abstain ? [sign(`${v.tally.abstain} abstained`, 42, INK, '#ffe600', 1.5)] : []),
      ...(out ? [sign(`${out} recused`, 42, INK, '#ff5c9e', -1.5)] : [])),
    el({ fontSize: 29 }, early ? `This was the ${early} vote, not the last one. See what happened next.` : /vetoed/.test(v.outcome) ? 'The mayor vetoed it afterward. See what happened next.' : 'See who said yes, who said no and who sat it out.'),
    foot('#fff'))
}

mkdirSync(dir, { recursive: true })
await draw('home', page(SKY,
  el({ fontFamily: 'Marker', fontWeight: 400, fontSize: 44, transform: 'rotate(-1.5deg)' }, 'Oh, you just stumbled in?'),
  el({ ...LOUD, flexDirection: 'column', fontSize: 76, lineHeight: 0.95 }, el({}, 'Your city council voted.'), el({}, 'You should be informed.')),
  el({ alignItems: 'center', gap: 16 }, sign('Voted yes.', 46, '#fff', INK, -2), sign('Voted no.', 46, INK, '#fff', 1.5), sign('Abstained.', 40, INK, '#ffe600', -1.5), sign('Recused.', 40, INK, '#ff5c9e', 2)),
  foot('#ff5c9e')))
for (const v of votes) await draw(v.id, card(v))
console.log(`Drew ${votes.length + 1} share cards.`)
