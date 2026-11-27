'use client'
import { Button } from '@nextui-org/react'

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="min-h-screen grid place-items-center px-6 text-center">
      <div className="max-w-md">
        <h1 className="text-3xl font-bold">Algo salió mal</h1>
        <p className="mt-2 text-ink-500">
          No pudimos cargar la información. Revisa tu conexión e inténtalo de nuevo.
        </p>
        <Button color="primary" className="mt-6" onPress={reset}>
          Reintentar
        </Button>
      </div>
    </main>
  )
}
