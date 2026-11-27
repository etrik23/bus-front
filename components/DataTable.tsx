import { ReactNode } from 'react'

// Tabla simple y responsiva (se desplaza horizontalmente en pantallas chicas)
export function TableCard({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-sand-300 bg-white shadow-soft">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">{children}</table>
      </div>
    </div>
  )
}

export function Th({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return (
    <th className={`bg-sand-50 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-ink-500 ${className}`}>
      {children}
    </th>
  )
}

export function Td({ children, className = '', colSpan }: { children?: ReactNode; className?: string; colSpan?: number }) {
  return (
    <td colSpan={colSpan} className={`border-t border-sand-200 px-4 py-3 align-middle ${className}`}>
      {children}
    </td>
  )
}
