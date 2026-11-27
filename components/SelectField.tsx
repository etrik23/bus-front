import { ReactNode } from 'react'

interface SelectFieldProps {
  label: string
  name: string
  children: ReactNode
  defaultValue?: string
  required?: boolean
  className?: string
}

// Select nativo con el mismo aspecto que los Input de NextUI (siempre viaja en el FormData)
export default function SelectField({ label, name, children, defaultValue, required, className = '' }: SelectFieldProps) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium text-ink-700">
        {label}
        {required && <span className="text-danger"> *</span>}
      </span>
      <select
        name={name}
        defaultValue={defaultValue}
        required={required}
        className="h-12 w-full rounded-xl border-2 border-transparent bg-default-100 px-3 text-sm outline-none transition-colors hover:bg-default-200 focus:border-brand-500 focus:bg-white"
      >
        {children}
      </select>
    </label>
  )
}
