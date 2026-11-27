import type { Metadata } from 'next'
import Link from 'next/link'
import { LuBus, LuRoute, LuShieldCheck, LuTicket } from 'react-icons/lu'
import { api } from '@/helpers/api'
import { Route, StaffProfile, Ticket, Trip, User } from '@/entities'
import { formatDateTime, formatMoney } from '@/helpers/format'
import PageHeader from '@/components/PageHeader'
import StatusChip from '@/components/StatusChip'
import { TableCard, Td, Th } from '@/components/DataTable'
import StaffAvatar from '@/components/StaffAvatar'
import StatCard from './_components/StatCard'

export const metadata: Metadata = { title: 'Resumen' }

export default async function DashboardPage() {
  const [routes, trips, tickets, pending, profile] = await Promise.all([
    api<Route[]>('/routes/all'),
    api<Trip[]>('/trips/all'),
    api<Ticket[]>('/tickets'),
    api<User[]>('/auth/identity/pending'),
    // El administrador no tiene perfil de personal
    api<StaffProfile>('/auth/staff-profile').catch(() => null),
  ])

  const now = new Date()
  const upcoming = trips
    .filter((trip) => trip.tripStatus === 'SCHEDULED' && new Date(trip.tripDepartureAt) > now)
    .sort((a, b) => new Date(a.tripDepartureAt).getTime() - new Date(b.tripDepartureAt).getTime())
  const inProgress = trips.filter((trip) => trip.tripStatus === 'ACTIVE').length
  // Vendidos = vigentes + finalizados (los cancelados no cuentan)
  const sold = tickets.filter((ticket) => ticket.ticketStatus !== 'CANCELLED')
  const sales = sold.reduce((sum, ticket) => sum + ticket.ticketPrice, 0)

  return (
    <>
      {profile ? (
        <div className="mb-8 flex flex-wrap items-center gap-4 rounded-3xl border border-sand-300 bg-white p-5 shadow-soft">
          <StaffAvatar name={profile.fullName} photoUrl={profile.photoUrl} size="lg" />
          <div>
            <p className="text-sm text-ink-500">Hola de nuevo</p>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{profile.fullName}</h1>
            <p className="mt-0.5 text-sm font-semibold text-brand-700">
              {profile.kind === 'Manager' ? 'Manager' : 'Empleado'} · {profile.terminal?.terminalName ?? 'Sin terminal asignada'}
            </p>
          </div>
        </div>
      ) : (
        <PageHeader title="Resumen" description="Así va la operación de hoy." />
      )}

      <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={<LuRoute />} label="Rutas activas" value={routes.filter((route) => route.routeIsActive).length} hint={`${routes.length} en total`} />
        <StatCard icon={<LuBus />} label="Viajes programados" value={upcoming.length} hint={`${inProgress} en camino ahora`} tone="teal" />
        <StatCard icon={<LuTicket />} label="Boletos vendidos" value={sold.length} hint={`${formatMoney(sales)} en ventas`} tone="ink" />
        <Link href="/dashboard/identities" className="block transition-transform hover:-translate-y-0.5">
          <StatCard icon={<LuShieldCheck />} label="Identidades por revisar" value={pending.length} hint="Toca para revisarlas" tone="amber" />
        </Link>
      </div>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold">Próximas salidas</h2>
          <Link href="/dashboard/trips" className="text-sm font-semibold text-brand-700 hover:underline">
            Ver todos
          </Link>
        </div>
        <TableCard>
          <thead>
            <tr>
              <Th>Ruta</Th>
              <Th>Salida</Th>
              <Th>Precio</Th>
              <Th>Estado</Th>
            </tr>
          </thead>
          <tbody>
            {upcoming.slice(0, 6).map((trip) => (
              <tr key={trip.tripId}>
                <Td className="font-semibold">
                  {trip.route?.routeOrigin} → {trip.route?.routeDestination}
                </Td>
                <Td>{formatDateTime(trip.tripDepartureAt)}</Td>
                <Td>{formatMoney(trip.tripPrice)}</Td>
                <Td>
                  <StatusChip status={trip.tripStatus} />
                </Td>
              </tr>
            ))}
            {upcoming.length === 0 && (
              <tr>
                <Td colSpan={4} className="py-8 text-center text-ink-500">
                  No hay viajes programados. Crea el primero en la sección Viajes.
                </Td>
              </tr>
            )}
          </tbody>
        </TableCard>
      </section>
    </>
  )
}
