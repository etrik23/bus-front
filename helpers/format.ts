// México opera todo el año en UTC-6 (Centro). Se usa una zona fija para que el servidor
// (que en Docker está en UTC) y el navegador muestren siempre la misma hora.
const TZ = 'America/Mexico_City'
const TZ_OFFSET = '-06:00'

const time = new Intl.DateTimeFormat('es-MX', { timeZone: TZ, hour: 'numeric', minute: '2-digit', hour12: true })
const day = new Intl.DateTimeFormat('es-MX', { timeZone: TZ, weekday: 'short', day: 'numeric', month: 'short' })
const full = new Intl.DateTimeFormat('es-MX', {
  timeZone: TZ,
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
})
const money = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export const formatTime = (iso: string) => time.format(new Date(iso))
export const formatDay = (iso: string) => day.format(new Date(iso))
export const formatDateTime = (iso: string) => full.format(new Date(iso))
export const formatMoney = (value: number) => money.format(value)

export function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest} min`
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`
}

/** "2026-12-20T08:00" (datetime-local, hora de México) -> ISO UTC para el API */
export function toApiDate(localValue: string) {
  return new Date(`${localValue}:00${TZ_OFFSET}`).toISOString()
}

/** Fecha de hoy en México como YYYY-MM-DD (para el atributo min de los inputs) */
export function todayInput() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date())
}

/** Valor para un <input type="datetime-local"> a partir de un ISO */
export function toInputDateTime(iso: string) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(iso))
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? ''
  return `${get('year')}-${get('month')}-${get('day')}T${get('hour')}:${get('minute')}`
}

export function generatePassword(length = 12) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'
  const values = crypto.getRandomValues(new Uint32Array(length))
  return Array.from(values, (value) => chars[value % chars.length]).join('')
}
