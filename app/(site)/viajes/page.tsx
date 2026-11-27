import type { Metadata } from 'next'
import { LuBus } from 'react-icons/lu'
import { api } from '@/helpers/api'
import { Route, Trip } from '@/entities'
import PageHeader from '@/components/PageHeader'
import EmptyState from '@/components/EmptyState'
import SearchForm from '../_components/SearchForm'
import TripCard from './_components/TripCard'

export const metadata: Metadata = { title: 'Buscar viajes' }

type SearchParams = { [key: string]: string | string[] | undefined }

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)

export default async function TripsPage({ searchParams }: { searchParams: SearchParams }) {
  const routeId = first(searchParams.routeId)
  const date = first(searchParams.date)

  const query = new URLSearchParams()
  if (routeId) query.set('routeId', routeId)
  if (date) query.set('date', date)
  const qs = query.toString()

  const [routes, trips] = await Promise.all([
    api<Route[]>('/routes', { auth: false, revalidate: 60, tags: ['routes'] }),
    api<Trip[]>(`/trips${qs ? `?${qs}` : ''}`, { auth: false }),
  ])

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <PageHeader
        title="Viajes disponibles"
        description={`${trips.length} ${trips.length === 1 ? 'viaje encontrado' : 'viajes encontrados'}`}
      />
      <SearchForm routes={routes} routeId={routeId} date={date} compact />

      <div className="mt-8 space-y-5">
        {trips.length === 0 ? (
          <EmptyState
            icon={<LuBus />}
            title="No hay viajes con esos filtros"
            description="Prueba con otra fecha o con todas las rutas. Los viajes se publican con anticipación."
          />
        ) : (
          trips.map((trip) => <TripCard key={trip.tripId} trip={trip} />)
        )}
      </div>
    </div>
  )
}
