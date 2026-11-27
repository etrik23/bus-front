// Funciones puras (sirven también en el middleware / Edge runtime).
// OJO: solo LEE el token para mostrar la interfaz; quien valida la firma es el API.

export interface Session {
  userId: string
  email: string
  roles: string[]
  exp: number
}

export function decodeToken(token?: string | null): Session | null {
  if (!token) return null
  try {
    const payload = token.split('.')[1]
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/')
    const json = decodeURIComponent(
      atob(base64)
        .split('')
        .map((char) => '%' + char.charCodeAt(0).toString(16).padStart(2, '0'))
        .join(''),
    )
    const data = JSON.parse(json)

    if (!data.sub || !Array.isArray(data.userRoles)) return null
    if (typeof data.exp === 'number' && data.exp * 1000 < Date.now()) return null

    return { userId: data.sub, email: data.userEmail, roles: data.userRoles, exp: data.exp }
  } catch {
    return null
  }
}
