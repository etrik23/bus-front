import type { Metadata } from 'next'
import { LuPlus, LuTrash2 } from 'react-icons/lu'
import { api } from '@/helpers/api'
import { getSession } from '@/helpers/session'
import { hasRole, ROLES } from '@/helpers/roles'
import { Route, Trip } from '@/entities'
import { formatDateTime, formatMoney, todayInput } from '@/helpers/format'
import PageHeader from '@/components/PageHeader'
import FormModal from '@/components/FormModal'
import StatusChip from '@/components/StatusChip'
import ConfirmButton from '@/components/ConfirmButton'
import { TableCard, Td, Th } from '@/components/DataTable'
import cancelTrip from '@/actions/trips/cancel'
import deleteTrip from '@/actions/trips/delete'
import TripForm from './_components/TripForm'

export const metadata: Metadata = { title: 'Viajes' }

export default async function TripsDashboardPage() {
  const canEdit = hasRole(getSession()?.roles ?? [], ROLES.MANAGER)
  const [trips, routes] = await Promise.all([
    api<Trip[]>('/trips/all'),
    canEdit ? api<Route[]>('/routes') : Promise.resolve([] as Route[]),
  ])

  return (
    <>
      <PageHeader
        title="Viajes"
        description="Cada viaje crea sus asientos. El estatus cambia solo: Programado → Activo al salir → Finalizado al llegar."
        action={
          canEdit && (
            <FormModal title="Programar viaje" description="Elige la ruta y la hora de salida." trigger={<><LuPlus /> Nuevo viaje</>}>
              <TripForm routes={routes} minDate={todayInput()} />
            </FormModal>
          )
        }
      />

      <TableCard>
        <thead>
          <tr>
            <Th>Ruta</Th>
            <Th>Salida</Th>
            <Th>Llegada</Th>
            <Th>Precio</Th>
            <Th>Asientos</Th>
            <Th>Estado</Th>
            {canEdit && <Th className="text-right">Acciones</Th>}
          </tr>
        </thead>
        <tbody>
          {trips.map((trip) => (
            <tr key={trip.tripId}>
              <Td className="font-semibold">
                {trip.route?.routeOrigin} → {trip.route?.routeDestination}
              </Td>
              <Td>{formatDateTime(trip.tripDepartureAt)}</Td>
              <Td>{formatDateTime(trip.tripArrivalAt)}</Td>
              <Td>{formatMoney(trip.tripPrice)}</Td>
              <Td>{trip.tripTotalSeats}</Td>
              <Td>
                <StatusChip status={trip.tripStatus} />
              </Td>
              {canEdit && (
                <Td>
                  <div className="flex items-center justify-end gap-2">
                    {(trip.tripStatus === 'SCHEDULED' || trip.tripStatus === 'ACTIVE') && (
                      <ConfirmButton
                        action={cancelTrip.bind(null, trip.tripId)}
                        label="Cancelar"
                        title="Cancelar viaje"
                        message="El viaje dejará de venderse y se cancelarán todos los boletos que ya se hayan vendido para él."
                        confirmLabel="Cancelar viaje"
                        color="warning"
                      />
                    )}
                    <ConfirmButton
                      action={deleteTrip.bind(null, trip.tripId)}
                      label={<LuTrash2 />}
                      iconOnly
                      ariaLabel="Eliminar viaje"
                      title="Eliminar viaje"
                      message="Se borrará el viaje con sus asientos y boletos. Si todavía no termina y tiene boletos vigentes, primero cancélalo. Esta acción no se puede deshacer."
                      confirmLabel="Eliminar viaje"
                    />
                  </div>
                </Td>
              )}
            </tr>
          ))}
          {trips.length === 0 && (
            <tr>
              <Td colSpan={canEdit ? 7 : 6} className="py-10 text-center text-ink-500">
                Aún no hay viajes programados.
              </Td>
            </tr>
          )}
        </tbody>
      </TableCard>
    </>
  )
}
