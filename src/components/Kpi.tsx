import type { ReactNode } from 'react'

interface Props { value: string; label: string; how: string; not: string; children?: ReactNode }

/** A number with its meaning attached: what it counts, and what it cannot tell you. */
export function Kpi({ value, label, how, not }: Props) {
  return (
    <div className="kpi">
      <p className="value">{value}</p>
      <p className="label">{label}</p>
      <details>
        <summary>How to read this</summary>
        <p><strong>How it is counted.</strong> {how}</p>
        <p><strong>What it can’t tell you.</strong> {not}</p>
      </details>
    </div>
  )
}
