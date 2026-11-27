import { ReactNode } from 'react'

interface EmptyStateProps {
  icon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
}

export default function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-sand-300 bg-white/60 px-6 py-14 text-center">
      {icon && <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-sand-200 text-3xl text-ink-600">{icon}</div>}
      <h2 className="text-lg font-bold">{title}</h2>
      {description && <p className="mx-auto mt-1 max-w-md text-ink-500">{description}</p>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  )
}
