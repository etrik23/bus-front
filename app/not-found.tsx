import Link from 'next/link'
import Logo from '@/components/Logo'

export default function NotFound() {
  return (
    <main className="min-h-screen grid place-items-center px-6 text-center">
      <div className="max-w-md">
        <div className="flex justify-center mb-6">
          <Logo />
        </div>
        <p className="font-display text-7xl font-bold text-brand-600">404</p>
        <h1 className="mt-2 text-2xl font-bold">Esta parada no existe</h1>
        <p className="mt-2 text-ink-500">La página que buscas no está en nuestro mapa de rutas.</p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700 transition-colors"
        >
          Volver al inicio
        </Link>
      </div>
    </main>
  )
}
