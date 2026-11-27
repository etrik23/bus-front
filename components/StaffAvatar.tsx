interface StaffAvatarProps {
  name: string
  photoUrl?: string | null
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const SIZES = {
  sm: 'h-10 w-10 text-sm',
  md: 'h-14 w-14 text-xl',
  lg: 'h-24 w-24 text-3xl',
  xl: 'h-32 w-32 text-4xl',
}

// Foto de la persona (URL temporal de S3) o, si no tiene, sus iniciales
export default function StaffAvatar({ name, photoUrl, size = 'md', className = '' }: StaffAvatarProps) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  if (photoUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photoUrl}
        alt={`Foto de ${name}`}
        className={`shrink-0 rounded-2xl object-cover ring-2 ring-white shadow-soft ${SIZES[size]} ${className}`}
      />
    )
  }

  return (
    <span
      aria-label={name}
      className={`grid shrink-0 place-items-center rounded-2xl bg-brand-100 font-display font-bold text-brand-700 ${SIZES[size]} ${className}`}
    >
      {initials}
    </span>
  )
}
