import Link from 'next/link'
import { LuArrowRight, LuClock, LuMapPin, LuSearch, LuShieldCheck, LuTicket, LuUsers } from 'react-icons/lu'
import { api } from '@/helpers/api'
import { Route } from '@/entities'
import { formatDuration, formatMoney } from '@/helpers/format'
import SearchForm from './_components/SearchForm'

const STEPS = [
  { icon: LuSearch, title: 'Busca tu viaje', text: 'Elige la ruta y la fecha que necesitas.' },
  { icon: LuUsers, title: 'Escoge tus asientos', text: 'Mira el mapa del autobús y aparta hasta 5 asientos.' },
  { icon: LuTicket, title: 'Recibe tu boleto', text: 'Confirma tu compra y ten tu boleto en tu cuenta.' },
]

export default async function HomePage() {
  // Si el API no responde, la página igual carga (sin las rutas)
  const routes = await api<Route[]>('/routes', { auth: false, revalidate: 60, tags: ['routes'] }).catch(() => null)

  return (
    <>
      {/* Hero */}
      <section className="hero-grid relative overflow-hidden text-white">
        <div className="mx-auto max-w-7xl px-6 pb-28 pt-16 sm:pt-24">
          <p className="animate-fade-up text-sm font-semibold uppercase tracking-[0.3em] text-brand-300">
            Viaja entre estados
          </p>
          <h1 className="animate-fade-up mt-4 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Tu asiento te espera.
            <span className="block text-brand-400">Elige y viaja.</span>
          </h1>
          <p className="animate-fade-up mt-5 max-w-xl text-lg text-white/70">
            Compra tu boleto en minutos, escoge tu lugar en el autobús y olvídate de las filas en la central.
          </p>
        </div>

        {/* Decoración: línea de carretera */}
        <svg className="pointer-events-none absolute -bottom-1 left-0 w-full text-sand-100" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
          <path d="M0 80V40C240 0 480 0 720 30s480 40 720 0v50Z" fill="currentColor" />
        </svg>
      </section>

      {/* Buscador que se encima al hero */}
      <div className="relative z-10 mx-auto -mt-20 max-w-5xl px-6">
        <SearchForm routes={routes ?? []} />
      </div>

      {/* Rutas */}
      <section id="rutas" className="mx-auto mt-20 max-w-7xl scroll-mt-24 px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">Destinos</p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight">Nuestras rutas</h2>
          </div>
          <Link href="/viajes" className="flex items-center gap-1.5 font-semibold text-brand-700 hover:underline">
            Ver todos los viajes <LuArrowRight />
          </Link>
        </div>

        {routes === null ? (
          <p className="rounded-2xl bg-white p-6 text-ink-500">No pudimos cargar las rutas en este momento. Inténtalo de nuevo en unos minutos.</p>
        ) : routes.length === 0 ? (
          <p className="rounded-2xl bg-white p-6 text-ink-500">Muy pronto tendremos nuevas rutas disponibles.</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {routes.map((route) => (
              <Link
                key={route.routeId}
                href={`/viajes?routeId=${route.routeId}`}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-sand-300 bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand-100 transition-transform group-hover:scale-150" />
                <LuMapPin className="relative text-2xl text-brand-600" />
                <p className="relative mt-4 text-sm text-ink-500">{route.routeOrigin}</p>
                <p className="relative flex items-center gap-2 font-display text-xl font-bold leading-tight">
                  <LuArrowRight className="shrink-0 text-brand-600" />
                  {route.routeDestination}
                </p>
                <div className="relative mt-5 flex items-center gap-1.5 text-sm text-ink-500">
                  <LuClock /> {formatDuration(route.routeDurationMinutes)} · {route.routeDistanceKm} km
                </div>
                <div className="relative mt-auto pt-5">
                  <span className="text-xs text-ink-500">Desde</span>
                  <p className="font-display text-2xl font-bold text-brand-700">{formatMoney(route.routeBasePrice)}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Cómo funciona */}
      <section className="mx-auto mt-24 max-w-7xl px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">Fácil y rápido</p>
        <h2 className="mt-1 text-3xl font-bold tracking-tight">Así de simple</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <div key={step.title} className="relative rounded-3xl bg-white p-7 shadow-soft">
              <span className="absolute right-6 top-4 font-display text-6xl font-bold text-sand-200">{index + 1}</span>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-100 text-2xl text-brand-700">
                <step.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
              <p className="mt-1 text-ink-500">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Banda de confianza */}
      <section className="mx-auto mt-20 max-w-7xl px-6">
        <div className="hero-grid flex flex-wrap items-center justify-between gap-6 rounded-[2rem] p-8 text-white sm:p-12">
          <div className="max-w-xl">
            <LuShieldCheck className="text-4xl text-brand-300" />
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Asientos apartados solo para ti</h2>
            <p className="mt-2 text-white/70">
              Cuando eliges un asiento, nadie más puede tomarlo mientras completas tu compra. Cero encimados.
            </p>
          </div>
          <Link
            href="/viajes"
            className="rounded-full bg-brand-600 px-8 py-3.5 font-semibold transition-colors hover:bg-brand-500"
          >
            Reservar ahora
          </Link>
        </div>
      </section>
    </>
  )
}
