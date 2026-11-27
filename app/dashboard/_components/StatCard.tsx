import { ReactNode } from 'react'

interface StatCardProps {
  icon: ReactNode
  label: string
  value: string | number
  hint?: string
  tone?: 'brand' | 'teal' | 'amber' | 'ink'
}

const TONES = {
  brand: 'bg-brand-100 text-brand-700',
  teal: 'bg-teal-100 text-teal-700',
  amber: 'bg-amber-100 text-amber-700',
  ink: 'bg-ink/10 text-ink',
}

export default function StatCard({ icon, label, value, hint, tone = 'brand' }: StatCardProps) {
  return (
    <div className="rounded-3xl border border-sand-300 bg-white p-5 shadow-soft">
      <span className={`grid h-11 w-11 place-items-center rounded-2xl text-xl ${TONES[tone]}`}>{icon}</span>
      <p className="mt-4 font-display text-3xl font-bold">{value}</p>
      <p className="text-sm font-semibold text-ink-600">{label}</p>
      {hint && <p className="mt-0.5 text-xs text-ink-500">{hint}</p>}
    </div>
  )
}
