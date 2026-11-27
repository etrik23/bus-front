'use client'
import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button, Input } from '@nextui-org/react'
import { LuClock, LuTicket, LuX } from 'react-icons/lu'
import { toast } from 'sonner'
import { Seat, Trip } from '@/entities'
import { MAX_SEATS } from '@/constants'
import { formatMoney } from '@/helpers/format'
import holdSeats from '@/actions/seats/hold'
import releaseSeats from '@/actions/seats/release'
import purchaseTickets from '@/actions/tickets/purchase'

interface SeatPickerProps {
  trip: Trip
  initialSeats: Seat[]
  loggedIn: boolean
  defaultPassenger: string
  loginHref: string
}

type SeatState = 'available' | 'selected' | 'mine' | 'held' | 'sold'
interface Hold {
  seatIds: string[]
  expiresAt: number
}

const POLL_MS = 8000

const SEAT_STYLES: Record<SeatState, string> = {
  available: 'border-ink-500/30 bg-white text-ink hover:border-brand-500 hover:bg-brand-50',
  selected: 'scale-105 border-brand-700 bg-brand-600 text-white shadow-soft',
  mine: 'border-teal-800 bg-teal-700 text-white shadow-soft',
  held: 'seat-hold cursor-not-allowed border-amber-300 bg-amber-50 text-amber-800',
  sold: 'cursor-not-allowed border-slate-300 bg-slate-200 text-slate-400',
}

function SeatButton({ number, state, onClick }: { number: number; state: SeatState; onClick: () => void }) {
  const disabled = state === 'held' || state === 'sold'
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={`Asiento ${number}`}
      aria-pressed={state === 'selected' || state === 'mine'}
      className={`h-12 w-11 rounded-t-xl rounded-b-md border-2 text-sm font-bold transition-all ${SEAT_STYLES[state]}`}
    >
      {number}
    </button>
  )
}

const LEGEND: { state: SeatState; label: string }[] = [
  { state: 'available', label: 'Disponible' },
  { state: 'selected', label: 'Tu selección' },
  { state: 'mine', label: 'Apartado para ti' },
  { state: 'held', label: 'Apartado por otra persona' },
  { state: 'sold', label: 'Ocupado' },
]

