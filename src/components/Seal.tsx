import type { ReactNode } from 'react'

export type Tone = 'yes' | 'no' | 'other' | 'red'

/** An engraved rosette with a few words at its center. */
export function Seal({ tone, big, small, size }: { tone: Tone; big: ReactNode; small?: ReactNode; size?: 'large' }) {
  const long = typeof big === 'string' && /[a-z ]{4}/i.test(big)
  return (
    <span className={`seal ${tone}${size ? ` ${size}` : ''}${long ? ' long' : ''}`}>
      <span className="seal-big">{big}</span>
      {small && <span className="seal-small">{small}</span>}
    </span>
  )
}

export const outcomeSeal = (v: { passed: boolean; tally: { yes: number; no: number } }) =>
  ({ tone: (v.passed ? 'yes' : 'no') as Tone, big: `${v.tally.yes}\u2060\u2013\u2060${v.tally.no}`, small: v.passed ? 'Passed' : 'Failed' })
