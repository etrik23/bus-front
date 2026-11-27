import { cookies } from 'next/headers'
import { API_URL, COOKIE_SECURE, SESSION_MAX_AGE, TOKEN_NAME } from '@/constants'
import { ApiError, readErrorMessage } from './api'

// El API entrega el token en una cookie (Set-Cookie). Como esta llamada la hace el
// SERVIDOR de Next, la leemos del header y creamos la cookie para el dominio del front.
// Así el navegador nunca habla con el API y no hay problemas de CORS ni de cookies de terceros.
function extractToken(response: Response) {
  const headers = response.headers as Headers & { getSetCookie?: () => string[] }
  const entries =
    typeof headers.getSetCookie === 'function'
      ? headers.getSetCookie()
      : [response.headers.get('set-cookie') ?? '']

  for (const entry of entries) {
    const match = entry.match(new RegExp(`${TOKEN_NAME}=([^;]+)`))
    if (match) return decodeURIComponent(match[1])
  }
  return null
}

export async function loginWithCredentials(userEmail: string, userPassword: string) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userEmail, userPassword }),
    cache: 'no-store',
  })

  if (!response.ok) {
    if (response.status === 401 || response.status === 400) {
      throw new ApiError(401, 'Correo o contraseña incorrectos')
    }
    throw new ApiError(response.status, await readErrorMessage(response))
  }

  const token = extractToken(response)
  if (!token) throw new ApiError(500, 'El servidor no entregó la sesión')

  cookies().set(TOKEN_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: COOKIE_SECURE,
    path: '/',
    maxAge: SESSION_MAX_AGE,
  })

  const data = (await response.json()) as { userRoles: string[] }
  return { roles: data.userRoles }
}
