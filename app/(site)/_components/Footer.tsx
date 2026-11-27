import Link from 'next/link'
import Logo from '@/components/Logo'

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-xs text-sm text-white/60">
            Viajes seguros y cómodos entre estados. Elige tu asiento y viaja sin filas ni sorpresas.
          </p>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-brand-300">Explora</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><Link href="/viajes" className="hover:text-white">Buscar viajes</Link></li>
            <li><Link href="/#rutas" className="hover:text-white">Nuestras rutas</Link></li>
            <li><Link href="/mis-boletos" className="hover:text-white">Mis boletos</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-brand-300">Tu cuenta</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><Link href="/login" className="hover:text-white">Iniciar sesión</Link></li>
            <li><Link href="/registro" className="hover:text-white">Crear cuenta</Link></li>
            <li><Link href="/mi-cuenta" className="hover:text-white">Verificar identidad</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Chihuahueños S.A. de C.V. Todos los derechos reservados.
      </div>
    </footer>
  )
}
