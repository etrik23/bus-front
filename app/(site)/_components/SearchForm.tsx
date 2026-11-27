import { LuSearch } from 'react-icons/lu'
import { Route } from '@/entities'
import { todayInput } from '@/helpers/format'

interface SearchFormProps {
  routes: Route[]
  routeId?: string
  date?: string
  compact?: boolean
}

// Formulario GET: no necesita JavaScript, solo arma la URL /viajes?routeId=...&date=...
export default function SearchForm({ routes, routeId, date, compact = false }: SearchFormProps) {
  return (
    <form
      action="/viajes"
      method="get"
      className={`grid gap-3 rounded-3xl bg-white p-3 shadow-lift sm:grid-cols-[1fr_200px_auto] ${compact ? '' : 'sm:p-4'}`}
    >
      <label className="block rounded-2xl bg-sand-50 px-4 py-2.5 focus-within:ring-2 focus-within:ring-brand-500">
        <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-500">Ruta</span>
        <select
          name="routeId"
          defaultValue={routeId ?? ''}
          className="w-full cursor-pointer bg-transparent font-semibold outline-none"
        >
          <option value="">Todas las rutas</option>
          {routes.map((route) => (
            <option key={route.routeId} value={route.routeId}>
              {route.routeOrigin} → {route.routeDestination}
            </option>
          ))}
        </select>
      </label>

      <label className="block rounded-2xl bg-sand-50 px-4 py-2.5 focus-within:ring-2 focus-within:ring-brand-500">
        <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-500">Fecha de salida</span>
        <input
          type="date"
          name="date"
          min={todayInput()}
          defaultValue={date ?? ''}
          className="w-full bg-transparent font-semibold outline-none"
        />
      </label>

      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-7 py-3 font-semibold text-white transition-colors hover:bg-brand-700"
      >
        <LuSearch className="text-lg" />
        Buscar
      </button>
    </form>
  )
}
