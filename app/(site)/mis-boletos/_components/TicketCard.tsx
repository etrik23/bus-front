import { LuArrowRight } from 'react-icons/lu'
import { Ticket } from '@/entities'
import { formatDay, formatMoney, formatTime } from '@/helpers/format'
import StatusChip from '@/components/StatusChip'
import ConfirmButton from '@/components/ConfirmButton'
import cancelTicket from '@/actions/tickets/cancel'

export default function TicketCard({ ticket }: { ticket: Ticket }) {
  const trip = ticket.trip
  const upcoming = trip ? new Date(trip.tripDepartureAt) > new Date() : false
  const canCancel = ticket.ticketStatus === 'ACTIVE' && upcoming && !ticket.ticketBoardedAt
  const dimmed = ticket.ticketStatus === 'COMPLETED'

  return (
    <article className={`relative flex flex-col overflow-hidden rounded-3xl border border-sand-300 bg-white shadow-soft sm:flex-row ${dimmed ? 'opacity-70' : ''}`}>
      <div className="flex-1 p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-1.5 font-display text-lg font-bold">
            {trip?.route?.routeOrigin} <LuArrowRight className="text-brand-600" /> {trip?.route?.routeDestination}
          </span>
          <StatusChip status={ticket.ticketStatus} />
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-500">Fecha</dt>
            <dd className="font-semibold capitalize">{trip ? formatDay(trip.tripDepartureAt) : '-'}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-500">Salida</dt>
            <dd className="font-semibold">{trip ? formatTime(trip.tripDepartureAt) : '-'}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-500">Asiento</dt>
            <dd className="font-semibold">{ticket.seat?.seatNumber ?? '-'}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-500">Pasajero</dt>
            <dd className="truncate font-semibold">{ticket.ticketPassengerName}</dd>
          </div>
        </dl>
      </div>

      <div className="relative flex items-center justify-between gap-4 border-t-2 border-dashed border-sand-300 bg-sand-50 p-6 sm:w-56 sm:flex-col sm:justify-center sm:border-l-2 sm:border-t-0">
        <span className="absolute -top-3 left-1/2 hidden h-6 w-6 -translate-x-1/2 rounded-full bg-sand-100 sm:block" />
        <span className="absolute -bottom-3 left-1/2 hidden h-6 w-6 -translate-x-1/2 rounded-full bg-sand-100 sm:block" />
        <div className="sm:text-center">
          <p className="text-xs uppercase tracking-wider text-ink-500">Código</p>
          <p className="font-mono text-lg font-bold tracking-wider">{ticket.ticketCode}</p>
          <p className="mt-1 text-sm font-semibold text-brand-700">{formatMoney(ticket.ticketPrice)}</p>
        </div>
        {canCancel && (
          <ConfirmButton
            action={cancelTicket.bind(null, ticket.ticketId)}
            label="Cancelar"
            title="Cancelar boleto"
            message={`Se cancelará el boleto ${ticket.ticketCode} y el asiento quedará libre. Esta acción no se puede deshacer.`}
            confirmLabel="Sí, cancelar"
          />
        )}
      </div>
    </article>
  )
}