export default function SeatPicker({ trip, initialSeats, loggedIn, defaultPassenger, loginHref }: SeatPickerProps) {
  const router = useRouter()
  const [seats, setSeats] = useState<Seat[]>(initialSeats)
  const [selected, setSelected] = useState<string[]>([])
  const [hold, setHold] = useState<Hold | null>(null)
  const [names, setNames] = useState<Record<string, string>>({})
  const [secondsLeft, setSecondsLeft] = useState(0)
  const [busy, setBusy] = useState(false)
  const [needsIdentity, setNeedsIdentity] = useState(false)

  // Refs para leer el valor más reciente dentro del polling sin reiniciar el intervalo
  const selectedRef = useRef(selected)
  const holdRef = useRef(hold)
  selectedRef.current = selected
  holdRef.current = hold

  const seatById = useMemo(() => new Map(seats.map((seat) => [seat.seatId, seat])), [seats])

  // Mapa de asientos en vivo: se consulta cada pocos segundos
  const refreshSeats = useCallback(async () => {
    try {
      const response = await fetch(`/api/trips/${trip.tripId}/seats`, { cache: 'no-store' })
      if (!response.ok) return
      const data: Seat[] = await response.json()
      setSeats(data)

      // Si alguien más tomó un asiento que yo tenía seleccionado, se quita de mi selección
      const mine = new Set(holdRef.current?.seatIds ?? [])
      const free = new Set(data.filter((seat) => seat.seatStatus === 'AVAILABLE').map((seat) => seat.seatId))
      const current = selectedRef.current
      const next = current.filter((id) => free.has(id) || mine.has(id))
      if (next.length !== current.length) {
        setSelected(next)
        toast.warning('Alguien más tomó uno de los asientos que elegiste')
      }
    } catch {
      // Sin conexión: se intenta de nuevo en el siguiente ciclo
    }
  }, [trip.tripId])

  useEffect(() => {
    const id = setInterval(refreshSeats, POLL_MS)
    return () => clearInterval(id)
  }, [refreshSeats])

  // Cuenta regresiva del apartado
  useEffect(() => {
    if (!hold) return
    const tick = () => {
      const left = Math.max(0, Math.ceil((hold.expiresAt - Date.now()) / 1000))
      setSecondsLeft(left)
      if (left === 0) {
        setHold(null)
        setSelected([])
        toast.warning('Tu apartado venció. Elige tus asientos de nuevo')
        refreshSeats()
      }
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [hold, refreshSeats])

  const stateOf = (seat: Seat): SeatState => {
    if (hold?.seatIds.includes(seat.seatId)) return 'mine'
    if (selected.includes(seat.seatId)) return 'selected'
    if (seat.seatStatus === 'SOLD') return 'sold'
    if (seat.seatStatus === 'RESERVED') return 'held'
    return 'available'
  }

  const toggle = (seat: Seat) => {
    if (hold) return // para cambiar de asientos primero hay que liberarlos
    const state = stateOf(seat)
    if (state === 'selected') {
      setSelected((prev) => prev.filter((id) => id !== seat.seatId))
    } else if (state === 'available') {
      if (selected.length >= MAX_SEATS) {
        toast.info(`Máximo ${MAX_SEATS} asientos por compra`)
        return
      }
      setSelected((prev) => [...prev, seat.seatId])
    }
  }

  const handleHold = async () => {
    setBusy(true)
    setNeedsIdentity(false)
    try {
      const result = await holdSeats(trip.tripId, selected)
      if (!result.ok) {
        toast.error(result.message)
        if (result.status === 403) setNeedsIdentity(true)
        if (result.status === 409) await refreshSeats()
        return
      }
      setHold({
        seatIds: result.data.seats.map((seat) => seat.seatId),
        expiresAt: new Date(result.data.expiresAt).getTime(),
      })
      setNames(Object.fromEntries(result.data.seats.map((seat, index) => [seat.seatId, index === 0 ? defaultPassenger : ''])))
      await refreshSeats()
    } finally {
      setBusy(false)
    }
  }

  const handleRelease = async () => {
    if (!hold) return
    setBusy(true)
    try {
      await releaseSeats(hold.seatIds)
      setHold(null)
      setSelected([])
      await refreshSeats()
    } finally {
      setBusy(false)
    }
  }

  const handlePurchase = async (event: FormEvent) => {
    event.preventDefault()
    if (!hold) return

    const passengers = hold.seatIds.map((seatId) => ({ seatId, passengerName: (names[seatId] ?? '').trim() }))
    if (passengers.some((passenger) => !passenger.passengerName)) {
      toast.error('Escribe el nombre de cada pasajero')
      return
    }

    setBusy(true)
    try {
      const result = await purchaseTickets(trip.tripId, passengers)
      if (!result.ok) {
        toast.error(result.message)
        if (result.status === 409) {
          setHold(null)
          setSelected([])
          await refreshSeats()
        }
        return
      }
      toast.success('¡Compra confirmada! Tus boletos están listos')
      setHold(null)
      router.push('/mis-boletos?nuevo=1')
    } finally {
      setBusy(false)
    }
  }

  // ---------- Distribución del autobús: filas de 2 + pasillo + 2 ----------
  const ordered = useMemo(() => [...seats].sort((a, b) => a.seatNumber - b.seatNumber), [seats])
  const rows = useMemo(() => {
    const chunks: Seat[][] = []
    for (let i = 0; i < ordered.length; i += 4) chunks.push(ordered.slice(i, i + 4))
    return chunks
  }, [ordered])

  const activeIds = hold ? hold.seatIds : selected
  const activeSeats = activeIds.map((id) => seatById.get(id)).filter((seat): seat is Seat => Boolean(seat))
  const total = activeSeats.length * trip.tripPrice
  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const seconds = String(secondsLeft % 60).padStart(2, '0')

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      {/* Mapa del autobús */}
      <section aria-label="Mapa de asientos">
        <div className="mx-auto w-full max-w-sm rounded-[2.5rem] border-4 border-ink bg-white p-5 shadow-soft">
          {/* Frente: conductor */}
          <div className="mb-4 flex items-center justify-between border-b-2 border-dashed border-sand-300 pb-4">
            <div className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink-600 text-ink-600" title="Conductor">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="2" />
                <path d="M12 14v7M10 11 4 10M14 11l6-1" />
              </svg>
            </div>
            <span className="text-xs font-semibold uppercase tracking-widest text-ink-500">Frente</span>
          </div>

          <div className="space-y-2.5">
            {rows.map((row, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex gap-2">
                  {row.slice(0, 2).map((seat) => (
                    <SeatButton key={seat.seatId} number={seat.seatNumber} state={stateOf(seat)} onClick={() => toggle(seat)} />
                  ))}
                </div>
                <span className="w-6 text-center text-[10px] text-ink-500/50">{index + 1}</span>
                <div className="flex gap-2">
                  {row.slice(2).map((seat) => (
                    <SeatButton key={seat.seatId} number={seat.seatNumber} state={stateOf(seat)} onClick={() => toggle(seat)} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <ul className="mx-auto mt-6 flex max-w-md flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-ink-600">
          {LEGEND.map((item) => (
            <li key={item.state} className="flex items-center gap-1.5">
              <span className={`inline-block h-4 w-4 rounded-t-md rounded-b-sm border-2 ${SEAT_STYLES[item.state]}`} />
              {item.label}
            </li>
          ))}
        </ul>
      </section>

      {/* Resumen / compra */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-3xl border border-sand-300 bg-white p-6 shadow-soft">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <LuTicket className="text-brand-600" /> Tu selección
          </h2>

          {activeSeats.length === 0 ? (
            <p className="mt-3 text-sm text-ink-500">
              Toca los asientos disponibles para elegirlos. Puedes comprar hasta {MAX_SEATS} por vez.
            </p>
          ) : (
            <>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeSeats.map((seat) => (
                  <span key={seat.seatId} className="rounded-full bg-brand-100 px-3 py-1 text-sm font-bold text-brand-800">
                    Asiento {seat.seatNumber}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-baseline justify-between border-t border-dashed border-sand-300 pt-4">
                <span className="text-sm text-ink-500">
                  {activeSeats.length} × {formatMoney(trip.tripPrice)}
                </span>
                <span className="font-display text-2xl font-bold text-brand-700">{formatMoney(total)}</span>
              </div>
            </>
          )}

          {/* Paso 1: apartar */}
          {!hold && activeSeats.length > 0 && (
            <div className="mt-5">
              {loggedIn ? (
                <Button color="primary" radius="full" fullWidth size="lg" isLoading={busy} onPress={handleHold} className="font-semibold">
                  Apartar asientos
                </Button>
              ) : (
                <Button as={Link} href={loginHref} color="primary" radius="full" fullWidth size="lg" className="font-semibold">
                  Inicia sesión para continuar
                </Button>
              )}
              <p className="mt-2 text-center text-xs text-ink-500">
                Los asientos quedan apartados para ti durante unos minutos.
              </p>
            </div>
          )}

          {needsIdentity && (
            <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
              Para comprar necesitas verificar tu identidad.{' '}
              <Link href="/mi-cuenta" className="font-semibold underline">
                Subir mi documento
              </Link>
            </p>
          )}

          {/* Paso 2: datos de pasajeros y compra */}
          {hold && (
            <form onSubmit={handlePurchase} className="mt-5 space-y-3">
              <div
                className={`flex items-center justify-center gap-2 rounded-2xl p-3 font-display text-xl font-bold ${
                  secondsLeft <= 60 ? 'bg-red-50 text-danger' : 'bg-teal-50 text-teal-800'
                }`}
                role="timer"
                aria-live="off"
              >
                <LuClock /> {minutes}:{seconds}
                <span className="font-sans text-xs font-medium">para completar tu compra</span>
              </div>

              {hold.seatIds.map((seatId) => (
                <Input
                  key={seatId}
                  isRequired
                  maxLength={100}
                  label={`Pasajero · asiento ${seatById.get(seatId)?.seatNumber ?? ''}`}
                  value={names[seatId] ?? ''}
                  onValueChange={(value) => setNames((prev) => ({ ...prev, [seatId]: value }))}
                />
              ))}

              <Button type="submit" color="primary" radius="full" fullWidth size="lg" isLoading={busy} className="font-semibold">
                Confirmar compra · {formatMoney(total)}
              </Button>
              <Button
                type="button"
                variant="light"
                radius="full"
                fullWidth
                isDisabled={busy}
                onPress={handleRelease}
                startContent={<LuX />}
              >
                Liberar asientos
              </Button>
            </form>
          )}
        </div>
      </aside>
    </div>
  )
}
