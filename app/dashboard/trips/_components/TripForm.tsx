'use client'
import { Button, Input } from '@nextui-org/react'
import { Route } from '@/entities'
import createTrip from '@/actions/trips/create'
import { useActionForm } from '@/helpers/useActionForm'
import { useModalClose } from '@/components/FormModal'
import SelectField from '@/components/SelectField'
import { formatMoney } from '@/helpers/format'

export default function TripForm({ routes, minDate }: { routes: Route[]; minDate: string }) {
  const close = useModalClose()
  const { pending, error, onSubmit } = useActionForm(createTrip, { onSuccess: () => close?.() })

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <SelectField label="Ruta" name="routeId" required className="sm:col-span-2">
        <option value="">Selecciona una ruta</option>
        {routes.map((route) => (
          <option key={route.routeId} value={route.routeId}>
            {route.routeOrigin} → {route.routeDestination} ({formatMoney(route.routeBasePrice)})
          </option>
        ))}
      </SelectField>
      <Input
        name="tripDepartureAt"
        type="datetime-local"
        label="Salida (hora de México)"
        labelPlacement="outside"
        placeholder=" "
        min={`${minDate}T00:00`}
        isRequired
        description="La llegada se calcula con la duración de la ruta"
        className="sm:col-span-2"
      />
      <Input name="tripPrice" type="number" label="Precio por asiento" labelPlacement="outside" placeholder="Precio base de la ruta" min={1} step="any" description="Opcional" />
      <Input name="tripTotalSeats" type="number" label="Número de asientos" labelPlacement="outside" placeholder="40" min={1} max={60} step={1} description="Opcional, máx. 60" />
      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm text-danger sm:col-span-2" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" color="primary" radius="full" isLoading={pending} className="font-semibold sm:col-span-2">
        Programar viaje
      </Button>
    </form>
  )
}
