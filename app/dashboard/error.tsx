'use client'
import { Button } from '@nextui-org/react'

export default function DashboardError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="grid min-h-[50vh] place-items-center text-center">
      <div>
        <h1 className="text-2xl font-bold">No pudimos cargar esta sección</h1>
        <p className="mt-1 text-ink-500">Revisa que el API esté funcionando e inténtalo de nuevo.</p>
        <Button color="primary" radius="full" className="mt-5 font-semibold" onPress={reset}>
          Reintentar
        </Button>
      </div>
    </div>
  )
}
