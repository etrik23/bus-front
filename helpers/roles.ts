export const ROLES = {
  ADMIN: 'Admin',
  MANAGER: 'Manager',
  EMPLOYEE: 'Employee',
  CUSTOMER: 'Customer',
} as const

const STAFF: string[] = [ROLES.ADMIN, ROLES.MANAGER, ROLES.EMPLOYEE]

export const isStaff = (roles: string[]) => roles.some((role) => STAFF.includes(role))

/** Admin siempre tiene acceso, igual que @Auth() en el API. */
export const hasRole = (roles: string[], ...allowed: string[]) =>
  roles.includes(ROLES.ADMIN) || allowed.some((role) => roles.includes(role))

// De lo más específico a lo más general (la primera coincidencia manda)
const DASHBOARD_ACCESS: { prefix: string; roles: string[] }[] = [
  { prefix: '/dashboard/terminals', roles: [ROLES.ADMIN] },
  { prefix: '/dashboard/managers', roles: [ROLES.ADMIN] },
  { prefix: '/dashboard/employees', roles: [ROLES.ADMIN, ROLES.MANAGER] },
  { prefix: '/dashboard/reports/team', roles: [ROLES.ADMIN, ROLES.MANAGER] },
  // El administrador no es empleado ni manager: no tiene reportes ni perfil propios
  { prefix: '/dashboard/reports', roles: [ROLES.MANAGER, ROLES.EMPLOYEE] },
  { prefix: '/dashboard/profile', roles: [ROLES.MANAGER, ROLES.EMPLOYEE] },
  { prefix: '/dashboard', roles: [ROLES.ADMIN, ROLES.MANAGER, ROLES.EMPLOYEE] },
]

export function canAccessDashboard(pathname: string, roles: string[]) {
  const rule = DASHBOARD_ACCESS.find((r) => pathname.startsWith(r.prefix))
  return rule ? rule.roles.some((role) => roles.includes(role)) : false
}
