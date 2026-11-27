'use client'
import { FormEvent, useState } from 'react'
import { Button, Input } from '@nextui-org/react'
import { LuArrowRight, LuCheck, LuQrCode } from 'react-icons/lu'
import { Ticket } from '@/entities'
import boardTicket from '@/actions/tickets/board'
import { formatDay, formatTime } from '@/helpers/format'

export default function BoardingPanel() {
  const [code, setCode] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [boarded, setBoarded] = useState<Ticket[]>([])

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!code.trim()) return
    setPending(true)
    setError(null)
    try {
      const result = await boardTicket(code.trim())
      if (!result.ok) {
        setError(result.message)
        return
      }
      setBoarded((prev) => [result.data, ...prev].slice(0, 8))
      setCode('')
    } finally {
      setPending(false)
    }
  }

  const last = boarded[0]

  return (
    <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
      <section className="h-fit rounded-3xl border border-sand-300 bg-white p-6 shadow-soft sm:p-8">
        <form onSubmit={onSubmit} className="space-y-4">
          <Input
            label="Código del boleto"
            placeholder="BUS-1A2B3C4D"
            value={code}
            onValueChange={(value) => setCode(value.toUpperCase())}
            startContent={<LuQrCode className="text-ink-500" />}
            autoFocus
            isRequired
            maxLength={30}
            classNames={{ input: 'font-mono tracking-wider' }}
          />
          {error && (
            <p className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-danger" role="alert">
              {error}
            </p>
          )}
          <Button type="submit" color="primary" radius="full" size="lg" fullWidth isLoading={pending} className="font-semibold">
            Validar abordaje
          </Button>
          <p className="text-xs text-ink-500">
            Pide al pasajero el código de su boleto (lo ve en “Mis boletos”). El abordaje abre 2 horas antes de la salida.
          </p>
        </form>
      </section>

      <section>
        {last && (
          <div className="mb-6 rounded-3xl border-2 border-teal-600 bg-teal-50 p-6" role="status">
            <p className="flex items-center gap-2 font-display text-xl font-bold text-teal-800">
              <LuCheck /> Abordaje registrado
            </p>
            <p className="mt-3 text-2xl font-bold">{last.ticketPassengerName}</p>
            <p className="mt-1 flex items-center gap-1.5 text-ink-700">
              {last.trip?.route?.routeOrigin} <LuArrowRight /> {last.trip?.route?.routeDestination}
            </p>
            <p className="mt-1 text-sm text-ink-600">
              {last.trip && `${formatDay(last.trip.tripDepartureAt)} · ${formatTime(last.trip.tripDepartureAt)}`} · Asiento{' '}
              <b>{last.seat?.seatNumber}</b> · <span className="font-mono">{last.ticketCode}</span>
            </p>
          </div>
        )}

        {boarded.length > 1 && (
          <>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-ink-500">Validados en esta sesión</h2>
            <ul className="divide-y divide-sand-200 overflow-hidden rounded-2xl border border-sand-300 bg-white">
              {boarded.slice(1).map((ticket) => (
                <li key={ticket.ticketId} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                  <span className="font-semibold">{ticket.ticketPassengerName}</span>
                  <span className="text-ink-500">
                    Asiento {ticket.seat?.seatNumber} · <span className="font-mono">{ticket.ticketCode}</span>
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  )
}
