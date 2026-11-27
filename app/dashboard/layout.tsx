import { redirect } from 'next/navigation'
import { getSession } from '@/helpers/session'
import { hasRole, isStaff, ROLES } from '@/helpers/roles'
import DashboardNav, { NavItem } from './_components/DashboardNav'

interface MenuEntry extends NavItem {
  roles: string[]
  /** true = solo para quien es empleado o manager (el Admin no tiene perfil ni reportes propios) */
  staffOnly?: boolean
}

const ALL_ITEMS: MenuEntry[] = [
  { href: '/dashboard', label: 'Resumen', icon: 'home', roles: [ROLES.EMPLOYEE, ROLES.MANAGER] },
  { href: '/dashboard/boarding', label: 'Abordaje', icon: 'boarding', roles: [ROLES.EMPLOYEE, ROLES.MANAGER] },
  { href: '/dashboard/routes', label: 'Rutas', icon: 'routes', roles: [ROLES.EMPLOYEE, ROLES.MANAGER] },
  { href: '/dashboard/trips', label: 'Viajes', icon: 'trips', roles: [ROLES.EMPLOYEE, ROLES.MANAGER] },
  { href: '/dashboard/tickets', label: 'Boletos', icon: 'tickets', roles: [ROLES.EMPLOYEE, ROLES.MANAGER] },
  { href: '/dashboard/identities', label: 'Identidades', icon: 'identities', roles: [ROLES.EMPLOYEE, ROLES.MANAGER] },
  { href: '/dashboard/reports', label: 'Mis reportes', icon: 'reports', roles: [ROLES.EMPLOYEE, ROLES.MANAGER], staffOnly: true },
  { href: '/dashboard/reports/team', label: 'Reportes del equipo', icon: 'team', roles: [ROLES.MANAGER] },
  { href: '/dashboard/employees', label: 'Empleados', icon: 'employees', roles: [ROLES.MANAGER] },
  { href: '/dashboard/managers', label: 'Managers', icon: 'managers', roles: [ROLES.ADMIN] },
  { href: '/dashboard/terminals', label: 'Terminales', icon: 'terminals', roles: [ROLES.ADMIN] },
  { href: '/dashboard/profile', label: 'Mi perfil', icon: 'profile', roles: [ROLES.EMPLOYEE, ROLES.MANAGER], staffOnly: true },
]

const ROLE_LABEL: Record<string, string> = {
  Admin: 'Administrador',
  Manager: 'Manager',
  Employee: 'Empleado',
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = getSession()
  // El middleware ya valida esto; es una segunda barrera por si algo cambia
  if (!session || !isStaff(session.roles)) redirect('/login')

  const items: NavItem[] = ALL_ITEMS.filter((item) =>
    item.staffOnly
      ? session.roles.some((role) => item.roles.includes(role))
      : hasRole(session.roles, ...item.roles),
  ).map(({ href, label, icon }) => ({ href, label, icon }))
  const mainRole = [ROLES.ADMIN, ROLES.MANAGER, ROLES.EMPLOYEE].find((role) => session.roles.includes(role)) ?? ''

  return (
    <div className="min-h-screen bg-sand-100 lg:flex">
      <DashboardNav items={items} email={session.email} roleLabel={ROLE_LABEL[mainRole] ?? mainRole} />
      <div className="min-w-0 flex-1 px-5 py-8 lg:px-10 lg:py-10">{children}</div>
    </div>
  )
}
