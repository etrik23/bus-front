import Link from 'next/link'
import { LuCheck } from 'react-icons/lu'
import Logo from '@/components/Logo'

const BENEFITS = [
  'Elige tu asiento en el mapa del autobús',
  'Tus asientos se apartan mientras pagas',
  'Todos tus boletos en un solo lugar',
]

export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      <aside className="hero-grid relative hidden flex-col justify-between p-12 text-white lg:flex">
        <Link href="/" aria-label="Ir al inicio">
          <Logo inverted />
        </Link>
        <div>
          <h2 className="max-w-md text-4xl font-bold leading-tight">Viajar entre estados nunca fue tan fácil.</h2>
          <ul className="mt-8 space-y-3">
            {BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3 text-white/80">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-xs">
                  <LuCheck />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-white/40">© {new Date().getFullYear()} Chihuahueños S.A. de C.V.</p>
      </aside>

      <main className="flex flex-col justify-center px-6 py-10 sm:px-14">
        <Link href="/" className="mb-10 lg:hidden" aria-label="Ir al inicio">
          <Logo />
        </Link>
        <div className="mx-auto w-full max-w-md">{children}</div>
      </main>
    </div>
  )
}
