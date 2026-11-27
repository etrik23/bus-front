'use client'
import { Button, Input } from '@nextui-org/react'
import { Route } from '@/entities'
import { ActionResult } from '@/helpers/result'
import { useActionForm } from '@/helpers/useActionForm'
import { useModalClose } from '@/components/FormModal'

interface RouteFormProps {
  action: (formData: FormData) => Promise<ActionResult>
  route?: Route
}

// Sirve para crear (sin route) y para editar (con route)
export default function RouteForm({ action, route }: RouteFormProps) {
  const close = useModalClose()
  const { pending, error, onSubmit } = useActionForm(action, { onSuccess: () => close?.() })

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <Input name="routeOrigin" label="Origen" placeholder="Oaxaca" defaultValue={route?.routeOrigin} isRequired maxLength={60} />
      <Input name="routeDestination" label="Destino" placeholder="Puebla" defaultValue={route?.routeDestination} isRequired maxLength={60} />
      <Input name="routeDistanceKm" type="number" label="Distancia (km)" min={1} step="any" defaultValue={route ? String(route.routeDistanceKm) : undefined} isRequired />
      <Input name="routeDurationMinutes" type="number" label="Duración (minutos)" min={1} step={1} defaultValue={route ? String(route.routeDurationMinutes) : undefined} isRequired />
      <Input
        name="routeBasePrice"
        type="number"
        label="Precio base (MXN)"
        min={1}
        step="any"
        defaultValue={route ? String(route.routeBasePrice) : undefined}
        description="Precio sugerido para los viajes de esta ruta"
        isRequired
        className="sm:col-span-2"
      />
      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm text-danger sm:col-span-2" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" color="primary" radius="full" isLoading={pending} className="font-semibold sm:col-span-2">
        {route ? 'Guardar cambios' : 'Crear ruta'}
      </Button>
    </form>
  )
}
