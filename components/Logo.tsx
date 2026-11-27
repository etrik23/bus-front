interface LogoProps {
  inverted?: boolean
  className?: string
}

export default function Logo({ inverted = false, className = '' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {}
      <img src="/logo.png" alt="" aria-hidden className="h-10 w-auto max-w-[80px] object-contain" />
      <span className="leading-none">
        <span className={`block font-display text-xl font-bold tracking-tight ${inverted ? 'text-white' : 'text-ink'}`}>
          Chihuahueños
        </span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.28em] ${inverted ? 'text-brand-300' : 'text-brand-600'}`}>
          Viajes
        </span>
      </span>
    </span>
  )
}