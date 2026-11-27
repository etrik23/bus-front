import { cookies } from 'next/headers'
import { TOKEN_NAME } from '@/constants'
import { decodeToken, Session } from './token'

/** Sesión del usuario actual (null si no ha iniciado sesión o el token venció). */
export function getSession(): Session | null {
  return decodeToken(cookies().get(TOKEN_NAME)?.value)
}
