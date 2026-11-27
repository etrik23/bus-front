import Link from 'next/link'
import { LuArrowRight } from 'react-icons/lu'
import { Trip } from '@/entities'
import { formatDay, formatDuration, formatMoney, formatTime } from '@/helpers/format'
import RouteLine from '@/components/RouteLine'

export default function TripCard({ trip }: { trip: Trip }) {
  const minutes = Math.round((new Date(trip.tripArrivalAt).getTime() - new Date(trip.tripDepartureAt).getTime()) / 60000)
  const seats = trip.availableSeats ?? 0
  const soldOut = seats === 0

  return (
    <article className="relative flex flex-col overflow-hidden rounded-3xl border border-sand-300 bg-white shadow-soft transition-shadow hover:shadow-lift sm:flex-row">
      {/* Cuerpo */}
      <div className="flex-1 p-6">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-brand-700">
            {trip.route?.routeOrigin} <LuArrowRight className="mx-1 inline" /> {trip.route?.routeDestination}
          </span>
          <span className="text-ink-500 capitalize">{formatDay(trip.tripDepartureAt)}</span>
        </div>

        <div className="mt-5 flex items-center">
          <div>
            <p className="font-display text-3xl font-bold">{formatTime(trip.tripDepartureAt)}</p>
            <p className="text-xs text-ink-500">{trip.route?.routeOrigin}</p>
          </div>
          <RouteLine duration={formatDuration(minutes)} />
          <div className="text-right">
            <p className="font-display text-3xl font-bold">{formatTime(trip.tripArrivalAt)}</p>
            <p className="text-xs text-ink-500">{trip.route?.routeDestination}</p>
          </div>
        </div>
      </div>

      {/* Talón del boleto */}
      <div className="relative flex items-center justify-between gap-4 border-t-2 border-dashed border-sand-300 bg-sand-50 p-6 sm:w-60 sm:flex-col sm:items-stretch sm:justify-center sm:border-l-2 sm:border-t-0">
        <span className="absolute -top-3 left-1/2 hidden h-6 w-6 -translate-x-1/2 rounded-full bg-sand-100 sm:block" />
        <span className="absolute -bottom-3 left-1/2 hidden h-6 w-6 -translate-x-1/2 rounded-full bg-sand-100 sm:block" />
        <div className="sm:text-center">
          <p className="text-xs text-ink-500">Por persona</p>
          <p className="font-display text-3xl font-bold text-brand-700">{formatMoney(trip.tripPrice)}</p>
          <p className={`mt-1 text-xs font-semibold ${soldOut ? 'text-danger' : seats <= 5 ? 'text-warning' : 'text-secondary'}`}>
            {soldOut ? 'Agotado' : seats <= 5 ? `¡Últimos ${seats} asientos!` : `${seats} asientos disponibles`}
          </p>
        </div>
        <Link
          href={`/viajes/${trip.tripId}`}
          aria-disabled={soldOut}
          className={`rounded-full px-5 py-2.5 text-center text-sm font-semibold text-white transition-colors ${
            soldOut ? 'pointer-events-none bg-ink-500/40' : 'bg-brand-600 hover:bg-brand-700'
          }`}
        >
          {soldOut ? 'Sin lugares' : 'Elegir asientos'}
        </Link>
      </div>
    </article>
  )
}
