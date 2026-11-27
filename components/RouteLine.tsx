// Línea de viaje: salida ──── 🚌 ──── llegada
export default function RouteLine({ duration }: { duration: string }) {
  return (
    <div className="flex min-w-[96px] flex-1 flex-col items-center gap-1 px-2">
      <span className="text-xs font-medium text-ink-500">{duration}</span>
      <div className="flex w-full items-center">
        <span className="h-2.5 w-2.5 rounded-full border-2 border-brand-600 bg-white" />
        <span className="h-0.5 flex-1 bg-gradient-to-r from-brand-600 to-ink-500 opacity-40" style={{ backgroundSize: '8px 2px' }} />
        <svg viewBox="0 0 24 24" className="mx-1 h-5 w-5 text-brand-600" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="4" y="5" width="16" height="12" rx="3" />
          <path d="M4 11h16M8 17v2M16 17v2" />
        </svg>
        <span className="h-0.5 flex-1 bg-gradient-to-r from-ink-500 to-brand-600 opacity-40" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />
      </div>
    </div>
  )
}
