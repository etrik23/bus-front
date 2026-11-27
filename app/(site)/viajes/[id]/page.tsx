import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LuArrowLeft, LuArrowRight } from 'react-icons/lu'
import { api, ApiError } from '@/helpers/api'
import { getSession } from '@/helpers/session'
import { Seat, Trip, User } from '@/entities'
import { formatDay, formatDuration, formatMoney, formatTime } from '@/helpers/format'
import RouteLine from '@/components/RouteLine'
import SeatPicker from './_components/SeatPicker'

export const metadata: Metadata = { title: 'Elige tus asientos' }

export default async function TripPage({ params }: { params: { id: string } }) {
  const session = getSession()

  try {
    const [trip, seats, me] = await Promise.all([
      api<Trip>(`/trips/${params.id}`, { auth: false }),
      api<Seat[]>(`/seats/trip/${params.id}`, { auth: false }),
      // Para sugerir el nombre del primer pasajero
      session ? api<User>('/auth/me').catch(() => null) : Promise.resolve(null),
    ])

    const minutes = Math.round((new Date(trip.tripArrivalAt).getTime() - new Date(trip.tripDepartureAt).getTime()) / 60000)
    const bookable = trip.tripStatus === 'SCHEDULED' && new Date(trip.tripDepartureAt) > new Date()

    return (
      <div className="mx-auto max-w-6xl px-6 py-10">
        <Link href="/viajes" className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink">
          <LuArrowLeft /> Volver a los viajes
        </Link>

        {/* Resumen del viaje */}
        <section className="hero-grid mb-8 rounded-[2rem] p-6 text-white sm:p-8">
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-brand-300">
            {trip.route?.routeOrigin} <LuArrowRight /> {trip.route?.routeDestination}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-10 gap-y-4">
            <div className="flex min-w-[280px] flex-1 items-center text-white">
              <div>
                <p className="font-display text-4xl font-bold">{formatTime(trip.tripDepartureAt)}</p>
                <p className="text-sm text-white/60">{trip.route?.routeOrigin}</p>
              </div>
              <RouteLine duration={formatDuration(minutes)} />
              <div className="text-right">
                <p className="font-display text-4xl font-bold">{formatTime(trip.tripArrivalAt)}</p>
                <p className="text-sm text-white/60">{trip.route?.routeDestination}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm capitalize text-white/60">{formatDay(trip.tripDepartureAt)}</p>
              <p className="font-display text-3xl font-bold text-brand-300">{formatMoney(trip.tripPrice)}</p>
              <p className="text-xs text-white/60">por asiento</p>
            </div>
          </div>
        </section>

        {bookable ? (
          <SeatPicker
            trip={trip}
            initialSeats={seats}
            loggedIn={Boolean(session)}
            defaultPassenger={me?.userFullName ?? ''}
            loginHref={`/login?next=/viajes/${trip.tripId}`}
          />
        ) : (
          <p className="rounded-2xl bg-white p-6 text-center font-semibold text-ink-600 shadow-soft">
            Este viaje ya no está disponible para la venta.
          </p>
        )}
      </div>
    )
  } catch (error) {
    // El API responde 404 (o 400 si el id no es un UUID) cuando el viaje no existe
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) notFound()
    throw error
  }
}
