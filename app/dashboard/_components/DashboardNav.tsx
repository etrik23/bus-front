'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LuBriefcase,
  LuBuilding2,
  LuBus,
  LuClipboardCheck,
  LuClipboardList,
  LuLayoutDashboard,
  LuLogOut,
  LuQrCode,
  LuRoute,
  LuShieldCheck,
  LuTicket,
  LuUser,
  LuUsers,
} from 'react-icons/lu'
import Logo from '@/components/Logo'
import logout from '@/actions/auth/logout'

export interface NavItem {
  href: string
  label: string
  icon:
    | 'home'
    | 'boarding'
    | 'routes'
    | 'trips'
    | 'tickets'
    | 'identities'
    | 'reports'
    | 'team'
    | 'employees'
    | 'managers'
    | 'terminals'
    | 'profile'
}

const ICONS = {
  home: LuLayoutDashboard,
  boarding: LuQrCode,
  routes: LuRoute,
  trips: LuBus,
  tickets: LuTicket,
  identities: LuShieldCheck,
  reports: LuClipboardList,
  team: LuClipboardCheck,
  employees: LuUsers,
  managers: LuBriefcase,
  terminals: LuBuilding2,
  profile: LuUser,
}

interface DashboardNavProps {
  items: NavItem[]
  email: string
  roleLabel: string
}

export default function DashboardNav({ items, email, roleLabel }: DashboardNavProps) {
  const pathname = usePathname()
  // /dashboard/reports y /dashboard/reports/team comparten prefijo: se comparan exactos
  const isActive = (href: string) =>
    href === '/dashboard' || href === '/dashboard/reports' ? pathname === href : pathname.startsWith(href)

  return (
    <aside className="bg-ink text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col">
      <div className="flex items-center justify-between px-5 py-4 lg:block lg:px-6 lg:pb-6 lg:pt-7">
        <Link href="/" aria-label="Ir al sitio">
          <Logo inverted />
        </Link>
        <button
          onClick={() => logout()}
          className="rounded-full p-2 text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Cerrar sesión"
        >
          <LuLogOut className="text-xl" />
        </button>
      </div>

      <nav aria-label="Panel" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {items.map((item) => {
          const Icon = ICONS[item.icon]
          const active = isActive(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                active ? 'bg-brand-600 text-white shadow-soft' : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="text-lg" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="hidden border-t border-white/10 p-4 lg:block">
        <div className="mb-3 px-2">
          <p className="truncate text-sm font-semibold">{email}</p>
          <p className="text-xs text-brand-300">{roleLabel}</p>
        </div>
        <button
          onClick={() => logout()}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <LuLogOut className="text-lg" /> Cerrar sesión
        </button>
      </div>
    </aside>
  )
}
