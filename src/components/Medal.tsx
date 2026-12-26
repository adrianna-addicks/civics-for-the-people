export type Tone = 'yes' | 'no' | 'other' | 'passed' | 'failed' | 'seat'

/** A Fiesta-style medal with a word or a count on its face. */
export function Medal({ tone, big, small, size }: { tone: Tone; big: string; small?: string; size?: 'large' }) {
  return (
    <span className={`medal ${tone}${size ? ` ${size}` : ''}${/[a-z ]{4}/i.test(big) ? ' long' : ''}`}>
      <span className="medal-big">{big}</span>
      {small && <span className="medal-small">{small}</span>}
    </span>
  )
}

/** Outcomes get their own look, so they are never mistaken for a member's yes or no. */
export const outcomeMedal = (v: { passed: boolean; tally: { yes: number; no: number } }) =>
  ({ tone: (v.passed ? 'passed' : 'failed') as Tone, big: `${v.tally.yes}\u2060\u2013\u2060${v.tally.no}`, small: v.passed ? 'Passed' : 'Failed' })
