'use client'
import { LuPencil, LuTrash2 } from 'react-icons/lu'
import { Route } from '@/entities'
import FormModal from '@/components/FormModal'
import ConfirmButton from '@/components/ConfirmButton'
import updateRoute from '@/actions/routes/update'
import setRouteActive from '@/actions/routes/set-active'
import deleteRoute from '@/actions/routes/delete'
import RouteForm from './RouteForm'

export default function RouteActions({ route }: { route: Route }) {
  return (
    <div className="flex items-center justify-end gap-2">
      <FormModal title="Editar ruta" trigger={<LuPencil />} triggerColor="default" triggerVariant="flat" iconOnly triggerLabel="Editar ruta">
        <RouteForm action={updateRoute.bind(null, route.routeId)} route={route} />
      </FormModal>
      <ConfirmButton
        action={setRouteActive.bind(null, route.routeId, !route.routeIsActive)}
        label={route.routeIsActive ? 'Desactivar' : 'Activar'}
        title={route.routeIsActive ? 'Desactivar ruta' : 'Activar ruta'}
        message={
          route.routeIsActive
            ? `${route.routeOrigin} → ${route.routeDestination} dejará de mostrarse a los clientes y no se podrán programar viajes nuevos. Los viajes y boletos existentes se conservan.`
            : `${route.routeOrigin} → ${route.routeDestination} volverá a estar disponible para programar viajes.`
        }
        confirmLabel={route.routeIsActive ? 'Desactivar' : 'Activar'}
        color={route.routeIsActive ? 'warning' : 'success'}
      />
      <ConfirmButton
        action={deleteRoute.bind(null, route.routeId)}
        label={<LuTrash2 />}
        iconOnly
        ariaLabel="Eliminar ruta"
        title="Eliminar ruta"
        message={`Se eliminará ${route.routeOrigin} → ${route.routeDestination} junto con todos sus viajes, asientos y boletos del historial. Esta acción no se puede deshacer. Si solo quieres ocultarla a los clientes, usa Desactivar.`}
        confirmLabel="Eliminar ruta"
      />
    </div>
  )
}
