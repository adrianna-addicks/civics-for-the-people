import { CITIES, type City } from '../lib/council'
import { COLOR } from '../lib/stats'
import { POWER, POWER_SOURCES, SHOP } from '../lib/power-company'
import { CityShape } from './CityShape'

/** Who can pick their power company, shown above the electric bills. */
export function PowerChoice({ city, onPick }: { city: City; onPick: (c: City) => void }) {
  const here = POWER[city], list = (pick: boolean) => CITIES.filter((c) => POWER[c].pick === pick)
  const button = (c: City) => { const p = POWER[c]; return <li key={c}><button type="button" aria-pressed={c === city} style={{ '--c': COLOR[c] } as React.CSSProperties} onClick={() => onPick(c)}><CityShape city={c} /><span>{c}{!p.pick && <small>{p.name}</small>}</span></button></li> }
  return (
    <section className="power-choice" aria-labelledby="pick-power">
      <h3 id="pick-power">Can you pick your power company?</h3>
      <p className="power-here">{here.pick ? <><b>In {city}, yes.</b> You shop for a company and a plan. City council doesn’t set the price.</> : <><b>In {city}, no.</b> {here.name} is the power company. {here.owner}</>}</p>
      <div>
        <div><h4>Yes, you pick</h4><ul>{list(true).map(button)}</ul></div>
        <div><h4>No, there’s one company</h4><ul>{list(false).map(button)}</ul></div>
      </div>
      <p>In the “yes” cities, you can compare plans on the state’s free site, <a href={SHOP} target="_blank" rel="noreferrer">powertochoose.org</a>. This is how it works for most homes. If an electric co-op serves your street, you usually can’t pick.</p>
      <p className="from">From: {POWER_SOURCES.map((s, i) => <span key={s.url}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="noreferrer">{s.name}</a></span>)}</p>
    </section>
  )
}
