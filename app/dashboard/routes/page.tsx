import type { Metadata } from 'next'
import { LuPlus } from 'react-icons/lu'
import { api } from '@/helpers/api'
import { getSession } from '@/helpers/session'
import { hasRole, ROLES } from '@/helpers/roles'
import { Route } from '@/entities'
import { formatDuration, formatMoney } from '@/helpers/format'
import PageHeader from '@/components/PageHeader'
import FormModal from '@/components/FormModal'
import StatusChip from '@/components/StatusChip'
import { TableCard, Td, Th } from '@/components/DataTable'
import createRoute from '@/actions/routes/create'
import RouteForm from './_components/RouteForm'
import RouteActions from './_components/RouteActions'

export const metadata: Metadata = { title: 'Rutas' }

export default async function RoutesPage() {
  const routes = await api<Route[]>('/routes/all')
  const canEdit = hasRole(getSession()?.roles ?? [], ROLES.MANAGER)

  return (
    <>
      <PageHeader
        title="Rutas"
        description="Los clientes solo ven las rutas activas. Puedes agregar rutas nuevas cuando quieras."
        action={
          canEdit && (
            <FormModal title="Nueva ruta" description="Agrega un origen y un destino nuevos al sistema." trigger={<><LuPlus /> Nueva ruta</>}>
              <RouteForm action={createRoute} />
            </FormModal>
          )
        }
      />

      <TableCard>
        <thead>
          <tr>
            <Th>Ruta</Th>
            <Th>Distancia</Th>
            <Th>Duración</Th>
            <Th>Precio base</Th>
            <Th>Estado</Th>
            {canEdit && <Th className="text-right">Acciones</Th>}
          </tr>
        </thead>
        <tbody>
          {routes.map((route) => (
            <tr key={route.routeId} className={route.routeIsActive ? '' : 'opacity-60'}>
              <Td className="font-semibold">
                {route.routeOrigin} → {route.routeDestination}
              </Td>
              <Td>{route.routeDistanceKm} km</Td>
              <Td>{formatDuration(route.routeDurationMinutes)}</Td>
              <Td>{formatMoney(route.routeBasePrice)}</Td>
              <Td>
                <StatusChip status={route.routeIsActive ? 'ACTIVE' : 'CANCELLED'} label={route.routeIsActive ? 'Activa' : 'Inactiva'} />
              </Td>
              {canEdit && (
                <Td>
                  <RouteActions route={route} />
                </Td>
              )}
            </tr>
          ))}
          {routes.length === 0 && (
            <tr>
              <Td colSpan={canEdit ? 6 : 5} className="py-10 text-center text-ink-500">
                Aún no hay rutas registradas.
              </Td>
            </tr>
          )}
        </tbody>
      </TableCard>
    </>
  )
}
